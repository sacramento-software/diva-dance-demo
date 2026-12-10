import { PROFESORAS, RITMOS } from '../../data/ritmos';

/** Nombre del ritmo de una clase (los de la agenda son siempre los del catálogo base). */
export const nombreRitmo = (id: string) => RITMOS.find((r) => r.id === id)?.name ?? id;
export const nombreProfesora = (id: string) => PROFESORAS.find((p) => p.id === id)?.name ?? id;
