import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Modal } from '../../components/ui';
import { PageTitle } from '../../components/layout/PanelShell';
import { DATES, DAYS_SHORT } from '../../config';
import { ME } from '../../data/cliente';
import { PROFESORAS, RITMOS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import { reservasDe } from '../../domain/inscripciones';
import { canCancel, durLabel } from '../../domain/schedule';
import { useApp } from '../../store/app';
import { useCliente } from '../../store/cliente';
import { useToast } from '../../store/toast';
import s from './Cliente.module.css';

type Dlg = 'sin-saldo' | 'tarde' | null;

export function Clases() {
  const nav = useNavigate();
  const toast = useToast((x) => x.show);
  const clases = useApp((x) => x.clases);
  const reservas = reservasDe(useApp((x) => x.inscripciones), ME.name);
  const { total, used, enroll, cancel, leaveWait } = useCliente();
  const [day, setDay] = useState(0);
  const [dlg, setDlg] = useState<Dlg>(null);

  const sessions = clases.filter((c) => c.d === day);
  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <div>
          <PageTitle>Clases</PageTitle>
          <div className={s.sub}>Semana del 14 al 19 de diciembre · cancelas hasta 2 h antes</div>
        </div>
        <span className={s.saldo}>Saldo: <b>{total - used} clases</b></span>
      </div>
      <div className={s.days}>
        {DAYS_SHORT.map((d, i) => (
          <button key={d} className={`${s.day} ${i === day ? s.dayOn : ''}`} onClick={() => setDay(i)}>
            <span>{d}</span><span>{DATES[i]}</span>
          </button>
        ))}
      </div>
      <div className={s.sessions}>
        {sessions.map((c) => {
          const ritmo = RITMOS.find((r) => r.id === c.ritmoId)!;
          const profe = PROFESORAS.find((p) => p.id === c.profesoraId)!;
          const free = c.cupo - c.taken;
          const estado = reservas.find((r) => r.claseId === c.id)?.estado;
          const spots = free > 0 ? `${free} lugares` : 'Completa';
          let badge: React.ReactNode = null, hint = '', btn: React.ReactNode;
          if (estado === 'confirmada') {
            badge = <Badge tone="ok">Confirmada</Badge>;
            if (canCancel(c)) {
              btn = <button className={s.act} onClick={() => { if (cancel(c.id) === 'ok') toast('Cancelaste tu lugar. La clase volvió a tu saldo.'); }}>Cancelar</button>;
            } else {
              hint = 'Faltan menos de 2 h: ya no se puede cancelar.';
              btn = <button className={`${s.act} ${s.actDim}`} onClick={() => setDlg('tarde')}>No cancelable</button>;
            }
          } else if (estado === 'espera') {
            badge = <Badge tone="wait">Lista de espera</Badge>;
            btn = <button className={s.act} onClick={() => { leaveWait(c.id); toast('Saliste de la lista de espera'); }}>Salir de la espera</button>;
          } else if (free <= 0) {
            hint = 'Clase llena. Si se libera un lugar te avisamos.';
            btn = <button className={`${s.act} ${s.actWait}`} onClick={() => { enroll(c.id); toast(`Te sumamos a la lista de espera de ${ritmo.name}`); }}>Lista de espera</button>;
          } else {
            btn = <button className={`${s.act} ${s.actRed}`} onClick={() => {
              const r = enroll(c.id);
              if (r === 'sin-saldo') setDlg('sin-saldo'); else toast(`¡Listo! Te anotaste a ${ritmo.name}`);
            }}>Anotarme</button>;
          }
          return (
            <div key={c.id} className={`${s.sess} ${estado === 'confirmada' ? s.sessOk : ''}`}>
              <div><div className={s.start}>{c.start}</div><div className={s.dur}>{durLabel(c)}</div></div>
              <div style={{ minWidth: 0 }}>
                <div className={s.sessName}>{ritmo.name}{badge}</div>
                <div className={s.sessMeta}>{profe.name} · {SALAS[c.salaId].name} · {spots}</div>
                {hint && <div className={s.hint}>{hint}</div>}
              </div>
              {btn}
            </div>
          );
        })}
        {sessions.length === 0 && (
          <div className={s.empty}>
            <div>Sin clases este día</div>
            <p>Aprovecha para descansar o reserva un salón para practicar.</p>
          </div>
        )}
      </div>

      <Modal open={dlg === 'sin-saldo'} onClose={() => setDlg(null)} label="Sin clases disponibles">
        <div className={s.mTitle}>Sin clases disponibles</div>
        <p className={s.mText}>Para anotarte necesitas un plan o cuponera con saldo. Compra uno y reserva tu lugar en segundos.</p>
        <button className={s.ctaSm} onClick={() => nav('/cliente/comprar')}>Comprar clases</button>
        <button className={s.link} onClick={() => setDlg(null)}>Cerrar</button>
      </Modal>
      <Modal open={dlg === 'tarde'} onClose={() => setDlg(null)} label="Ya no se puede cancelar">
        <div className={s.mTitle}>Ya no se puede cancelar</div>
        <p className={s.mText}>Las cancelaciones se permiten hasta 2 horas antes del inicio de la clase. Si no puedes venir, avísale a tu profe.</p>
        <button className={s.ctaSm} onClick={() => setDlg(null)}>Entendido</button>
        <button className={s.link} onClick={() => setDlg(null)}>Cerrar</button>
      </Modal>
    </div>
  );
}
