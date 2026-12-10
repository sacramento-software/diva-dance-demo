import type { Reserva } from '../types';

/** Una alumna en lista de espera y desde cuándo espera. */
export interface Espera {
  name: string;
  since: string;
}

/** Quiénes están inscriptas (en orden de alta) y quiénes esperan (en orden de llegada) en una clase. */
export interface Inscripcion {
  roster: string[];
  wait: Espera[];
}

/** Padrón de toda la academia: una `Inscripcion` por id de clase. Fuente única de inscriptas y esperas. */
export type Inscripciones = Record<string, Inscripcion>;

export const vacia = (): Inscripcion => ({ roster: [], wait: [] });

/** Una clase sin entrada en el padrón (por ejemplo, recién creada) equivale a una vacía. */
export const deClase = (todas: Inscripciones, claseId: string): Inscripcion => todas[claseId] ?? vacia();

export const estaLlena = (i: Inscripcion, cupo: number) => i.roster.length >= cupo;

/** Inscribe a la alumna (si no estaba) y la saca de la espera. No valida el cupo: eso lo decide quien llama. */
export const anotar = (i: Inscripcion, name: string): Inscripcion => ({
  roster: i.roster.includes(name) ? i.roster : [...i.roster, name],
  wait: i.wait.filter((w) => w.name !== name),
});

/** Suma a la alumna al final de la espera; si ya esperaba, no cambia nada. */
export const aEspera = (i: Inscripcion, name: string, since: string): Inscripcion =>
  i.wait.some((w) => w.name === name) ? i : { ...i, wait: [...i.wait, { name, since }] };

export const salirDeEspera = (i: Inscripcion, name: string): Inscripcion => ({ ...i, wait: i.wait.filter((w) => w.name !== name) });

/**
 * Da de baja a una inscripta. Si queda un lugar libre y hay espera, la primera de la lista pasa a
 * inscripta (`promovida`). Si `name` no estaba inscripta, no cambia nada.
 */
export function quitar(i: Inscripcion, name: string, cupo: number): { insc: Inscripcion; promovida: string | null } {
  if (!i.roster.includes(name)) return { insc: i, promovida: null };
  const roster = i.roster.filter((n) => n !== name);
  const [proxima, ...resto] = i.wait;
  if (proxima && roster.length < cupo) return { insc: { roster: [...roster, proxima.name], wait: resto }, promovida: proxima.name };
  return { insc: { roster, wait: i.wait }, promovida: null };
}

/** Reservas de una alumna, derivadas del padrón: inscripta → confirmada; en espera → espera. */
export function reservasDe(todas: Inscripciones, name: string): Reserva[] {
  return Object.entries(todas).flatMap(([claseId, i]): Reserva[] =>
    i.roster.includes(name) ? [{ claseId, estado: 'confirmada' }] : i.wait.some((w) => w.name === name) ? [{ claseId, estado: 'espera' }] : [],
  );
}
