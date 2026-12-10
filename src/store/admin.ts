import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedAdmin, type Config, type Enviado, type Tono } from '../data/admin';
import { aplicarPago } from '../domain/clientes';
import type { Profesora } from '../types';

type Data = ReturnType<typeof seedAdmin>;
export const ADMIN_KEY = 'diva-demo-admin-v1';
const MAX_ACTIVIDAD = 20;
const MAX_ENVIADOS = 30;
const FECHA_DEMO = '14 dic';

export interface RitmoDatos {
  name: string;
  level: string;
  desc: string;
}
export interface ProfesoraDatos {
  name: string;
  email: string;
  valorHora: number;
}

interface AdminState extends Data {
  /** Agrega una línea al inicio de la actividad reciente del Dashboard. */
  logActividad: (text: string, tone: Tono) => void;
  /** Con `id` edita un ritmo; sin id crea uno propio (solo existe en el admin). */
  guardarRitmo: (id: string | null, v: RitmoDatos) => void;
  quitarRitmo: (id: string) => void;
  addProfesora: (v: ProfesoraDatos) => Profesora;
  /** Pago manual: la clienta queda "Al día" y el pago entra en su historial. */
  registrarPago: (name: string, monto: number, metodo: string) => void;
  addEnviado: (e: Omit<Enviado, 'id' | 'time'>) => void;
  setConfig: (c: Config) => void;
  reset: () => void;
}

export const useAdmin = create<AdminState>()(
  persist(
    (set) => ({
      ...seedAdmin(),
      logActividad: (text, tone) =>
        set((s) => ({ actividad: [{ id: `n${Date.now()}-${s.actividad.length}`, text, time: 'Ahora', tone }, ...s.actividad].slice(0, MAX_ACTIVIDAD) })),
      guardarRitmo: (id, v) =>
        set((s) => ({
          ritmos: id
            ? s.ritmos.map((r) => (r.id === id ? { ...r, ...v } : r))
            : [...s.ritmos, { id: `r${Date.now()}`, ...v, img: '', pos: '50% 50%', propio: true }],
        })),
      quitarRitmo: (id) => set((s) => ({ ritmos: s.ritmos.filter((r) => r.id !== id) })),
      addProfesora: (v) => {
        const p = { id: `pr${Date.now()}`, name: v.name, ritmoId: '', hours: 0, valorHora: v.valorHora, email: v.email, propia: true };
        set((s) => ({ profesoras: [...s.profesoras, p] }));
        return p;
      },
      registrarPago: (name, monto, metodo) =>
        set((s) => ({ clientes: s.clientes.map((c) => (c.name === name ? aplicarPago(c, monto, metodo, FECHA_DEMO) : c)) })),
      addEnviado: (e) =>
        set((s) => ({ enviados: [{ id: `e${Date.now()}`, time: 'Ahora', ...e }, ...s.enviados].slice(0, MAX_ENVIADOS) })),
      setConfig: (config) => set({ config }),
      reset: () => set(seedAdmin()),
    }),
    { name: ADMIN_KEY, version: 1 },
  ),
);
