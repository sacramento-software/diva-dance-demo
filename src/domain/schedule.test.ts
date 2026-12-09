import { describe, expect, it } from 'vitest';
import { canCancel, cupoBadge, overlap } from './schedule';
import { rentPrice, spotPrice } from './pricing';
import { SALAS } from '../data/salas';

describe('reglas de negocio', () => {
  it('badge de cupo', () => {
    expect(cupoBadge({ cupo: 12, taken: 12 }).kind).toBe('full');
    expect(cupoBadge({ cupo: 12, taken: 11 }).short).toBe('Últimos 1');
    expect(cupoBadge({ cupo: 12, taken: 8 }).short).toBe('4 lugares');
  });
  it('no se cancela con menos de 2 h (hoy 17:30)', () => {
    expect(canCancel({ d: 0, start: '19:00' })).toBe(false); // faltan 90 min
    expect(canCancel({ d: 0, start: '19:30' })).toBe(true); // faltan 120 min
    expect(canCancel({ d: 3, start: '18:00' })).toBe(true);
  });
  it('conflicto de sala', () => {
    const a = { d: 0, salaId: 1, start: '19:00', end: '20:00' };
    expect(overlap(a, { d: 0, salaId: 1, start: '19:30', end: '20:30' })).toBe(true);
    expect(overlap(a, { d: 0, salaId: 1, start: '20:00', end: '21:00' })).toBe(false);
    expect(overlap(a, { d: 0, salaId: 2, start: '19:30', end: '20:30' })).toBe(false);
  });
  it('precios de salas', () => {
    expect(rentPrice(SALAS[0], 0, 0, 0)).toBe(1800);
    expect(rentPrice(SALAS[3], 2, 0, 0)).toBe(7500); // 1800×2.2×1.9=7524 → 7500
    expect(spotPrice(SALAS[0], 0)).toBe(650);
  });
});
