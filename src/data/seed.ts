import type { AlquilerSala, Clase, EstadoReserva } from '../types';
import { CLASES } from './clases';
import { ME } from './cliente';
import { NAMES } from './profesora';
import { PROMOS } from './planes';
import { DEFAULT_PRICES } from '../domain/pricing';
import type { Espera, Inscripciones } from '../domain/inscripciones';

export const ALQUILERES: AlquilerSala[] = [
  { id: 1, who: 'Martina Silva', salaId: 1, d: 0, start: '19:30', end: '20:30', plan: 'Uso puntual', status: 'pendiente' },
  { id: 2, who: 'Valentina Pereira', salaId: 1, d: 5, start: '15:00', end: '16:30', plan: 'Uso puntual', status: 'pendiente', price: '$1.100' },
  { id: 3, who: 'Agustina Martínez', salaId: 2, d: 4, start: '17:00', end: '18:00', plan: 'Plan 3 meses', status: 'pendiente' },
  { id: 4, who: 'Estudio Pilates Lu', salaId: 0, d: 2, start: '12:00', end: '14:00', plan: 'Plan Emprendedor', status: 'confirmada' },
  { id: 5, who: 'Valentina Pereira', salaId: 0, d: 3, start: '10:00', end: '11:00', plan: 'Plan 3 meses · 1 día/sem', status: 'confirmada', price: '$1.800/mes' },
  { id: 6, who: 'Crew Urbana MVD', salaId: 3, d: 2, start: '19:00', end: '21:00', plan: 'Plan 6 meses', status: 'confirmada' },
];

/** Clases en las que la clienta de la demo parte anotada o en espera. El resto del padrón es relleno. */
const CLIENTA: Record<string, EstadoReserva> = { 'ballet-lun': 'confirmada', 'reggaeton-vie': 'confirmada', 'heels-sab': 'espera' };

/** Esperas de relleno (delante de la clienta, si ella también espera). */
const ESPERAS: Record<string, Espera[]> = {
  'ballet-jue': [{ name: 'Mercedes Píriz', since: 'desde el 12/12' }, { name: 'Andrea Viera', since: 'desde hoy' }],
  'heels-sab': [{ name: 'Rocío Bentancor', since: 'desde ayer' }],
};

/**
 * Padrón inicial: una sola fuente de inscriptas y esperas por clase. El relleno se toma del padrón
 * de nombres sin la clienta de la demo, que solo aparece donde `CLIENTA` lo indica.
 */
export function seedInscripciones(clases: Clase[]): Inscripciones {
  const otras = NAMES.filter((n) => n !== ME.name);
  return Object.fromEntries(
    clases.map((c) => {
      const estado = CLIENTA[c.id];
      const roster = estado === 'confirmada' ? [ME.name, ...otras.slice(0, c.taken - 1)] : otras.slice(0, c.taken);
      const wait = [...(ESPERAS[c.id] ?? []), ...(estado === 'espera' ? [{ name: ME.name, since: 'desde hoy' }] : [])];
      return [c.id, { roster, wait }];
    }),
  );
}

/** Estado compartido (opción C): lo que cambia el admin y ven la home, la cliente y la profesora. */
export const seedShared = () => {
  const inscripciones = seedInscripciones(CLASES);
  return {
    // `taken` se escribe siempre a la par del padrón (ver `setInscripcion` en store/app.ts).
    clases: CLASES.map((c) => ({ ...c, taken: inscripciones[c.id].roster.length })),
    inscripciones,
    alquileres: ALQUILERES.map((a) => ({ ...a })),
    prices: { ...DEFAULT_PRICES },
    rent: {} as Record<string, number | string>,
    promos: PROMOS.map((p) => ({ ...p })),
  };
};
