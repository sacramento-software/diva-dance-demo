import type { Prices, Sala } from '../types';

export const fmt = (n: number | string) => '$' + String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const r50 = (n: number) => Math.round(n / 50) * 50;

export const DURS = [
  { label: '1 h', min: 60, m: 1 },
  { label: '1 h 30', min: 90, m: 1.45 },
  { label: '2 h', min: 120, m: 1.9 },
] as const;

/** Filas de tarifa mensual de alquiler: base por 1, 2 y 3 días/semana. */
export const RENT_BASE = [
  { label: '3 meses', sub: 'Contrato trimestral', v: [1800, 3400, 4800] },
  { label: '6 meses', sub: 'Contrato semestral', v: [1600, 3000, 4200] },
  { label: 'Plan Emprendedor', sub: '12 meses · L a V 12–17 h', v: [1450, 2700, 3800] },
] as const;

export const rentKey = (sala: number, dur: number, row: number, col: number) => `${sala}-${dur}-${row}-${col}`;

/** Tarifa = r50(base × mult_sala × mult_duración), salvo override del admin. */
export function rentPrice(sala: Sala, dur: number, row: number, col: number, overrides: Record<string, number | string> = {}): number {
  const o = overrides[rentKey(sala.id, dur, row, col)];
  if (o !== undefined && o !== '') return Number(o);
  return r50(RENT_BASE[row].v[col] * sala.mult * DURS[dur].m);
}

/** Uso puntual: base $650 × sala × duración. */
export const SPOT_BASE = 650;
export const spotPrice = (sala: Sala, dur: number) => r50(SPOT_BASE * sala.mult * DURS[dur].m);

/** Liquidación de una profesora: horas dictadas × valor hora. */
export const aLiquidar = (horas: number, valorHora: number) => horas * valorHora;

/** Texto de un campo de monto → número entero, o null si está vacío (sin dígitos). */
export function parseMonto(s: string): number | null {
  const digits = s.replace(/\D/g, '');
  return digits === '' ? null : parseInt(digits, 10);
}

export const DEFAULT_PRICES: Prices = { m1: 1490, m2: 2590, m3: 3490, c4: 1790, c8: 3290, c12: 4590, s1: 590, s2: 900 };
