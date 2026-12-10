import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedCliente, ME } from '../data/cliente';
import { canCancel } from '../domain/schedule';
import type { AlquilerSala, Compra, Notificacion, Reserva } from '../types';
import { useApp } from './app';

type Data = ReturnType<typeof seedCliente>;
export const CLIENTE_KEY = 'diva-demo-cliente-v1';

export type EnrollResult = 'ok' | 'espera' | 'sin-saldo';
export type CancelResult = 'ok' | 'tarde';

interface ClienteState extends Data {
  /** Reglas: llena → lista de espera; sin saldo → no reserva; si no, confirma y descuenta. */
  enroll: (claseId: string) => EnrollResult;
  /** No cancela con menos de 2 h; si cancela devuelve el saldo y libera el cupo. */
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

const setTaken = (claseId: string, delta: number) => {
  const { clases, patch } = useApp.getState();
  patch({ clases: clases.map((c) => (c.id === claseId ? { ...c, taken: c.taken + delta } : c)) });
};

export const useCliente = create<ClienteState>()(
  persist(
    (set, get) => ({
      ...seedCliente(),
      enroll: (claseId) => {
        const clase = useApp.getState().clases.find((c) => c.id === claseId);
        if (!clase) return 'sin-saldo';
        const upsert = (estado: Reserva['estado']) =>
          set((s) => ({ reservas: [...s.reservas.filter((r) => r.claseId !== claseId), { claseId, estado }] }));
        if (clase.cupo - clase.taken <= 0) {
          upsert('espera');
          return 'espera';
        }
        const { total, used } = get();
        if (total - used <= 0) return 'sin-saldo';
        upsert('confirmada');
        set((s) => ({ used: s.used + 1 }));
        setTaken(claseId, 1);
        return 'ok';
      },
      cancel: (claseId) => {
        const clase = useApp.getState().clases.find((c) => c.id === claseId);
        if (!clase || !canCancel(clase)) return 'tarde';
        set((s) => ({ reservas: s.reservas.filter((r) => r.claseId !== claseId), used: s.used - 1 }));
        setTaken(claseId, -1);
        return 'ok';
      },
      leaveWait: (claseId) => set((s) => ({ reservas: s.reservas.filter((r) => r.claseId !== claseId) })),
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
    { name: CLIENTE_KEY, version: 1 },
  ),
);
