import { create } from 'zustand';

let timer: ReturnType<typeof setTimeout> | undefined;
interface ToastState {
  message: string | null;
  show: (m: string) => void;
}
export const useToast = create<ToastState>((set) => ({
  message: null,
  show: (m) => {
    set({ message: m });
    clearTimeout(timer);
    timer = setTimeout(() => set({ message: null }), 2800);
  },
}));
