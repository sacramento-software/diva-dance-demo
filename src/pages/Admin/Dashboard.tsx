import { Link } from 'react-router-dom';
import { PageTitle } from '../../components/layout/PanelShell';
import { DEMO_NOW } from '../../config';
import { INGRESOS, KPI_BASE, OCUPACION, type Tono } from '../../data/admin';
import { contarEstado } from '../../domain/clientes';
import { useAdmin } from '../../store/admin';
import { useApp } from '../../store/app';
import { SolicitudRow } from './SolicitudRow';
import s from './Admin.module.css';

const COLOR: Record<Tono, string> = { rojo: 'var(--red)', verde: 'var(--ok)', ambar: 'var(--pend)', rosa: 'var(--bad)' };
const MAX_ING = Math.max(...INGRESOS.map(([, v]) => v));

export function Dashboard() {
  const clases = useApp((x) => x.clases);
  const alquileres = useApp((x) => x.alquileres);
  const actividad = useAdmin((x) => x.actividad);
  const clientes = useAdmin((x) => x.clientes);
  const pendientes = alquileres.filter((a) => a.status === 'pendiente');
  const completas = clases.filter((c) => c.taken >= c.cupo).length;
  const reservas = alquileres.filter((a) => a.status !== 'rechazada').length + KPI_BASE.reservasPrevias;

  const kpis: { label: string; value: string; sub: string; to?: string; red?: boolean }[] = [
    { label: 'Alumnas activas', value: String(KPI_BASE.alumnas), sub: '+6 respecto a noviembre', to: '/admin/clientes', red: true },
    { label: 'Ingresos del mes', value: KPI_BASE.ingresos, sub: '+6% vs. noviembre', to: '/admin/planes' },
    { label: 'Ocupación clases', value: KPI_BASE.ocupacion, sub: `${completas} clases completas`, to: '/admin/clases' },
    { label: 'Reservas de salón', value: String(reservas), sub: `${pendientes.length} pendientes de aprobación`, to: '/admin/salones' },
    { label: 'Planes por vencer', value: String(KPI_BASE.porVencer), sub: `próximos 7 días · ${contarEstado(clientes, 'Pago pendiente')} con pago pendiente`, to: '/admin/clientes?estado=Por%20vencer' },
  ];

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <div>
          <PageTitle>Dashboard</PageTitle>
          <p className={s.hello}>Así viene diciembre en Diva Dance.</p>
        </div>
        <span className={s.updated}>Actualizado {DEMO_NOW.label.toLowerCase()}</span>
      </div>

      <div className={s.kpis}>
        {kpis.map((k) => {
          const body = (
            <>
              <span className={s.kpiLabel}>{k.label}</span>
              <b className={s.kpiValue}>{k.value}</b>
              <span className={s.kpiSub}>{k.sub}</span>
            </>
          );
          return k.to ? (
            <Link key={k.label} to={k.to} className={`${s.kpi} ${s.kpiLink} ${k.red ? s.kpiRed : ''}`}>{body}</Link>
          ) : (
            <div key={k.label} className={`${s.kpi} ${k.red ? s.kpiRed : ''}`}>{body}</div>
          );
        })}
      </div>

      <div className={s.cols}>
        <section className={s.card}>
          <div className={s.cardHead}><b>Ingresos por mes</b><span>miles de $ UY</span></div>
          <div className={s.bars}>
            {INGRESOS.map(([m, v], i) => (
              <div key={m} className={s.barCol}>
                <span className={s.barVal}>{v}</span>
                <div className={s.barFill} style={{ height: Math.round((v / MAX_ING) * 150), background: i === INGRESOS.length - 1 ? 'var(--red)' : 'rgba(242,240,238,.18)' }} />
                <span className={s.barMes}>{m}</span>
              </div>
            ))}
          </div>
        </section>
        <section className={s.card}>
          <div className={s.cardHead}><b>Ocupación por ritmo</b></div>
          <div className={s.occList}>
            {OCUPACION.map(([name, pct]) => (
              <div key={name}>
                <div className={s.occRow}><span>{name}</span><b>{pct}%</b></div>
                <div className={s.occTrack}>
                  <div style={{ width: `${pct}%`, background: pct >= 100 ? 'var(--red)' : pct >= 80 ? 'var(--red-dark)' : 'rgba(242,240,238,.45)' }} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className={s.cols}>
        <section className={s.card}>
          <div className={s.cardHead}>
            <b>Solicitudes de salón</b>
            <Link to="/admin/salones" className={s.linkBtn}>Ver calendario</Link>
          </div>
          {pendientes.map((a) => <SolicitudRow key={a.id} a={a} />)}
          {pendientes.length === 0 && <div className={s.none}>No hay solicitudes pendientes. Todo al día.</div>}
        </section>
        <section className={s.card}>
          <div className={s.cardHead}><b>Actividad reciente</b></div>
          {actividad.slice(0, 6).map((a) => (
            <div key={a.id} className={s.act}>
              <span className={s.actDot} style={{ background: COLOR[a.tone] }} />
              <div>{a.text}</div>
              <span className={s.actTime}>{a.time}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
