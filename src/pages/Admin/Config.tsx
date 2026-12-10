import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button } from '../../components/ui';
import type { Config as ConfigData } from '../../data/admin';
import { useAdmin } from '../../store/admin';
import { useToast } from '../../store/toast';
import s from './Admin.module.css';

type Texto = Exclude<keyof ConfigData, 'autoEspera'>;
const POLITICAS: { key: Texto; label: string; sub: string; unit: string }[] = [
  { key: 'cancelH', label: 'Cancelación de clases', sub: 'Hasta cuántas horas antes', unit: 'h' },
  { key: 'vencDias', label: 'Vencimiento de planes', sub: 'Días desde la compra', unit: 'días' },
  { key: 'graciaDias', label: 'Gracia para morosidad', sub: 'Días tras el vencimiento', unit: 'días' },
  { key: 'pagoHasta', label: 'Pago de alquileres', sub: 'Del 1 al … de cada mes', unit: 'día' },
];

/** Edita un borrador; "Guardar" lo escribe en el store. Las políticas deben ser números enteros positivos. */
export function Config() {
  const config = useAdmin((x) => x.config);
  const setConfig = useAdmin((x) => x.setConfig);
  const show = useToast((x) => x.show);
  const [f, setF] = useState<ConfigData>(config);
  const [pass, setPass] = useState('');
  const set = (k: Texto) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });

  const guardar = () => {
    const malas = POLITICAS.filter((p) => !/^\d+$/.test(f[p.key].trim()) || +f[p.key] < 1);
    if (malas.length) return show(`Revisa las políticas: ${malas.map((p) => p.label.toLowerCase()).join(', ')} deben ser números mayores a 0`);
    if (!f.nombre.trim()) return show('Agrega el nombre de la academia');
    setConfig(f);
    setPass('');
    show('Cambios guardados');
  };

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <PageTitle>Configuración</PageTitle>
        <Button size="lg" onClick={guardar}>Guardar</Button>
      </div>
      <div className={s.grid3} style={{ alignItems: 'start' }}>
        <section className={`${s.card} ${s.gap12}`}>
          <div className={s.cardTitle}>Datos de la academia</div>
          <label className={s.field}>Nombre<input value={f.nombre} onChange={set('nombre')} /></label>
          <label className={s.field}>Dirección<input value={f.direccion} onChange={set('direccion')} /></label>
          <label className={s.field}>WhatsApp<input value={f.whatsapp} onChange={set('whatsapp')} /></label>
          <label className={s.field}>Instagram<input value={f.instagram} onChange={set('instagram')} /></label>
        </section>

        <section className={s.card}>
          <div className={s.cardTitle}>Políticas</div>
          {POLITICAS.map((p) => (
            <label key={p.key} className={s.priceRow}>
              <span className={s.priceText}><b>{p.label}</b><span>{p.sub}</span></span>
              <span className={s.unit}>
                <input value={f[p.key]} onChange={(e) => setF({ ...f, [p.key]: e.target.value.replace(/\D/g, '') })} inputMode="numeric" aria-label={p.label} />
                <span>{p.unit}</span>
              </span>
            </label>
          ))}
          <div className={s.priceRow}>
            <span className={s.priceText}><b>Lista de espera automática</b><span>Asigna el lugar liberado a la primera de la lista</span></span>
            <button
              role="switch"
              aria-checked={f.autoEspera}
              aria-label="Lista de espera automática"
              className={s.switch}
              style={{ background: f.autoEspera ? 'var(--red)' : 'rgba(242,240,238,.2)', justifyContent: f.autoEspera ? 'flex-end' : 'flex-start' }}
              onClick={() => setF({ ...f, autoEspera: !f.autoEspera })}
            ><i /></button>
          </div>
        </section>

        <section className={`${s.card} ${s.gap12}`}>
          <div className={s.cardTitle}>Mi perfil</div>
          <label className={s.field}>Nombre<input value={f.perfilNombre} onChange={set('perfilNombre')} /></label>
          <label className={s.field}>Email<input value={f.perfilEmail} onChange={set('perfilEmail')} /></label>
          <label className={s.field}>Nueva contraseña<input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="••••••••" autoComplete="new-password" /></label>
        </section>
      </div>
    </div>
  );
}
