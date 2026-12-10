import { DAYS } from '../config';
import { ME } from '../data/cliente';
import { PROFA } from '../data/profesora';
import { RITMOS } from '../data/ritmos';
import { SALAS } from '../data/salas';
import { llegaA, validarAviso, alcanceLabel, canalesLabel, destinoLabel, type AvisoForm } from '../domain/avisos';
import { validarClase, type ClaseForm } from '../domain/clases';
import { conflictosDe } from '../domain/conflicts';
import { reservasDe } from '../domain/inscripciones';
import { useAdmin } from './admin';
import { useApp } from './app';
import { useCliente } from './cliente';
import { useProfesora } from './profesora';
import { useToast } from './toast';

const toast = (m: string) => useToast.getState().show(m);
const nombreRitmo = (id: string) => RITMOS.find((r) => r.id === id)?.name ?? id;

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
  toast(ok ? `Reserva de ${a.who} aprobada · le avisamos por WhatsApp` : `Reserva de ${a.who} rechazada`);
}

/**
 * Publica una clase en la agenda (estado compartido). Guarda aunque haya conflicto de salón
 * (se avisa). Devuelve el texto de error si el formulario no es válido, o null si se creó.
 */
export function crearClase(f: ClaseForm): string | null {
  const r = validarClase(f);
  if (!r.ok) return r.error;
  const app = useApp.getState();
  const id = `${f.ritmoId}-${f.d}-${Date.now()}`;
  const conflicto = conflictosDe(r.clase, app.clases, app.alquileres).length > 0;
  app.patch({ clases: [...app.clases, { id, ...r.clase }] });
  useAdmin.getState().logActividad(`Nueva clase publicada: ${nombreRitmo(f.ritmoId)} · ${DAYS[f.d]} ${r.clase.start}`, 'rojo');
  toast(conflicto ? 'Clase guardada con conflicto de salón' : 'Clase creada y publicada en la agenda');
  return null;
}

/** Quita una clase de la agenda. Si la clienta de la demo estaba anotada, se le devuelve el saldo. */
export function quitarClase(id: string) {
  const app = useApp.getState();
  const c = app.clases.find((x) => x.id === id);
  if (!c) return;
  const estado = reservasDe(app.inscripciones, ME.name).find((r) => r.claseId === id)?.estado;
  const inscripciones = { ...app.inscripciones };
  delete inscripciones[id];
  app.patch({ clases: app.clases.filter((x) => x.id !== id), inscripciones });
  if (estado === 'confirmada') useCliente.setState((s) => ({ used: s.used - 1 }));
  useAdmin.getState().logActividad(`Clase quitada de la agenda: ${nombreRitmo(c.ritmoId)} · ${DAYS[c.d]} ${c.start}`, 'rosa');
  toast('Clase quitada de la grilla');
}

/** Elimina un ritmo del admin; si todavía tiene clases en la agenda, no lo permite. */
export function quitarRitmo(id: string) {
  const r = useAdmin.getState().ritmos.find((x) => x.id === id);
  if (!r) return;
  if (useApp.getState().clases.some((c) => c.ritmoId === id)) return toast(`No se puede eliminar “${r.name}”: tiene clases en la agenda. Quítalas primero.`);
  useAdmin.getState().quitarRitmo(id);
  toast(`Ritmo “${r.name}” eliminado`);
}

/**
 * Envía un aviso: queda en "Enviados" y, si la destinataria es la clienta o la profesora de la demo,
 * entra en su bandeja de notificaciones. Devuelve el texto de error, o null si se envió.
 */
export function enviarAviso(f: AvisoForm): string | null {
  const error = validarAviso(f);
  if (error) return error;
  const { clases, inscripciones } = useApp.getState();
  const reservas = reservasDe(inscripciones, ME.name);
  const ritmosCliente = reservas.flatMap((r) => clases.filter((c) => c.id === r.claseId).map((c) => nombreRitmo(c.ritmoId)));
  const llega = llegaA(f, { cliente: ME.name, ritmosCliente, ritmoProfesora: PROFA.ritmo });
  const notif = { id: `av${Date.now()}`, title: f.title.trim(), text: f.text.trim(), time: 'Ahora', read: false };
  if (llega.cliente) useCliente.getState().addNotif(notif);
  if (llega.profesora) useProfesora.getState().addNotif({ ...notif, id: `${notif.id}-p` });
  const canales = canalesLabel(f);
  useAdmin.getState().addEnviado({ title: notif.title, to: destinoLabel(f), ch: canales.join(' · ') });
  toast(`Aviso enviado a ${alcanceLabel(f)} por ${canales.join(', ')}`);
  return null;
}
