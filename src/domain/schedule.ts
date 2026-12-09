import { CANCEL_LIMIT_MIN, DEMO_NOW } from '../config';
import type { Clase } from '../types';

export const hm = (x: string): number => {
  const [h, m] = x.split(':');
  return +h * 60 + (+m || 0);
};
export const toHM = (m: number) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
export const durMin = (c: { start: string; end: string }) => hm(c.end) - hm(c.start);
export const startAbs = (c: { d: number; start: string }) => c.d * 1440 + hm(c.start);
export const nowAbs = () => DEMO_NOW.day * 1440 + DEMO_NOW.minutes;
export const minutesToStart = (c: { d: number; start: string }) => startAbs(c) - nowAbs();
export const canCancel = (c: { d: number; start: string }) => minutesToStart(c) >= CANCEL_LIMIT_MIN;
export const rangeLabel = (c: { start: string; end: string }) => `${c.start}–${c.end}`;
export const durLabel = (c: { start: string; end: string }) => {
  const mn = durMin(c);
  return mn >= 120 ? `${mn / 60} h` : `${mn} min`;
};

export type CupoKind = 'full' | 'last' | 'free';
export interface CupoBadge {
  kind: CupoKind;
  text: string;
  short: string;
}
/** Completo → lista de espera; ≤2 → últimos lugares; resto → N lugares. */
export function cupoBadge(c: Pick<Clase, 'cupo' | 'taken'>): CupoBadge {
  const f = c.cupo - c.taken;
  if (f <= 0) return { kind: 'full', text: 'Completo · lista de espera', short: 'Completo' };
  if (f <= 2) return { kind: 'last', text: `Últimos ${f} lugares`, short: `Últimos ${f}` };
  return { kind: 'free', text: `${f} lugares`, short: `${f} lugares` };
}

/** Superposición en la misma sala y día (rangos abiertos al final). */
export interface Slot {
  d: number;
  salaId: number;
  start: string;
  end: string;
}
export const overlap = (a: Slot, b: Slot) =>
  a.d === b.d && a.salaId === b.salaId && hm(a.start) < hm(b.end) && hm(b.start) < hm(a.end);

export const initials = (s: string, max = 2) =>
  s.split(' ').map((w) => w[0]).slice(0, max).join('');
