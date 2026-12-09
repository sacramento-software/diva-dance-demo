import { SALAS } from '../../data/salas';
import { RITMOS, PROFESORAS } from '../../data/ritmos';
import type { Clase } from '../../types';

export const ritmoOf = (c: Clase) => RITMOS.find((r) => r.id === c.ritmoId)!;
export const profeOf = (c: Clase) => PROFESORAS.find((p) => p.id === c.profesoraId)!;
export const salaOf = (c: Clase) => SALAS[c.salaId];

/** Con HashRouter los anchors #id chocan con la ruta: se hace scroll por JS. */
export const scrollToId = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
export const goTo = (id: string) => (e: { preventDefault: () => void }) => {
  e.preventDefault();
  scrollToId(id);
};
export const NAV = [['clases', 'Clases'], ['agenda', 'Agenda'], ['planes', 'Planes'], ['salones', 'Salones'], ['nosotras', 'Nosotras'], ['contacto', 'Contacto']] as const;
