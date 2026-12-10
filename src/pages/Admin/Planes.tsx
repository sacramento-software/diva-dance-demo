import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button, Tabs } from '../../components/ui';
import { SALAS } from '../../data/salas';
import { DURS, RENT_BASE, parseMonto, rentKey, rentPrice } from '../../domain/pricing';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import type { PriceKey } from '../../types';
import s from './Admin.module.css';

const GRUPOS: { title: string; rows: [PriceKey, string, string][] }[] = [
  { title: 'Planes mensuales', rows: [['m1', '1 clase por semana', '4 clases/mes'], ['m2', '2 clases por semana', '8 clases/mes'], ['m3', '3 clases por semana', '12 clases/mes']] },
  { title: 'Cuponeras', rows: [['c4', '4 clases', 'Vigencia 45 días'], ['c8', '8 clases', 'Vigencia 60 días'], ['c12', '12 clases', 'Vigencia 90 días']] },
  { title: 'Clase suelta', rows: [['s1', 'Clase regular', '60–90 min'], ['s2', 'Clase de curso', 'Heels / Reggaetón / Modelaje']] },
];
const SOLO_DIGITOS = (v: string) => v.replace(/\D/g, '');

/** Edita un borrador local; recién "Guardar cambios" escribe en el estado compartido (Home y checkout). */
export function Planes() {
  const prices = useApp((x) => x.prices);
  const rent = useApp((x) => x.rent);
  const patch = useApp((x) => x.patch);
  const show = useToast((x) => x.show);
  const [draft, setDraft] = useState<Record<PriceKey, string>>(() => Object.fromEntries(Object.entries(prices).map(([k, v]) => [k, String(v)])) as Record<PriceKey, string>);
  const [rentDraft, setRentDraft] = useState<Record<string, string>>({});
  const [sala, setSala] = useState(0);
  const [dur, setDur] = useState(0);

  const guardar = () => {
    const nuevos = {} as Record<PriceKey, number>;
    for (const k of Object.keys(prices) as PriceKey[]) {
      const n = parseMonto(draft[k]);
      if (!n) return show('Revisa los precios: todos deben ser mayores a 0');
      nuevos[k] = n;
    }
    // Vacío = vuelve a la tarifa calculada (se borra el override).
    const nuevoRent = { ...rent };
    for (const [key, v] of Object.entries(rentDraft)) {
      const n = parseMonto(v);
      if (n === null || n === 0) delete nuevoRent[key];
      else nuevoRent[key] = n;
    }
    patch({ prices: nuevos, rent: nuevoRent });
    setRentDraft({});
    show('Precios actualizados · se reflejan en la web y el checkout');
  };

  const valor = (row: number, col: number) => {
    const key = rentKey(sala, dur, row, col);
    return key in rentDraft ? rentDraft[key] : String(rentPrice(SALAS[sala], dur, row, col, rent));
  };

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <PageTitle>Planes y precios</PageTitle>
        <Button onClick={guardar} size="lg">Guardar cambios</Button>
      </div>

      <div className={s.grid3}>
        {GRUPOS.map((g) => (
          <section key={g.title} className={s.card}>
            <div className={s.cardTitle}>{g.title}</div>
            {g.rows.map(([k, label, sub]) => (
              <label key={k} className={s.priceRow}>
                <span className={s.priceText}><b>{label}</b><span>{sub}</span></span>
                <span className={s.money}>
                  <i>$</i>
                  <input value={draft[k]} onChange={(e) => setDraft({ ...draft, [k]: SOLO_DIGITOS(e.target.value) })} inputMode="numeric" aria-label={`Precio ${label}`} />
                </span>
              </label>
            ))}
          </section>
        ))}
      </div>

      <section className={s.card}>
        <div className={s.cardHead}>
          <div className={s.cardTitle}>Alquiler de salones</div>
          <div className={s.tabsRow}>
            <Tabs tabs={SALAS.map((x) => ({ key: x.id, label: x.name }))} value={sala} onChange={setSala} on="bg" />
            <Tabs tabs={DURS.map((d, i) => ({ key: i, label: d.label }))} value={dur} onChange={setDur} on="bg" />
          </div>
        </div>
        <p className={s.hint}>Si dejas un valor vacío, se usa la tarifa calculada para ese salón y duración.</p>
        <div className={s.scrollX}>
          <div className={s.rentGrid}>
            <span className={s.th}>Plan</span>
            {[1, 2, 3].map((n) => <span key={n} className={s.th}>{n} {n === 1 ? 'día' : 'días'}/sem</span>)}
            {RENT_BASE.map((r, ri) => (
              <div key={r.label} className={s.rentRow}>
                <div className={s.priceText}><b>{r.label}</b><span>{r.sub}</span></div>
                {[0, 1, 2].map((ci) => (
                  <input
                    key={ci}
                    className={s.cell}
                    value={valor(ri, ci)}
                    onChange={(e) => setRentDraft({ ...rentDraft, [rentKey(sala, dur, ri, ci)]: SOLO_DIGITOS(e.target.value) })}
                    inputMode="numeric"
                    aria-label={`${r.label}, ${ci + 1} días por semana`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
