import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEY } from '../config';
import { seedShared } from '../data/seed';
import type { Role } from '../types';

type Shared = ReturnType<typeof seedShared>;

interface AppState extends Shared {
  role: Role | null;
  login: (role: Role) => void;
  logout: () => void;
  patch: (p: Partial<Shared>) => void;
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
      resetDemo: () => {
        localStorage.removeItem(STORAGE_KEY);
        set({ ...seedShared(), role: null });
      },
    }),
    { name: STORAGE_KEY, version: 1 },
  ),
);
