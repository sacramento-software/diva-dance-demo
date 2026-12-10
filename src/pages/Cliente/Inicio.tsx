import { useNavigate } from 'react-router-dom';
import { Badge } from '../../components/ui';
import { PageTitle } from '../../components/layout/PanelShell';
import { asset, DATES, DAYS } from '../../config';
import { ME } from '../../data/cliente';
import { RITMOS, PROFESORAS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import { reservasDe } from '../../domain/inscripciones';
import { minutesToStart } from '../../domain/schedule';
import { useApp } from '../../store/app';
import { useCliente } from '../../store/cliente';
import s from './Cliente.module.css';

export function Inicio() {
  const nav = useNavigate();
  const clases = useApp((x) => x.clases);
  const promos = useApp((x) => x.promos);
  const reservas = reservasDe(useApp((x) => x.inscripciones), ME.name);
  const { notifs, total, used, planName } = useCliente();
  const remaining = total - used;

  const next = reservas
    .filter((r) => r.estado === 'confirmada')
    .map((r) => clases.find((c) => c.id === r.claseId)!)
    .filter((c) => c && minutesToStart(c) > 0)
    .sort((a, b) => minutesToStart(a) - minutesToStart(b))[0];
  let nx = { name: 'Sin clases reservadas', meta: 'Anótate a tu próxima clase', countdown: '' };
  if (next) {
    const diff = minutesToStart(next);
    const h = Math.floor(diff / 60), m = diff % 60;
    const ritmo = RITMOS.find((r) => r.id === next.ritmoId)!;
    const profe = PROFESORAS.find((p) => p.id === next.profesoraId)!;
    nx = {
      name: ritmo.name,
      meta: `${next.d === 0 ? 'Hoy' : DAYS[next.d]} ${next.start} · ${SALAS[next.salaId].name} · ${profe.name}`,
      countdown: diff < 1440 ? `Faltan ${h} h${m ? ` ${m} min` : ''}` : `${DAYS[next.d]} ${DATES[next.d]}/12`,
    };
  }
  const promo = promos.find((p) => p.visible);

  return (
    <div className={s.stack}>
      <div>
        <PageTitle>Hola, {ME.name.split(' ')[0]}</PageTitle>
        <p className={s.hello}>¿Lista para brillar esta semana?</p>
      </div>
      <div className={s.grid}>
        <div className={s.next}>
          <img src={asset('vestidos-rojos.jpg')} alt="" />
          <div className={s.nextShade} />
          <div className={s.nextBody}>
            <span className={s.pillRed}>Tu próxima clase</span>
            <div className={s.nextName}>{nx.name}</div>
            <div className={s.nextMeta}>{nx.meta}</div>
            <div className={s.nextFoot}>
              <span>{nx.countdown}</span>
              <button className={s.ghostBtn} onClick={() => nav('/cliente/clases')}>Ver mis clases</button>
            </div>
          </div>
        </div>
        <div className={s.card}>
          <div className={s.planHead}>
            <div>
              <div className={s.label}>Plan activo</div>
              <div className={s.planName}>{planName}</div>
            </div>
            <Badge tone="ok">Al día</Badge>
          </div>
          <div className={s.big}>
            <span className={s.bigNum}>{remaining}</span>
            <span style={{ fontSize: 15, color: 'rgba(242,240,238,.8)' }}>clases disponibles</span>
          </div>
          <div>
            <div className={s.bar}><div className={s.barFill} style={{ width: `${Math.min(100, Math.round((used / total) * 100))}%` }} /></div>
            <div className={s.barMeta}><span>{used} de {total} clases usadas</span><span>Vence el {ME.expires}</span></div>
          </div>
          <button className={s.cta} style={{ marginTop: 'auto', height: 48, fontSize: 15 }} onClick={() => nav('/cliente/comprar')}>Renovar o sumar clases</button>
        </div>
      </div>
      <div className={s.grid}>
        {promo ? (
          <div className={s.promo}>
            <div className={s.label} style={{ color: 'var(--text)' }}>Promo para ti</div>
            <div className={s.promoBig}>{promo.big}</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{promo.title}</div>
            <p>{promo.text} {promo.until}.</p>
          </div>
        ) : <div />}
        <div className={s.card} style={{ gap: 4 }}>
          <div className={s.avisosHead}>
            <div className={s.label}>Avisos</div>
            <button className={s.link} onClick={() => nav('/cliente/notificaciones')}>Ver todos</button>
          </div>
          {notifs.slice(0, 2).map((n) => (
            <div key={n.id} className={s.avisoRow}>
              <span className={s.dot} style={{ background: n.read ? 'rgba(242,240,238,.25)' : 'var(--red)' }} />
              <div><div className={s.avisoT}>{n.title}</div><div className={s.avisoS}>{n.time}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
