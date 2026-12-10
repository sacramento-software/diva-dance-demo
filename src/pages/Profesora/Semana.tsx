import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageTitle } from '../../components/layout/PanelShell';
import { Tabs } from '../../components/ui';
import { DATES, DAYS } from '../../config';
import { PROFA } from '../../data/profesora';
import { PROFESORAS, RITMOS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import { durMin } from '../../domain/schedule';
import { useApp } from '../../store/app';
import type { Clase } from '../../types';
import s from './Profesora.module.css';

const TABS = [{ key: 'semana', label: 'Semana' }, { key: 'mes', label: 'Mes' }] as const;
const HEADS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const OFF_DAYS = [24, 31]; // feriados sin clase
const TODAY = 14;

export function Semana() {
  const nav = useNavigate();
  const [view, setView] = useState<'semana' | 'mes'>('semana');
  const [sel, setSel] = useState(Math.max(0, DATES.findIndex((d) => d === TODAY))); // arranca en hoy
  const mias = useApp((x) => x.clases).filter((c) => c.profesoraId === PROFA.id);
  const horasMes = PROFESORAS.find((p) => p.id === PROFA.id)?.hours ?? 0;
  const open = (c: Clase) => nav(`/profesora/clase/${c.id}`);
  const ritmoShort = (c: Clase) => RITMOS.find((r) => r.id === c.ritmoId)!.name.split(' ')[0];

  const horasSemana = mias.reduce((a, c) => a + durMin(c), 0) / 60;
  const ocupacion = mias.length ? Math.round((mias.reduce((a, c) => a + c.taken / c.cupo, 0) / mias.length) * 100) : 0;

  // Diciembre 2026 empieza martes: wd = d % 7 → 0 = lunes
  const cells: { n: number | null; clases: Clase[] }[] = [{ n: null, clases: [] }];
  for (let d = 1; d <= 31; d++) cells.push({ n: d, clases: mias.filter((c) => c.d === d % 7) });
  while (cells.length % 7) cells.push({ n: null, clases: [] });
  const dictadas = cells.filter((c) => c.n && !OFF_DAYS.includes(c.n)).flatMap((c) => c.clases);
  const horasMesCal = dictadas.reduce((a, c) => a + durMin(c), 0) / 60;
  const h = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(1)} h`;

  return (
    <div className={s.stack}>
      <div className={s.head}>
        <div>
          <PageTitle>Hola, {PROFA.name.split(' ')[0]}</PageTitle>
          <p className={s.hello}>Tu escenario de esta semana.</p>
        </div>
        <Tabs tabs={TABS} value={view} onChange={setView} />
      </div>
      <div className={s.stats}>
        <div className={s.stat}><b>{h(horasSemana)}</b><span>Esta semana</span></div>
        <div className={s.stat}><b>{h(horasMes)}</b><span>Dictadas en diciembre</span></div>
        <div className={s.stat}><b>{PROFA.alumnasActivas}</b><span>Alumnas activas</span></div>
        <div className={`${s.stat} ${s.statRed}`}><b>{ocupacion}%</b><span>Ocupación promedio</span></div>
      </div>

      {view === 'semana' && (
        <div className={s.dayPicker}>
          <div className={s.strip} role="tablist" aria-label="Días de la semana">
            {DAYS.map((label, i) => {
              const n = mias.filter((c) => c.d === i).length;
              return (
                <button key={label} role="tab" aria-selected={sel === i} className={`${s.stripDay} ${sel === i ? s.stripOn : ''}`} onClick={() => setSel(i)}>
                  <span>{label.slice(0, 3)}</span>
                  <b>{DATES[i]}</b>
                  <i className={n ? s.dot : s.dotOff} />
                </button>
              );
            })}
          </div>
          <div className={s.agenda}>
            {mias.filter((c) => c.d === sel).map((c) => (
              <button key={c.id} className={s.cls} onClick={() => open(c)}>
                <span className={s.clsTime}>{c.start}–{c.end}</span>
                <span className={s.clsName}>{RITMOS.find((r) => r.id === c.ritmoId)!.name}</span>
                <span className={s.clsMeta}>{SALAS[c.salaId].name} · {c.taken}/{c.cupo}</span>
                <span className={s.clsBar}><i style={{ width: `${Math.round((c.taken / c.cupo) * 100)}%` }} /></span>
              </button>
            ))}
            {!mias.some((c) => c.d === sel) && <div className={s.free}>Sin clases este día</div>}
          </div>
        </div>
      )}

      {view === 'semana' && (
        <div className={`${s.week} ${s.weekDesk}`}>
          {DAYS.map((label, i) => {
            const items = mias.filter((c) => c.d === i);
            return (
              <div key={label} className={`${s.dayCol} ${items.length ? '' : s.dayEmptyMobile}`}>
                <div className={`${s.dayHead} ${items.length ? s.dayHeadOn : ''}`}><span>{label}</span><span>{DATES[i]}</span></div>
                {items.map((c) => (
                  <button key={c.id} className={s.cls} onClick={() => open(c)}>
                    <span className={s.clsTime}>{c.start}–{c.end}</span>
                    <span className={s.clsName}>{RITMOS.find((r) => r.id === c.ritmoId)!.name}</span>
                    <span className={s.clsMeta}>{SALAS[c.salaId].name} · {c.taken}/{c.cupo}</span>
                    <span className={s.clsBar}><i style={{ width: `${Math.round((c.taken / c.cupo) * 100)}%` }} /></span>
                  </button>
                ))}
                {!items.length && <div className={s.free}>Libre</div>}
              </div>
            );
          })}
        </div>
      )}

      {view === 'mes' && (
        <div className={s.monthBox}>
          <div className={s.monthHead}>
            <div className={s.monthTitle}>Diciembre 2026</div>
            <div className={s.monthSum}>{dictadas.length} clases · {h(horasMesCal)}</div>
          </div>
          <div className={s.cal}>
            {HEADS.map((x) => <div key={x} className={s.calHead}>{x}</div>)}
            {cells.map((c, i) => {
              if (!c.n) return <div key={i} className={`${s.cell} ${s.cellBlank}`} />;
              const off = OFF_DAYS.includes(c.n);
              const first = c.clases[0];
              return (
                <button key={i} className={`${s.cell} ${c.n === TODAY ? s.cellToday : ''} ${c.n < TODAY ? s.cellPast : ''}`} onClick={() => first && !off && open(first)}>
                  <span>{c.n}</span>
                  {first && <span className={`${s.chip} ${off ? s.chipOff : ''}`}>{off ? 'Sin clase' : `${first.start} ${ritmoShort(first)}`}</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
