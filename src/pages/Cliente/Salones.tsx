import { useState } from 'react';
import { Badge } from '../../components/ui';
import { PageTitle } from '../../components/layout/PanelShell';
import { DATES, DAYS, DAYS_SHORT } from '../../config';
import { ME } from '../../data/cliente';
import { PLAN_NAMES, SALAS } from '../../data/salas';
import { DURS, fmt, rentPrice, spotPrice } from '../../domain/pricing';
import { hm, toHM } from '../../domain/schedule';
import { useApp } from '../../store/app';
import { useCliente } from '../../store/cliente';
import { useToast } from '../../store/toast';
import type { AlquilerEstado } from '../../types';
import s from './Cliente.module.css';

const ST: Record<AlquilerEstado, { label: string; tone: 'ok' | 'pend' | 'bad' }> = {
  confirmada: { label: 'Confirmada', tone: 'ok' },
  pendiente: { label: 'Pendiente de aprobación', tone: 'pend' },
  rechazada: { label: 'Rechazada', tone: 'bad' },
};

export function Salones() {
  const toast = useToast((x) => x.show);
  const { clases, alquileres, rent } = useApp();
  const requestRoom = useCliente((x) => x.requestRoom);
  const [room, setRoom] = useState(0);
  const [dur, setDur] = useState(0);
  const [day, setDay] = useState(1);
  const [time, setTime] = useState<number | null>(null);
  const [plan, setPlan] = useState(1);
  const [freq, setFreq] = useState(0);

  const mine = alquileres.filter((a) => a.who === ME.name).sort((a, b) => b.id - a.id);
  const dm = DURS[dur];
  const sala = SALAS[room];
  // Ocupación: clases del día en esa sala + alquileres no rechazados
  const busy: [number, number][] = [
    ...clases.filter((c) => c.d === day && c.salaId === room).map((c): [number, number] => [hm(c.start), hm(c.end)]),
    ...alquileres.filter((a) => a.d === day && a.salaId === room && a.status !== 'rechazada').map((a): [number, number] => [hm(a.start), hm(a.end)]),
  ];
  const slots: { m: number; busy: boolean }[] = [];
  for (let m = 9 * 60; m + dm.min <= 22 * 60; m += 60) slots.push({ m, busy: busy.some(([a, b]) => m < b && m + dm.min > a) });

  const priceNum = plan === 0 ? spotPrice(sala, dur) : rentPrice(sala, dur, plan - 1, freq, rent);
  const price = plan === 0 ? fmt(priceNum) : `${fmt(priceNum)}/mes`;
  const planLabel = plan === 0 ? 'Uso puntual' : `${PLAN_NAMES[plan]} · ${freq + 1} día${freq ? 's' : ''}/sem`;
  const summary = `${sala.name} · ${DAYS[day]} ${time != null ? `${toHM(time)}–${toHM(time + dm.min)}` : '(elige horario)'} · ${PLAN_NAMES[plan]}`;

  const submit = () => {
    if (time == null) { toast('Elige un horario disponible'); return; }
    requestRoom({ salaId: room, d: day, start: toHM(time), end: toHM(time + dm.min), plan: planLabel, price });
    setTime(null);
    toast('Solicitud enviada. Te avisamos cuando la academia la confirme.');
  };

  return (
    <div className={s.stack}>
      <PageTitle>Mis reservas<br />de salón</PageTitle>
      <div className={s.resList}>
        {mine.map((a) => (
          <div key={a.id} className={s.res}>
            <span className={s.resNum}>{a.salaId + 1}</span>
            <div className={s.resText}>
              <b>{SALAS[a.salaId].name} · {DAYS[a.d]} {a.start}–{a.end}</b>
              <span>{a.plan}{a.price ? ` · ${a.price}` : ''}</span>
            </div>
            <Badge tone={ST[a.status].tone}>{ST[a.status].label}</Badge>
          </div>
        ))}
      </div>
      <div className={s.form}>
        <div className={s.formTitle}>Nueva reserva</div>
        <div className={s.field}>
          <div className={s.label}>Salón</div>
          <div className={s.rooms}>
            {SALAS.map((r) => (
              <button key={r.id} className={`${s.room} ${r.id === room ? s.roomOn : ''}`} onClick={() => { setRoom(r.id); setTime(null); }}>
                <b>{r.name}</b><span>Hasta {r.cap} personas</span>
              </button>
            ))}
          </div>
        </div>
        <div className={s.row}>
          <div className={s.field}>
            <div className={s.label}>Duración del bloque</div>
            <div className={s.seg}>
              {DURS.map((d, i) => <button key={d.label} className={`${s.segBtn} ${i === dur ? s.segOn : ''}`} onClick={() => { setDur(i); setTime(null); }}>{d.label}</button>)}
            </div>
          </div>
          <div className={s.field} style={{ flex: 1, minWidth: 260 }}>
            <div className={s.label}>Día</div>
            <div className={s.rdays}>
              {DAYS_SHORT.map((d, i) => <button key={d} className={`${s.rday} ${i === day ? s.rdayOn : ''}`} onClick={() => { setDay(i); setTime(null); }}>{d} {DATES[i]}</button>)}
            </div>
          </div>
        </div>
        <div className={s.field}>
          <div className={s.head}>
            <div className={s.label}>Disponibilidad</div>
            <div className={s.legend}>
              <span><i style={{ background: 'var(--bg)', border: '1px solid rgba(242,240,238,.3)' }} />Libre</span>
              <span><i style={{ background: 'rgba(242,240,238,.08)' }} />Ocupado</span>
              <span><i style={{ background: 'var(--red)' }} />Elegido</span>
            </div>
          </div>
          <div className={s.slots}>
            {slots.map((sl) => (
              <button key={sl.m} disabled={sl.busy} className={`${s.slot} ${sl.busy ? s.slotBusy : ''} ${time === sl.m ? s.slotOn : ''}`} onClick={() => setTime(sl.m)}>
                <span>{toHM(sl.m)}</span><small>{sl.busy ? 'Ocupado' : `a ${toHM(sl.m + dm.min)}`}</small>
              </button>
            ))}
          </div>
        </div>
        <div className={s.row}>
          <label className={s.field} style={{ flex: 1, minWidth: 220 }}>
            <span className={s.label}>Plan</span>
            <select className={s.select} value={plan} onChange={(e) => setPlan(+e.target.value)}>
              <option value={0}>Uso puntual</option>
              <option value={1}>Plan 3 meses</option>
              <option value={2}>Plan 6 meses</option>
              <option value={3}>Plan Emprendedor (12 meses)</option>
            </select>
          </label>
          <div className={s.field}>
            <span className={s.label}>Días por semana</span>
            <div className={s.seg} style={{ opacity: plan === 0 ? 0.35 : 1 }}>
              {[1, 2, 3].map((n, i) => <button key={n} disabled={plan === 0} className={`${s.segBtn} ${s.segSm} ${i === freq ? s.segOn : ''}`} onClick={() => setFreq(i)}>{n}</button>)}
            </div>
          </div>
        </div>
        {plan === 3 && <div className={s.warn}>Plan Emprendedor: solo de lunes a viernes de 12 a 17 h. Pago del 1 al 10 de cada mes, horas no recuperables, sin subalquiler.</div>}
        <div className={s.total}>
          <div><div className={s.totalSum}>{summary}</div><div className={s.totalPrice}>{price}</div></div>
          <button className={s.ctaMd} onClick={submit}>Solicitar reserva</button>
        </div>
      </div>
    </div>
  );
}
