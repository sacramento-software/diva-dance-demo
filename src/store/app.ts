import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEY } from '../config';
import { seedShared } from '../data/seed';
import type { Inscripcion } from '../domain/inscripciones';
import type { Role } from '../types';

type Shared = ReturnType<typeof seedShared>;

interface AppState extends Shared {
  role: Role | null;
  login: (role: Role) => void;
  logout: () => void;
  patch: (p: Partial<Shared>) => void;
  /** Única vía para cambiar el padrón de una clase: actualiza `inscripciones` y `taken` a la vez. */
  setInscripcion: (claseId: string, insc: Inscripcion) => void;
  /** Vuelve todo al estado inicial de la demo y borra localStorage. */
  resetDemo: () => void;
}

export const useApp = create<AppState>()(
  persist(
    (set) => ({
      ...seedShared(),
      role: null,
      login: (role) => set({ role }),
      logout: () => set({ role: null }),
      patch: (p) => set(p),
      setInscripcion: (claseId, insc) =>
        set((s) => ({
          inscripciones: { ...s.inscripciones, [claseId]: insc },
          clases: s.clases.map((c) => (c.id === claseId ? { ...c, taken: insc.roster.length } : c)),
        })),
      resetDemo: () => {
        localStorage.removeItem(STORAGE_KEY);
        set({ ...seedShared(), role: null });
      },
    }),
    {
      name: STORAGE_KEY,
      version: 2,
      // v1 no tenía padrón: se reinicia lo compartido para que `taken` y `inscripciones` coincidan.
      migrate: (persisted, version) => (version < 2 ? { ...seedShared(), role: (persisted as { role?: Role | null }).role ?? null } : persisted) as AppState,
    },
  ),
);
