import type { Clase } from '../types';
import { hm, toHM } from './schedule';

export interface ClaseForm {
  ritmoId: string;
  profesoraId: string;
  d: number;
  salaId: number;
  start: string;
  end: string;
  cupo: string;
}
export type ClaseResult = { ok: true; clase: Omit<Clase, 'id'> } | { ok: false; error: string };

const HORA = /^([01]?\d|2[0-3]):([0-5]\d)$/;
/** "9:30" → "09:30"; null si no es una hora válida. */
const normHora = (s: string): string | null => {
  const m = HORA.exec(s.trim());
  return m ? toHM(+m[1] * 60 + +m[2]) : null;
};

/** Valida el formulario de nueva clase (horas HH:MM, fin posterior al inicio, cupo ≥ 1) y arma la Clase sin id. */
export function validarClase(f: ClaseForm): ClaseResult {
  const start = normHora(f.start);
  const end = normHora(f.end);
  if (!start || !end) return { ok: false, error: 'Ingresa las horas con el formato HH:MM (por ejemplo 19:00)' };
  if (hm(end) <= hm(start)) return { ok: false, error: 'La hora de fin debe ser posterior a la de inicio' };
  const cupo = /^\d+$/.test(f.cupo.trim()) ? parseInt(f.cupo, 10) : 0;
  if (cupo < 1) return { ok: false, error: 'El cupo debe ser de al menos 1 lugar' };
  return { ok: true, clase: { ritmoId: f.ritmoId, profesoraId: f.profesoraId, d: f.d, salaId: f.salaId, start, end, cupo, taken: 0 } };
}
