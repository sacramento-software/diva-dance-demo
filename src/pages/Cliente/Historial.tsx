import { useState } from 'react';
import { Badge, Tabs, type BadgeTone } from '../../components/ui';
import { PageTitle } from '../../components/layout/PanelShell';
import { ASISTENCIAS } from '../../data/cliente';
import { fmt } from '../../domain/pricing';
import { useCliente } from '../../store/cliente';
import s from './Cliente.module.css';

const TABS = [{ key: 'asist', label: 'Asistencias' }, { key: 'pagos', label: 'Pagos' }] as const;
const TONE: Record<string, BadgeTone> = { Presente: 'ok', Ausente: 'bad', Cancelada: 'wait', Aprobado: 'ok', Pendiente: 'pend' };

export function Historial() {
  const [tab, setTab] = useState<'asist' | 'pagos'>('asist');
  const compras = useCliente((x) => x.compras);
  const rows = tab === 'asist'
    ? ASISTENCIAS.map((a) => ({ date: a.date, title: a.title, sub: a.sub, amount: '', status: a.status as string }))
    : compras.map((c) => ({ date: c.date, title: c.title, sub: c.sub, amount: fmt(c.amount), status: c.status as string }));
  return (
    <div className={s.stack18}>
      <PageTitle>Historial</PageTitle>
      <div style={{ alignSelf: 'flex-start' }}><Tabs tabs={TABS} value={tab} onChange={setTab} /></div>
      <div className={s.list}>
        {rows.map((r, i) => (
          <div key={i} className={s.hrow}>
            <div className={s.hdate}>{r.date}</div>
            <div className={s.hmain}><b>{r.title}</b><span>{r.sub}</span></div>
            <div className={s.hright}>{r.amount && <span>{r.amount}</span>}<Badge tone={TONE[r.status]}>{r.status}</Badge></div>
          </div>
        ))}
      </div>
    </div>
  );
}
