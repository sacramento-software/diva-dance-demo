import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { seedProfesora } from '../data/profesora';

type Data = ReturnType<typeof seedProfesora>;
export const PROFESORA_KEY = 'diva-demo-profesora-v1';

interface ProfesoraState extends Data {
  togglePresent: (claseId: string, name: string) => void;
  markAllPresent: (claseId: string, names: string[]) => void;
  setBio: (b: string) => void;
  toggleSpec: (s: string) => void;
  markAllRead: () => void;
  reset: () => void;
}

export const useProfesora = create<ProfesoraState>()(
  persist(
    (set) => ({
      ...seedProfesora(),
      togglePresent: (claseId, name) =>
        set((s) => ({ present: { ...s.present, [claseId]: { ...s.present[claseId], [name]: !s.present[claseId]?.[name] } } })),
      markAllPresent: (claseId, names) =>
        set((s) => ({ present: { ...s.present, [claseId]: Object.fromEntries(names.map((n) => [n, true])) } })),
      setBio: (bio) => set({ bio }),
      toggleSpec: (sp) => set((s) => ({ specs: s.specs.includes(sp) ? s.specs.filter((x) => x !== sp) : [...s.specs, sp] })),
      markAllRead: () => set((s) => ({ notifs: s.notifs.map((n) => ({ ...n, read: true })) })),
      reset: () => set(seedProfesora()),
    }),
    { name: PROFESORA_KEY, version: 1 },
  ),
);
