import { describe, expect, it } from 'vitest';
import { crearPromo } from './promos';
import { parseMonto } from './pricing';

const ok = { title: '20% en tu primer mes', big: '20%', desde: '15/12/2026', hasta: '31/01/2027' };

describe('nueva promo', () => {
  it('arma la promo visible, con rango y "Hasta el dd/mm"', () => {
    const r = crearPromo(ok, 'p9');
    expect(r).toMatchObject({ ok: true, promo: { id: 'p9', big: '20%', range: '15/12 – 31/01', until: 'Hasta el 31/01', visible: true } });
  });
  it('sin destacado usa "Promo"', () => {
    expect(crearPromo({ ...ok, big: ' ' }, 'x')).toMatchObject({ ok: true, promo: { big: 'Promo' } });
  });
  it('rechaza título vacío, fechas mal escritas o imposibles, y rango invertido', () => {
    expect(crearPromo({ ...ok, title: '  ' }, 'x')).toEqual({ ok: false, error: 'Agrega un título' });
    expect(crearPromo({ ...ok, desde: '15-12-2026' }, 'x')).toMatchObject({ ok: false });
    expect(crearPromo({ ...ok, hasta: '31/02/2027' }, 'x')).toMatchObject({ ok: false });
    expect(crearPromo({ ...ok, hasta: '01/12/2026' }, 'x')).toMatchObject({ ok: false });
  });
});

describe('monto de un campo', () => {
  it('solo dígitos; vacío es null (no 0)', () => {
    expect(parseMonto('1.490')).toBe(1490);
    expect(parseMonto('$ 2590')).toBe(2590);
    expect(parseMonto('')).toBeNull();
    expect(parseMonto('abc')).toBeNull();
    expect(parseMonto('0')).toBe(0);
  });
});
