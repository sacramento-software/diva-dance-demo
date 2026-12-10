import { Badge, Button } from '../../components/ui';
import { DAYS } from '../../config';
import { RITMOS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import { conflictoLabel, conflictosDe } from '../../domain/conflicts';
import { useApp } from '../../store/app';
import { resolverAlquiler } from '../../store/adminActions';
import type { AlquilerSala } from '../../types';
import s from './Admin.module.css';

const nombreRitmo = (id: string) => RITMOS.find((r) => r.id === id)?.name ?? id;
const ESTADO = { pendiente: ['pend', 'Pendiente'], confirmada: ['ok', 'Confirmada'], rechazada: ['neutral', 'Rechazada'] } as const;

/** Fila de solicitud de salón: quién, cuándo, conflictos (solo si está pendiente) y aprobar/rechazar. */
export function SolicitudRow({ a, showStatus }: { a: AlquilerSala; showStatus?: boolean }) {
  const clases = useApp((x) => x.clases);
  const alquileres = useApp((x) => x.alquileres);
  const pendiente = a.status === 'pendiente';
  const conflictos = pendiente ? conflictosDe(a, clases, alquileres, { alquilerId: a.id }).map((c) => conflictoLabel(c, nombreRitmo)) : [];
  const [tone, label] = ESTADO[a.status];
  return (
    <div className={s.solic}>
      <div className={s.solicInfo}>
        <b>{a.who}</b>
        <span>{SALAS[a.salaId].name} · {DAYS[a.d]} {a.start}–{a.end} · {a.plan}</span>
        {conflictos.length > 0 && <em>Se superpone con {conflictos.join(', ')}</em>}
      </div>
      {showStatus && <Badge tone={tone}>{label}</Badge>}
      {pendiente && (
        <div className={s.solicBtns}>
          <Button variant="outline" onClick={() => resolverAlquiler(a.id, 'rechazada')} style={{ height: 40, padding: '0 12px', fontSize: 13 }}>Rechazar</Button>
          <Button onClick={() => resolverAlquiler(a.id, 'confirmada')} style={{ height: 40, padding: '0 14px', fontSize: 13 }}>Aprobar</Button>
        </div>
      )}
    </div>
  );
}
