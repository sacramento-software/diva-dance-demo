import { describe, expect, it } from 'vitest';
import { anotar, aEspera, deClase, estaLlena, quitar, reservasDe, salirDeEspera, vacia } from './inscripciones';

const base = { roster: ['Ana', 'Bea'], wait: [{ name: 'Cata', since: 'desde ayer' }, { name: 'Dani', since: 'desde hoy' }] };

describe('inscripciones', () => {
  it('una clase sin entrada equivale a una vacía', () => {
    expect(deClase({}, 'x')).toEqual(vacia());
  });

  it('anotar no duplica y saca a la alumna de la espera', () => {
    expect(anotar(base, 'Ana').roster).toEqual(['Ana', 'Bea']);
    const r = anotar(base, 'Cata');
    expect(r.roster).toEqual(['Ana', 'Bea', 'Cata']);
    expect(r.wait.map((w) => w.name)).toEqual(['Dani']);
  });

  it('aEspera agrega al final y no repite; salirDeEspera la quita', () => {
    expect(aEspera(base, 'Eli', 'desde hoy').wait.map((w) => w.name)).toEqual(['Cata', 'Dani', 'Eli']);
    expect(aEspera(base, 'Cata', 'x')).toBe(base);
    expect(salirDeEspera(base, 'Cata').wait.map((w) => w.name)).toEqual(['Dani']);
  });

  it('estaLlena compara inscriptas con el cupo', () => {
    expect(estaLlena(base, 2)).toBe(true);
    expect(estaLlena(base, 3)).toBe(false);
  });

  it('quitar libera el lugar y sube la primera de la espera', () => {
    const { insc, promovida } = quitar(base, 'Ana', 2);
    expect(promovida).toBe('Cata');
    expect(insc.roster).toEqual(['Bea', 'Cata']);
    expect(insc.wait.map((w) => w.name)).toEqual(['Dani']);
  });

  it('quitar sin espera no promueve a nadie; quitar a quien no está no cambia nada', () => {
    expect(quitar({ roster: ['Ana'], wait: [] }, 'Ana', 2)).toEqual({ insc: { roster: [], wait: [] }, promovida: null });
    expect(quitar(base, 'Zoe', 2)).toEqual({ insc: base, promovida: null });
  });

  it('reservasDe deriva confirmadas y esperas de una alumna', () => {
    const todas = { a: base, b: { roster: ['Cata'], wait: [] } };
    expect(reservasDe(todas, 'Ana')).toEqual([{ claseId: 'a', estado: 'confirmada' }]);
    expect(reservasDe(todas, 'Cata')).toEqual([{ claseId: 'a', estado: 'espera' }, { claseId: 'b', estado: 'confirmada' }]);
    expect(reservasDe(todas, 'Zoe')).toEqual([]);
  });
});
