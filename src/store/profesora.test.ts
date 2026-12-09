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
const { rosterOf } = await import('../data/profesora');

describe('panel profesora', () => {
  beforeEach(() => resetAll());

  it('asistencia inicial del lunes: 5 de 8 presentes; marcar y desmarcar', () => {
    const lun = rosterOf('ballet-lun', 8).roster;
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
    const r = rosterOf('ballet-jue', 12);
    expect(r.roster).toHaveLength(12);
    expect(r.wait).toHaveLength(2);
  });
});
