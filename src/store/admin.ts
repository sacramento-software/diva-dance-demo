import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedAdmin, type Tono } from '../data/admin';

type Data = ReturnType<typeof seedAdmin>;
export const ADMIN_KEY = 'diva-demo-admin-v1';
const MAX_ACTIVIDAD = 20;

interface AdminState extends Data {
  /** Agrega una línea al inicio de la actividad reciente del Dashboard. */
  logActividad: (text: string, tone: Tono) => void;
  reset: () => void;
}

export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      ...seedAdmin(),
      logActividad: (text, tone) =>
        set((s) => ({ actividad: [{ id: `n${Date.now()}-${s.actividad.length}`, text, time: 'Ahora', tone }, ...s.actividad].slice(0, MAX_ACTIVIDAD) })),
      reset: () => set(seedAdmin()),
    }),
    { name: ADMIN_KEY, version: 1 },
  ),
);
