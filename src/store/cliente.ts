import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedCliente, ME } from '../data/cliente';
import { anotar, aEspera, deClase, estaLlena, quitar, salirDeEspera } from '../domain/inscripciones';
import { canCancel } from '../domain/schedule';
import type { AlquilerSala, Compra, Notificacion } from '../types';
import { useApp } from './app';

type Data = ReturnType<typeof seedCliente>;
export const CLIENTE_KEY = 'diva-demo-cliente-v1';

export type EnrollResult = 'ok' | 'espera' | 'sin-saldo';
export type CancelResult = 'ok' | 'tarde';

/**
 * Las reservas de la clienta no se guardan acá: salen del padrón compartido (`useApp().inscripciones`)
 * con `reservasDe`. Este store solo guarda saldo, compras y avisos.
 */
interface ClienteState extends Data {
  /** Reglas: llena → lista de espera; sin saldo → no reserva; si no, confirma y descuenta. */
  enroll: (claseId: string) => EnrollResult;
  /** No cancela con menos de 2 h; si cancela devuelve el saldo y libera el cupo (sube la primera de la espera). */
  cancel: (claseId: string) => CancelResult;
  leaveWait: (claseId: string) => void;
  /** Checkout aprobado: acredita `n` clases y registra el pago. */
  addCompra: (c: Compra, n: number, planName?: string) => void;
  markAllRead: () => void;
  /** Aviso del admin: entra como no leído al inicio de la lista. */
  addNotif: (n: Notificacion) => void;
  requestRoom: (a: Omit<AlquilerSala, 'id' | 'who' | 'status'>) => void;
  reset: () => void;
}

export const useCliente = create<ClienteState>()(
  persist(
    (set, get) => ({
      ...seedCliente(),
      enroll: (claseId) => {
        const app = useApp.getState();
        const clase = app.clases.find((c) => c.id === claseId);
        if (!clase) return 'sin-saldo';
        const insc = deClase(app.inscripciones, claseId);
        if (insc.roster.includes(ME.name)) return 'ok'; // ya inscripta: no se cobra dos veces
        if (estaLlena(insc, clase.cupo)) {
          app.setInscripcion(claseId, aEspera(insc, ME.name, 'desde hoy'));
          return 'espera';
        }
        const { total, used } = get();
        if (total - used <= 0) return 'sin-saldo';
        app.setInscripcion(claseId, anotar(insc, ME.name));
        set((s) => ({ used: s.used + 1 }));
        return 'ok';
      },
      cancel: (claseId) => {
        const app = useApp.getState();
        const clase = app.clases.find((c) => c.id === claseId);
        if (!clase || !canCancel(clase)) return 'tarde';
        const insc = deClase(app.inscripciones, claseId);
        if (!insc.roster.includes(ME.name)) return 'ok'; // no estaba inscripta: no hay saldo que devolver
        app.setInscripcion(claseId, quitar(insc, ME.name, clase.cupo).insc);
        set((s) => ({ used: s.used - 1 }));
        return 'ok';
      },
      leaveWait: (claseId) => {
        const app = useApp.getState();
        app.setInscripcion(claseId, salirDeEspera(deClase(app.inscripciones, claseId), ME.name));
      },
      addCompra: (c, n, planName) =>
        set((s) => ({
          compras: [c, ...s.compras],
          total: c.status === 'Aprobado' ? s.total + n : s.total,
          planName: c.status === 'Aprobado' && planName ? planName : s.planName,
        })),
      markAllRead: () => set((s) => ({ notifs: s.notifs.map((n) => ({ ...n, read: true })) })),
      addNotif: (n) => set((s) => ({ notifs: [n, ...s.notifs] })),
      requestRoom: (a) => {
        const { alquileres, patch } = useApp.getState();
        const id = Math.max(0, ...alquileres.map((x) => x.id)) + 1;
        patch({ alquileres: [...alquileres, { ...a, id, who: ME.name, status: 'pendiente' }] });
      },
      reset: () => set(seedCliente()),
    }),
    {
      name: CLIENTE_KEY,
      version: 2,
      // v1 guardaba `reservas` y un saldo acorde; se reinicia junto con el padrón compartido.
      migrate: (persisted, version) => (version < 2 ? seedCliente() : persisted) as ClienteState,
    },
  ),
);
