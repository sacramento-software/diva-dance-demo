import type { AlquilerSala, Clase } from '../types';
import { overlap, type Slot } from './schedule';

export type Conflicto =
  | { kind: 'clase'; clase: Clase }
  | { kind: 'alquiler'; alquiler: AlquilerSala };

interface Ignorar {
  claseId?: string;
  alquilerId?: number;
}

/**
 * Con qué choca un horario en la misma sala y día: clases y alquileres que no estén rechazados.
 * `ignorar` excluye al propio elemento cuando se evalúa uno ya guardado.
 */
export function conflictosDe(slot: Slot, clases: Clase[], alquileres: AlquilerSala[], ignorar: Ignorar = {}): Conflicto[] {
  const out: Conflicto[] = [];
  for (const clase of clases) if (clase.id !== ignorar.claseId && overlap(slot, clase)) out.push({ kind: 'clase', clase });
  for (const alquiler of alquileres)
    if (alquiler.status !== 'rechazada' && alquiler.id !== ignorar.alquilerId && overlap(slot, alquiler)) out.push({ kind: 'alquiler', alquiler });
  return out;
}

export interface Par {
  a: Conflicto;
  b: Conflicto;
  salaId: number;
  d: number;
}
const slotDe = (c: Conflicto): Slot => (c.kind === 'clase' ? c.clase : c.alquiler);

/** Todos los pares de clases/alquileres (no rechazados) que se pisan entre sí. */
export function paresEnConflicto(clases: Clase[], alquileres: AlquilerSala[]): Par[] {
  const items: Conflicto[] = [
    ...clases.map((clase): Conflicto => ({ kind: 'clase', clase })),
    ...alquileres.filter((a) => a.status !== 'rechazada').map((alquiler): Conflicto => ({ kind: 'alquiler', alquiler })),
  ];
  const out: Par[] = [];
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++)
      if (overlap(slotDe(items[i]), slotDe(items[j]))) out.push({ a: items[i], b: items[j], salaId: slotDe(items[i]).salaId, d: slotDe(items[i]).d });
  return out;
}

/** Texto corto del conflicto, ej. "Flamenco (19:00–20:00)" o "alquiler de Ana (19:30–20:30)". */
export function conflictoLabel(c: Conflicto, nombreRitmo: (ritmoId: string) => string): string {
  return c.kind === 'clase'
    ? `${nombreRitmo(c.clase.ritmoId)} (${c.clase.start}–${c.clase.end})`
    : `alquiler de ${c.alquiler.who}${c.alquiler.status === 'pendiente' ? ' pendiente' : ''} (${c.alquiler.start}–${c.alquiler.end})`;
}
