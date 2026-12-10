import type { Promo } from '../types';

export interface PromoForm {
  title: string;
  big: string;
  /** dd/mm/aaaa */
  desde: string;
  /** dd/mm/aaaa */
  hasta: string;
}
export type PromoResult = { ok: true; promo: Promo } | { ok: false; error: string };

/** dd/mm/aaaa → fecha real (rechaza 31/02, etc.), o null. */
function parseFecha(s: string): { d: string; m: string; date: Date } | null {
  const x = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s.trim());
  if (!x) return null;
  const [, d, m, y] = x;
  const date = new Date(+y, +m - 1, +d);
  return date.getFullYear() === +y && date.getMonth() === +m - 1 && date.getDate() === +d ? { d, m, date } : null;
}

/** Valida el formulario de nueva promo y arma la Promo lista para la home. */
export function crearPromo(f: PromoForm, id: string): PromoResult {
  const title = f.title.trim();
  if (!title) return { ok: false, error: 'Agrega un título' };
  const a = parseFecha(f.desde);
  const b = parseFecha(f.hasta);
  if (!a || !b) return { ok: false, error: 'Ingresa las fechas con el formato dd/mm/aaaa' };
  if (b.date < a.date) return { ok: false, error: 'La fecha “Hasta” no puede ser anterior a “Desde”' };
  return {
    ok: true,
    promo: {
      id,
      big: f.big.trim() || 'Promo',
      title,
      text: 'Nueva promoción',
      until: `Hasta el ${b.d}/${b.m}`,
      range: `${a.d}/${a.m} – ${b.d}/${b.m}`,
      visible: true,
    },
  };
}
