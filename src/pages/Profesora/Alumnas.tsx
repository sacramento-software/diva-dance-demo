import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { DAYS, DAYS_SHORT } from '../../config';
import { ATT, NAMES, PLANS, PROFA } from '../../data/profesora';
import { deClase } from '../../domain/inscripciones';
import { initials } from '../../domain/schedule';
import { useApp } from '../../store/app';
import s from './Profesora.module.css';

export function Alumnas() {
  const mias = useApp((x) => x.clases).filter((c) => c.profesoraId === PROFA.id);
  const inscripciones = useApp((x) => x.inscripciones);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState<number | 'todas'>('todas');

  const days = [...new Set(mias.map((c) => c.d))].sort();
  const students = NAMES.map((name, i) => {
    const ds = days.filter((d) => mias.some((c) => c.d === d && deClase(inscripciones, c.id).roster.includes(name)));
    return { name, ds, plan: PLANS[i % PLANS.length], att: ATT[i % ATT.length] };
  }).filter((x) => x.ds.length > 0);
  const nq = q.trim().toLowerCase();
  const shown = students.filter((x) => (!nq || x.name.toLowerCase().includes(nq)) && (filter === 'todas' || x.ds.includes(filter)));
  const dayLabel = (ds: number[]) => (ds.length === 1 ? DAYS[ds[0]] : ds.map((d) => DAYS_SHORT[d]).join(' y '));

  return (
    <div className={s.stack16}>
      <PageTitle>Mis alumnas</PageTitle>
      <input className={s.search} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar por nombre…" />
      <div className={s.filters}>
        {[{ k: 'todas' as const, l: 'Todas' }, ...days.map((d) => ({ k: d, l: DAYS[d] }))].map((f) => (
          <button key={f.k} className={`${s.pill} ${filter === f.k ? s.pillOn : ''}`} onClick={() => setFilter(f.k)}>{f.l}</button>
        ))}
      </div>
      <div className={s.list}>
        {shown.map((x) => (
          <div key={x.name} className={s.row}>
            <span className={s.ava}>{initials(x.name, 9)}</span>
            <div className={s.stuText}><b style={{ fontSize: 15 }}>{x.name}</b><span>{dayLabel(x.ds)} · {x.plan}</span></div>
            <div className={s.att}><b>{x.att}%</b><span>asistencia</span></div>
          </div>
        ))}
        {shown.length === 0 && <div className={s.none}>No encontramos alumnas con “{q}”.</div>}
      </div>
    </div>
  );
}
