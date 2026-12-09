import { useEffect, useState } from 'react';

/** true si el ancho de ventana es >= px (mobile-first: lo usan los breakpoints del diseño). */
export function useMinWidth(px: number) {
  const q = `(min-width:${px}px)`;
  const [ok, setOk] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setOk(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [q]);
  return ok;
}
