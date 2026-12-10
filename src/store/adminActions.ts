import { SALAS } from '../data/salas';
import { useAdmin } from './admin';
import { useApp } from './app';
import { useToast } from './toast';

/**
 * Aprueba o rechaza una solicitud de salón pendiente (estado compartido) y lo deja en la
 * actividad del Dashboard. Ignora solicitudes que ya no están pendientes.
 */
export function resolverAlquiler(id: number, status: 'confirmada' | 'rechazada') {
  const app = useApp.getState();
  const a = app.alquileres.find((x) => x.id === id);
  if (!a || a.status !== 'pendiente') return;
  app.patch({ alquileres: app.alquileres.map((x) => (x.id === id ? { ...x, status } : x)) });
  const ok = status === 'confirmada';
  useAdmin.getState().logActividad(`Reserva ${ok ? 'aprobada' : 'rechazada'} · ${SALAS[a.salaId].name} · ${a.who}`, ok ? 'verde' : 'rosa');
  useToast.getState().show(ok ? `Reserva de ${a.who} aprobada · le avisamos por WhatsApp` : `Reserva de ${a.who} rechazada`);
}
