import { describe, expect, it } from 'vitest';
import { conflictoLabel, conflictosDe } from './conflicts';
import { CLASES } from '../data/clases';
import { ALQUILERES } from '../data/seed';

const nombre = (id: string) => (id === 'flamenco' ? 'Flamenco' : id);

describe('conflictos de salón', () => {
  it('el alquiler pendiente de Martina (Salón 1, lun 19:30) choca con Flamenco', () => {
    const martina = ALQUILERES[0];
    const cs = conflictosDe(martina, CLASES, ALQUILERES, { alquilerId: martina.id });
    expect(cs).toHaveLength(1);
    expect(conflictoLabel(cs[0], nombre)).toBe('Flamenco (19:00–20:00)');
  });

  it('un horario que empieza justo cuando termina otro no choca', () => {
    const slot = { d: 0, salaId: 1, start: '20:00', end: '21:00' };
    expect(conflictosDe(slot, CLASES, [])).toHaveLength(0);
  });

  it('otra sala u otro día no chocan', () => {
    expect(conflictosDe({ d: 0, salaId: 3, start: '19:00', end: '20:00' }, CLASES, [])).toHaveLength(0);
    expect(conflictosDe({ d: 1, salaId: 1, start: '19:00', end: '20:00' }, CLASES, [])).toHaveLength(0);
  });

  it('los alquileres rechazados no cuentan, y se ignora el propio', () => {
    const slot = { d: 0, salaId: 1, start: '19:30', end: '20:30' };
    const rechazada = { ...ALQUILERES[0], id: 99, status: 'rechazada' as const };
    expect(conflictosDe(slot, [], [rechazada])).toHaveLength(0);
    const vigente = { ...rechazada, status: 'confirmada' as const };
    expect(conflictosDe(slot, [], [vigente])).toHaveLength(1);
    expect(conflictosDe(slot, [], [vigente], { alquilerId: 99 })).toHaveLength(0);
  });

  it('los datos de arranque tienen exactamente un alquiler en conflicto', () => {
    const enConflicto = ALQUILERES.filter((a) => conflictosDe(a, CLASES, ALQUILERES, { alquilerId: a.id }).length > 0);
    expect(enConflicto.map((a) => a.who)).toEqual(['Martina Silva']);
  });
});
