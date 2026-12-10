export type Tono = 'rojo' | 'verde' | 'ambar' | 'rosa';

export interface Actividad {
  id: string;
  text: string;
  time: string;
  tone: Tono;
}

const ACTIVIDAD: Actividad[] = [
  { id: 'a1', text: 'Valentina Pereira se anotó a Ballet para adultos (lun 19:00)', time: 'Hace 2 h', tone: 'rojo' },
  { id: 'a2', text: 'Pago aprobado · Camila Rodríguez · Cuponera 8 · $3.290', time: 'Hace 3 h', tone: 'verde' },
  { id: 'a3', text: 'Nueva solicitud de Salón 2 · Martina Silva', time: 'Hace 5 h', tone: 'ambar' },
  { id: 'a4', text: 'On Heels del sábado quedó completa (12/12)', time: 'Ayer', tone: 'rojo' },
  { id: 'a5', text: 'Lucía Fernández pasó a morosa (plan vencido 10/12)', time: 'Ayer', tone: 'rosa' },
];

/** Ingresos por mes, en miles de $ UY (el último es el mes en curso). */
export const INGRESOS: [mes: string, miles: number][] = [
  ['jul', 318], ['ago', 334], ['sep', 352], ['oct', 371], ['nov', 389], ['dic', 412],
];

/** Ocupación por ritmo, en %. */
export const OCUPACION: [ritmo: string, pct: number][] = [
  ['On Heels', 100], ['Ballet (jue)', 100], ['Reggaetón Femme', 87], ['Flamenco', 80], ['Danza urbana', 70], ['Academia de modelaje', 50],
];

/** Cifras fijas del Dashboard (no salen de ningún estado de la demo). */
export const KPI_BASE = {
  alumnas: 128,
  ingresos: '$412.300',
  ocupacion: '83%',
  /** reservas de salón ya cerradas que no están en la lista de solicitudes */
  reservasPrevias: 8,
  porVencer: 11,
  morosas: 2,
};

/** Estado propio del admin (lo compartido vive en seedShared). */
export const seedAdmin = () => ({
  actividad: ACTIVIDAD.map((a) => ({ ...a })),
});
