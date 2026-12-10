import { beforeEach, describe, expect, it } from 'vitest';

const mem = new Map<string, string>();
(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k) => mem.get(k) ?? null,
  setItem: (k, v) => void mem.set(k, v),
  removeItem: (k) => void mem.delete(k),
  clear: () => mem.clear(),
  key: () => null,
  length: 0,
};

const { useProfesora } = await import('./profesora');
const { resetAll } = await import('./reset');
const { useApp } = await import('./app');
const { useCliente } = await import('./cliente');
const { deClase } = await import('../domain/inscripciones');
const rosterOf = (id: string) => deClase(useApp.getState().inscripciones, id);

describe('panel profesora', () => {
  beforeEach(() => resetAll());

  it('asistencia inicial del lunes: 5 de 8 presentes; marcar y desmarcar', () => {
    const lun = rosterOf('ballet-lun').roster;
    const count = () => lun.filter((n) => useProfesora.getState().present['ballet-lun']?.[n]).length;
    expect(count()).toBe(5);
    useProfesora.getState().togglePresent('ballet-lun', lun[7]);
    expect(count()).toBe(6);
    useProfesora.getState().markAllPresent('ballet-lun', lun);
    expect(count()).toBe(8);
  });

  it('especialidades se alternan y el reset las restaura', () => {
    useProfesora.getState().toggleSpec('Jazz');
    expect(useProfesora.getState().specs).toContain('Jazz');
    resetAll();
    expect(useProfesora.getState().specs).not.toContain('Jazz');
  });

  it('la clase del jueves tiene 12 inscriptas y 2 en lista de espera', () => {
    const r = rosterOf('ballet-jue');
    expect(r.roster).toHaveLength(12);
    expect(r.wait).toHaveLength(2);
  });

  it('la clienta que se anota aparece en el padrón de la profesora; al cancelar desaparece', () => {
    const cupo = () => useApp.getState().clases.find((c) => c.id === 'urbana-mar')!.taken;
    useCliente.getState().enroll('urbana-mar');
    expect(rosterOf('urbana-mar').roster).toContain('Valentina Pereira');
    expect(rosterOf('urbana-mar').roster).toHaveLength(cupo());
    useCliente.getState().cancel('urbana-mar');
    expect(rosterOf('urbana-mar').roster).not.toContain('Valentina Pereira');
    expect(rosterOf('urbana-mar').roster).toHaveLength(14);
  });

  it('el padrón inicial es coherente: Valentina inscripta en lunes y viernes, 2ª en espera el sábado, y taken = inscriptas', () => {
    expect(rosterOf('ballet-lun').roster).toContain('Valentina Pereira');
    expect(rosterOf('reggaeton-vie').roster).toContain('Valentina Pereira');
    expect(rosterOf('ballet-jue').roster).not.toContain('Valentina Pereira');
    expect(rosterOf('heels-sab').roster).not.toContain('Valentina Pereira');
    expect(rosterOf('heels-sab').wait.map((w) => w.name)).toEqual(['Rocío Bentancor', 'Valentina Pereira']);
    for (const c of useApp.getState().clases) expect(c.taken).toBe(rosterOf(c.id).roster.length);
  });
});
