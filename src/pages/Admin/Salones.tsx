import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button, Tabs } from '../../components/ui';
import { asset, DAYS, DAYS_SHORT } from '../../config';
import { AMENITIES, SALAS } from '../../data/salas';
import { hm } from '../../domain/schedule';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import { SolicitudRow } from './SolicitudRow';
import { nombreRitmo } from './util';
import s from './Admin.module.css';

const T0 = 9 * 60; // la línea de tiempo va de 9:00 a 22:00
const TS = 13 * 60;
const HORAS = Array.from({ length: 13 }, (_, i) => `${9 + i}:00`);

interface Bloque { start: string; end: string; label: string; kind: 'clase' | 'confirmada' | 'pendiente' }

export function Salones() {
  const clases = useApp((x) => x.clases);
  const alquileres = useApp((x) => x.alquileres);
  const show = useToast((x) => x.show);
  const [dia, setDia] = useState(0);
  const [salaSel, setSalaSel] = useState(SALAS[0].id);

  const bloques = (salaId: number, d: number): Bloque[] => [
    ...clases.filter((c) => c.salaId === salaId && c.d === d).map((c): Bloque => ({ start: c.start, end: c.end, label: nombreRitmo(c.ritmoId), kind: 'clase' })),
    ...alquileres.filter((a) => a.salaId === salaId && a.d === d && a.status !== 'rechazada').map((a): Bloque => ({ start: a.start, end: a.end, label: a.who, kind: a.status === 'pendiente' ? 'pendiente' : 'confirmada' })),
  ];

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <PageTitle>Salones</PageTitle>
        <Button variant="outline" size="lg" onClick={() => show('Cambios guardados')}>+ Nuevo salón</Button>
      </div>

      <div className={s.rooms}>
        {SALAS.map((r) => (
          <div key={r.id} className={s.room}>
            <div className={s.roomImg}>{r.img ? <img src={asset(r.img)} alt={r.name} /> : `fotos · ${r.name}`}</div>
            <div className={s.roomBody}>
              <div>
                <div className={s.roomName}>{r.name}</div>
                <div className={s.roomCap}>{r.cap} personas · {AMENITIES.length} equipos</div>
              </div>
              <Button variant="outline" onClick={() => show('Cambios guardados')} style={{ height: 40, padding: '0 12px', fontSize: 13 }}>Editar</Button>
            </div>
          </div>
        ))}
      </div>

      {/* Escritorio: un día, todos los salones */}
      <section className={`${s.card} ${s.occDesk}`}>
        <div className={s.cardHead}>
          <div className={s.cardTitle}>Ocupación · {DAYS[dia]}</div>
          <Tabs tabs={DAYS_SHORT.map((d, i) => ({ key: i, label: d }))} value={dia} onChange={setDia} on="bg" />
        </div>
        <div className={s.scrollX}>
          <div className={s.timeline}>
            <HorasRow />
            {SALAS.map((r) => <TimelineRow key={r.id} label={r.name} bloques={bloques(r.id, dia)} />)}
          </div>
        </div>
      </section>

      {/* Mobile: un salón, toda la semana */}
      <section className={`${s.card} ${s.occMobile}`}>
        <div className={s.cardTitle}>Ocupación · {SALAS.find((r) => r.id === salaSel)?.name}</div>
        <Tabs tabs={SALAS.map((r) => ({ key: r.id, label: r.name }))} value={salaSel} onChange={setSalaSel} on="bg" />
        <div className={s.scrollX}>
          <div className={s.timeline}>
            <HorasRow />
            {DAYS_SHORT.map((d, i) => <TimelineRow key={d} label={d} bloques={bloques(salaSel, i)} />)}
          </div>
        </div>
      </section>

      <section className={s.card}>
        <div className={s.cardTitle}>Solicitudes de reserva</div>
        {alquileres.map((a) => <SolicitudRow key={a.id} a={a} showStatus />)}
      </section>
    </div>
  );
}

function HorasRow() {
  return (
    <div className={s.tlRow}>
      <span />
      <div className={s.tlHours}>{HORAS.map((h) => <span key={h}>{h}</span>)}</div>
    </div>
  );
}

function TimelineRow({ label, bloques }: { label: string; bloques: Bloque[] }) {
  return (
    <div className={s.tlRow}>
      <span className={s.tlRoom}>{label}</span>
      <div className={s.tlTrack}>
        {bloques.map((b) => (
          <div
            key={`${b.kind}-${b.start}-${b.label}`}
            className={`${s.block} ${s[`block_${b.kind}`]}`}
            style={{ left: `${((hm(b.start) - T0) / TS) * 100}%`, width: `${((hm(b.end) - hm(b.start)) / TS) * 100}%` }}
          >
            <b>{b.start}–{b.end}</b><br />{b.label}
          </div>
        ))}
      </div>
    </div>
  );
}
