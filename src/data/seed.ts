import type { AlquilerSala } from '../types';
import { CLASES } from './clases';
import { PROMOS } from './planes';
import { DEFAULT_PRICES } from '../domain/pricing';

export const ALQUILERES: AlquilerSala[] = [
  { id: 1, who: 'Martina Silva', salaId: 1, d: 0, start: '19:30', end: '20:30', plan: 'Uso puntual', status: 'pendiente' },
  { id: 2, who: 'Valentina Pereira', salaId: 1, d: 5, start: '15:00', end: '16:30', plan: 'Uso puntual', status: 'pendiente', price: '$1.100' },
  { id: 3, who: 'Agustina Martínez', salaId: 2, d: 4, start: '17:00', end: '18:00', plan: 'Plan 3 meses', status: 'pendiente' },
  { id: 4, who: 'Estudio Pilates Lu', salaId: 0, d: 2, start: '12:00', end: '14:00', plan: 'Plan Emprendedor', status: 'confirmada' },
  { id: 5, who: 'Valentina Pereira', salaId: 0, d: 3, start: '10:00', end: '11:00', plan: 'Plan 3 meses · 1 día/sem', status: 'confirmada', price: '$1.800/mes' },
  { id: 6, who: 'Crew Urbana MVD', salaId: 3, d: 2, start: '19:00', end: '21:00', plan: 'Plan 6 meses', status: 'confirmada' },
];

/** Estado compartido (opción C): lo que cambia el admin y ven la home, la cliente y la profesora. */
export const seedShared = () => ({
  clases: CLASES.map((c) => ({ ...c })),
  alquileres: ALQUILERES.map((a) => ({ ...a })),
  prices: { ...DEFAULT_PRICES },
  rent: {} as Record<string, number | string>,
  promos: PROMOS.map((p) => ({ ...p })),
});
