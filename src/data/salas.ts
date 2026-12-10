import type { Sala } from '../types';

export const SALAS: Sala[] = [
  { id: 0, name: 'Salón 1', img: 'estudio-violeta.png', cap: 10, note: 'Íntimo, ideal para clases personalizadas', mult: 1 },
  { id: 1, name: 'Salón 2', img: 'estudio-azul.png', cap: 12, note: 'Espejos completos y piso flotante', mult: 1.15 },
  { id: 2, name: 'Salón 3', img: 'estudio-rosa.png', cap: 15, note: 'Barras de ballet y luces LED', mult: 1.3 },
  { id: 3, name: 'Salón 4', img: 'image-MAHdVQX9w2Q.png', cap: 40, note: 'El más grande: shows, muestras y talleres', mult: 2.2 },
];

export const AMENITIES = ['Parlante Bluetooth', 'Luces LED', 'Smart TV', 'Proyector', 'Micrófono', 'Aro de luz', 'Soporte para celulares', 'Ventilador', 'Wi‑Fi', 'Living', 'Cocina', 'Baños'];

export const RENT_CONDITIONS = [
  'Contrato de 12 meses, de lunes a viernes entre las 12:00 y las 17:00.',
  'Pago por adelantado del 1 al 10 de cada mes.',
  'Las horas no utilizadas no son recuperables.',
  'No se permite subalquilar el salón a terceros.',
  'Uso del equipamiento incluido según reglamento de la academia.',
];

export const PLAN_NAMES = ['Uso puntual', 'Plan 3 meses', 'Plan 6 meses', 'Plan Emprendedor'];
