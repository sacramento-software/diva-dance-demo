import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { asset, DATES, DAYS } from '../../config';
import { initials } from '../../domain/schedule';
import { PLANS } from '../../data/profesora';
import { deClase } from '../../domain/inscripciones';
import { RITMOS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import { useApp } from '../../store/app';
import { useProfesora } from '../../store/profesora';
import { useToast } from '../../store/toast';
import s from './Profesora.module.css';

export function Clase() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const toast = useToast((x) => x.show);
  const clase = useApp((x) => x.clases).find((c) => c.id === id);
  const inscripciones = useApp((x) => x.inscripciones);
  const { present, togglePresent, markAllPresent } = useProfesora();
  if (!clase) return <Navigate to="/profesora" replace />;

  const ritmo = RITMOS.find((r) => r.id === clase.ritmoId)!;
  const { roster, wait } = deClase(inscripciones, clase.id);
  const pres = present[clase.id] ?? {};
  const count = roster.filter((n) => pres[n]).length;
  const pct = `${Math.round((clase.taken / clase.cupo) * 100)}%`;

  return (
    <div className={s.stack18}>
      <button className={s.back} onClick={() => nav('/profesora')}>← Mi semana</button>
      <div className={s.banner}>
        <img src={asset('vestidos-rojos.jpg')} alt="" />
        <div className={s.bannerShade} />
        <div className={s.bannerBody}>
          <div>
            <div className={s.when}>{DAYS[clase.d]} {DATES[clase.d]} dic · {clase.start}–{clase.end}</div>
            <div className={s.bannerName}>{ritmo.name}</div>
            <div className={s.bannerRoom}>{SALAS[clase.salaId].name}</div>
          </div>
          <div className={s.cupo}>
            <div className={s.cupoRow}><span>Cupo ocupado</span><b>{clase.taken} / {clase.cupo}</b></div>
            <div className={s.bar}><i style={{ width: pct }} /></div>
          </div>
        </div>
      </div>
      <div className={s.attHead}>
        <div className={s.attTitle}>Asistencia</div>
        <div className={s.attRight}>
          <span className={s.pres}>Presentes {count}/{roster.length}</span>
          <button className={s.outlineBtn} onClick={() => markAllPresent(clase.id, roster)}>Marcar todas</button>
        </div>
      </div>
      <div className={s.roster}>
        {roster.map((n, i) => {
          const p = !!pres[n];
          return (
            <button key={n} className={`${s.stu} ${p ? s.stuOn : ''}`} onClick={() => togglePresent(clase.id, n)} aria-pressed={p}>
              <span className={s.ava}>{initials(n, 9)}</span>
              <span className={s.stuText}><b>{n}</b><span>{PLANS[i % PLANS.length]}</span></span>
              <span className={`${s.check} ${p ? s.checkOn : ''}`}>{p ? '✓' : ''}</span>
            </button>
          );
        })}
      </div>
      {wait.length > 0 && (
        <div className={s.wait}>
          <div className={s.label}>Lista de espera</div>
          {wait.map((w, i) => <div key={w.name} className={s.waitRow}><span>{i + 1}. {w.name}</span><span>{w.since}</span></div>)}
        </div>
      )}
      <button className={s.save} onClick={() => toast(`Asistencia guardada · ${count} presentes`)}>Guardar asistencia</button>
    </div>
  );
}
