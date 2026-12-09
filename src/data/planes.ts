import type { Plan, Promo } from '../types';

export const PLANES: Plan[] = [
  { id: 'm1', kind: 'mensual', title: '1 clase por semana', sub: '4 clases · vence en 30 días', per: '/ mes', priceKey: 'm1', n: 4, feats: ['4 clases al mes', 'Elige cualquier ritmo', 'Reserva desde la app'] },
  { id: 'm2', kind: 'mensual', title: '2 clases por semana', sub: '8 clases · vence en 30 días', per: '/ mes', priceKey: 'm2', n: 8, featured: true, feats: ['8 clases al mes', 'Combina ritmos', 'Prioridad en lista de espera'] },
  { id: 'm3', kind: 'mensual', title: '3 clases por semana', sub: '12 clases · vence en 30 días', per: '/ mes', priceKey: 'm3', n: 12, feats: ['12 clases al mes', 'Combina ritmos', '10% en alquiler de salones'] },
  { id: 'c4', kind: 'cuponera', title: 'Cuponera 4 clases', sub: 'Vigencia 45 días', per: '45 días', priceKey: 'c4', n: 4, feats: ['4 clases en cualquier ritmo', 'Vigencia 45 días', 'Sin día fijo'] },
  { id: 'c8', kind: 'cuponera', title: 'Cuponera 8 clases', sub: 'Vigencia 60 días', per: '60 días', priceKey: 'c8', n: 8, featured: true, feats: ['8 clases en cualquier ritmo', 'Vigencia 60 días', 'Sin día fijo'] },
  { id: 'c12', kind: 'cuponera', title: 'Cuponera 12 clases', sub: 'Vigencia 90 días', per: '90 días', priceKey: 'c12', n: 12, feats: ['12 clases en cualquier ritmo', 'Vigencia 90 días', 'Sin día fijo'] },
  { id: 's1', kind: 'suelta', title: 'Clase suelta', sub: 'Cualquier ritmo, sujeta a cupo', per: '', priceKey: 's1', n: 1, feats: [] },
];

export const PROMOS: Promo[] = [
  { id: 'p1', big: '2x1', title: 'En tu primera clase de On Heels', text: 'Ven con una amiga y pagan una sola clase. Válido para nuevas alumnas.', until: 'Hasta el 31/12', range: '01/12 – 31/12', visible: true },
  { id: 'p2', big: '10%', title: 'Pagando el semestre completo', text: 'Aplica a cualquier plan mensual abonado por adelantado.', until: 'Todo diciembre', range: '01/12 – 31/12', visible: true },
  { id: 'p3', big: 'Gift', title: 'Gift card de Navidad', text: 'Regala una cuponera de 4 clases con tarjeta digital personalizada.', until: 'Hasta el 24/12', range: '10/12 – 24/12', visible: true },
  { id: 'p4', big: '15%', title: 'Vuelta a clases 2027', text: 'Descuento en la matrícula de marzo.', until: 'Del 15/02 al 15/03', range: '15/02 – 15/03', visible: false },
];
