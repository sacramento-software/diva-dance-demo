import { fmt } from '../domain/pricing';
import type { Cliente, ClienteEstado, Profesora } from '../types';
import { PROFESORAS, RITMOS } from './ritmos';

export type Tono = 'rojo' | 'verde' | 'ambar' | 'rosa';

/** Valor hora de las profesoras de la academia. */
export const VALOR_HORA = 900;

/** Ritmo tal como lo ve el admin. Los `propio` solo existen en el admin: no aparecen en la Home. */
export interface AdminRitmo {
  id: string;
  name: string;
  level: string;
  desc: string;
  img: string;
  pos: string;
  propio?: boolean;
}
export interface AdminProfesora extends Profesora {
  valorHora: number;
  email: string;
  /** creada desde el admin: todavía no puede tener clases */
  propia?: boolean;
}
export interface Enviado {
  id: string;
  title: string;
  to: string;
  ch: string;
  time: string;
}
export interface Config {
  nombre: string;
  direccion: string;
  whatsapp: string;
  instagram: string;
  perfilNombre: string;
  perfilEmail: string;
  cancelH: string;
  vencDias: string;
  graciaDias: string;
  pagoHasta: string;
  autoEspera: boolean;
}

const CONFIG: Config = {
  nombre: 'Diva Dance',
  direccion: 'Av. Brasil 2741, Pocitos, Montevideo',
  whatsapp: '099 123 456',
  instagram: '@divadance.uy',
  perfilNombre: 'Dirección Diva Dance',
  perfilEmail: 'hola@divadance.com.uy',
  cancelH: '2',
  vencDias: '30',
  graciaDias: '10',
  pagoHasta: '10',
  autoEspera: true,
};

const ENVIADOS: Enviado[] = [
  { id: 'e1', title: 'Muestra de fin de año', to: 'Todas (128)', ch: 'In-app · Email', time: '12 dic' },
  { id: 'e2', title: 'Cambio de salón Heels', to: 'On Heels (12)', ch: 'WhatsApp', time: '05 dic' },
];

type Fila = [name: string, plan: string, saldo: string, status: ClienteEstado, phone: string, since: string, att: number];
const CLIENTES: Fila[] = [
  ['Valentina Pereira', 'Plan 2x semana', '3 clases', 'Al día', '099 482 117', 'mar 2025', 64],
  ['Camila Rodríguez', 'Cuponera 8', '5 clases', 'Al día', '098 221 904', 'ago 2024', 71],
  ['Lucía Fernández', 'Plan 1x semana', '0 clases', 'Pago pendiente', '091 556 302', 'feb 2025', 22],
  ['Florencia González', 'Plan 3x semana', '7 clases', 'Por vencer', '099 873 441', 'jun 2023', 120],
  ['Agustina Martínez', 'Plan 2x semana', '2 clases', 'Al día', '094 310 778', 'oct 2025', 18],
  ['Sofía López', 'Cuponera 4', '1 clase', 'Por vencer', '092 665 019', 'sep 2025', 9],
  ['Micaela Silva', 'Plan 1x semana', '0 clases', 'Pago pendiente', '097 144 862', 'abr 2025', 30],
  ['Martina Sosa', 'Plan 2x semana', '4 clases', 'Al día', '099 902 336', 'ene 2024', 88],
  ['Carolina Díaz', 'Cuponera 12', '9 clases', 'Al día', '098 457 120', 'nov 2025', 6],
  ['Natalia Suárez', 'Plan 3x semana', '6 clases', 'Al día', '091 238 655', 'may 2024', 102],
  ['Paula Castro', 'Plan 1x semana', '1 clase', 'Por vencer', '095 781 403', 'jul 2025', 20],
  ['Josefina Núñez', 'Clase suelta', '0 clases', 'Al día', '099 316 247', 'dic 2026', 1],
];
const clienteDe = ([name, plan, saldo, status, phone, since, att]: Fila): Cliente => ({
  name, plan, saldo, status, phone, since, att,
  pays: [
    { date: '01 dic', concept: plan, amount: status === 'Pago pendiente' ? 'Pendiente' : fmt(2590) },
    { date: '01 nov', concept: plan, amount: fmt(2590) },
  ],
});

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
  { id: 'a5', text: 'Lucía Fernández pasó a pago pendiente (plan vencido 10/12)', time: 'Ayer', tone: 'rosa' },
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
};

/** Estado propio del admin (lo compartido vive en seedShared). */
export const seedAdmin = () => ({
  actividad: ACTIVIDAD.map((a) => ({ ...a })),
  ritmos: RITMOS.map((r): AdminRitmo => ({ id: r.id, name: r.name, level: r.level, desc: r.short, img: r.img, pos: r.pos })),
  profesoras: PROFESORAS.map((p): AdminProfesora => ({ ...p, valorHora: VALOR_HORA, email: '' })),
  clientes: CLIENTES.map(clienteDe),
  enviados: ENVIADOS.map((e) => ({ ...e })),
  config: { ...CONFIG },
});
