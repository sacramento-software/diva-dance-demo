import { useState } from 'react';
import { asset } from '../../config';
import { AMENITIES, RENT_CONDITIONS, SALAS } from '../../data/salas';
import { DURS, RENT_BASE, fmt, rentPrice } from '../../domain/pricing';
import { useApp } from '../../store/app';
import { Button, Tabs } from '../../components/ui';
import s from './Home.module.css';

export function SalonesSection({ onReserve }: { onReserve: () => void }) {
  const rent = useApp((x) => x.rent);
  const [sala, setSala] = useState(0);
  const [dur, setDur] = useState(0);
  const room = SALAS[sala];
  return (
    <section id="salones" className={`${s.section} ${s.narrow}`}>
      <div className={s.secHead}>
        <div>
          <div className="eyebrow">Alquiler de salones</div>
          <h2 className={`display ${s.h2}`}>Tu espacio<br />para crear</h2>
        </div>
        <p className={s.secLead}>Cuatro salones equipados para ensayos, clases propias, sesiones de fotos y contenido. Elige uno para ver sus tarifas.</p>
      </div>
      <div className={s.rooms}>
        {SALAS.map((r) => (
          <button key={r.id} className={s.room} style={{ borderColor: r.id === sala ? 'var(--red)' : 'transparent' }} onClick={() => setSala(r.id)}>
            <div className={s.roomPh}>{r.img ? <img src={asset(r.img)} alt={r.name} /> : `foto · ${r.name}`}</div>
            <div className={s.roomBody}>
              <div>
                <div className="display" style={{ fontSize: 36, lineHeight: 0.95 }}>{r.name}</div>
                <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>{r.note}</div>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <div className="display" style={{ fontSize: 40, lineHeight: 0.9, color: r.id === sala ? 'var(--red)' : 'var(--text)' }}>{r.cap}</div>
                <div style={{ fontSize: 12, color: 'var(--muted-2)' }}>personas</div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <div style={{ marginTop: 28 }}>
        <div className={s.miniTitle}>Incluido en todos los salones</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{AMENITIES.map((a) => <span key={a} className={s.chip}>{a}</span>)}</div>
      </div>

      <div className={s.tarifas}>
        <div className={s.tarifasHead}>
          <div>
            <div className="display" style={{ fontSize: 'clamp(36px,4vw,48px)', lineHeight: 0.95 }}>Tarifas · {room.name}</div>
            <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 4 }}>Valores mensuales en $ UY según duración del bloque y días por semana.</div>
          </div>
          <Tabs on="bg" value={dur} onChange={setDur} tabs={DURS.map((d, i) => ({ key: i, label: d.label }))} />
        </div>
        <div className={s.priceGrid}>
          <div className={s.th}>Plan</div>
          {['1 día/sem', '2 días/sem', '3 días/sem'].map((h) => <div key={h} className={`${s.th} ${s.right}`}>{h}</div>)}
          {RENT_BASE.map((row, ri) => (
            <div key={row.label} style={{ display: 'contents' }}>
              <div className={s.td}><div style={{ fontSize: 15, fontWeight: 700 }}>{row.label}</div><div style={{ fontSize: 12, color: 'var(--muted-2)', marginTop: 2 }}>{row.sub}</div></div>
              {[0, 1, 2].map((ci) => <div key={ci} className={`${s.td} ${s.right} display`} style={{ fontSize: 'clamp(24px,2.4vw,32px)', lineHeight: 1 }}>{fmt(rentPrice(room, dur, ri, ci, rent))}</div>)}
            </div>
          ))}
        </div>
        <div className={s.tarifasFoot}>
          <span style={{ fontSize: 13, color: 'var(--muted-2)' }}>Para reservar necesitas una cuenta. La reserva queda pendiente hasta que la academia la confirme.</span>
          <Button onClick={onReserve}>Reservar {room.name}</Button>
        </div>
      </div>

      <div className={s.emp}>
        <div className={s.empRed}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase' }}>12 meses · L a V · 12 a 17 h</div>
          <div className="display" style={{ fontSize: 'clamp(52px,6vw,80px)', lineHeight: 0.88 }}>Plan<br />Emprendedor</div>
          <p className="serif" style={{ fontSize: 22, lineHeight: 1.3 }}>Un espacio fijo para hacer crecer tu proyecto.</p>
          <p style={{ fontSize: 15, lineHeight: 1.55 }}>Pensado para profes independientes, entrenadoras, coreógrafas, fotógrafas y creadoras de contenido que necesitan un salón estable en horario diurno, con la mejor tarifa del año.</p>
        </div>
        <div className={s.empCond}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '.16em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 10 }}>Condiciones generales</div>
          {RENT_CONDITIONS.map((t, i) => (
            <div key={t} className={s.cond}><span className="display" style={{ fontSize: 24, lineHeight: 1, color: 'var(--red)' }}>{String(i + 1).padStart(2, '0')}</span><span style={{ fontSize: 15, lineHeight: 1.45 }}>{t}</span></div>
          ))}
          <Button variant="outline" onClick={onReserve} style={{ marginTop: 16, alignSelf: 'flex-start' }}>Reservar Plan Emprendedor</Button>
        </div>
      </div>
    </section>
  );
}
