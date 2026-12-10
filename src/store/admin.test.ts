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

const { useAdmin } = await import('./admin');
const { resetAll } = await import('./reset');
const { useApp } = await import('./app');
const { resolverAlquiler } = await import('./adminActions');
const { rentKey, rentPrice } = await import('../domain/pricing');
const { SALAS } = await import('../data/salas');

describe('panel admin', () => {
  beforeEach(() => resetAll());

  it('arranca con 5 líneas de actividad', () => {
    expect(useAdmin.getState().actividad).toHaveLength(5);
  });

  it('logActividad agrega al inicio, con "Ahora", y respeta el tope de 20', () => {
    useAdmin.getState().logActividad('Reserva aprobada', 'verde');
    const [primera] = useAdmin.getState().actividad;
    expect(primera).toMatchObject({ text: 'Reserva aprobada', time: 'Ahora', tone: 'verde' });
    for (let i = 0; i < 30; i++) useAdmin.getState().logActividad(`n${i}`, 'rojo');
    expect(useAdmin.getState().actividad).toHaveLength(20);
  });

  it('aprobar una solicitud la confirma en el estado compartido y queda en la actividad', () => {
    resolverAlquiler(1, 'confirmada');
    expect(useApp.getState().alquileres.find((a) => a.id === 1)?.status).toBe('confirmada');
    expect(useAdmin.getState().actividad[0]).toMatchObject({ text: 'Reserva aprobada · Salón 2 · Martina Silva', tone: 'verde' });
  });

  it('rechazar la marca rechazada; una ya resuelta (o inexistente) no se toca ni se registra', () => {
    resolverAlquiler(2, 'rechazada');
    expect(useApp.getState().alquileres.find((a) => a.id === 2)?.status).toBe('rechazada');
    const n = useAdmin.getState().actividad.length;
    resolverAlquiler(2, 'confirmada'); // ya rechazada
    resolverAlquiler(4, 'rechazada'); // ya confirmada de origen
    resolverAlquiler(999, 'confirmada'); // no existe
    expect(useApp.getState().alquileres.find((a) => a.id === 2)?.status).toBe('rechazada');
    expect(useApp.getState().alquileres.find((a) => a.id === 4)?.status).toBe('confirmada');
    expect(useAdmin.getState().actividad).toHaveLength(n);
  });

  it('un precio editado y un override de alquiler llegan al estado compartido; el reset los borra', () => {
    useApp.getState().patch({ prices: { ...useApp.getState().prices, m1: 1600 }, rent: { [rentKey(0, 0, 0, 0)]: 2000 } });
    expect(useApp.getState().prices.m1).toBe(1600);
    expect(rentPrice(SALAS[0], 0, 0, 0, useApp.getState().rent)).toBe(2000);
    resetAll();
    expect(useApp.getState().prices.m1).toBe(1490);
    expect(rentPrice(SALAS[0], 0, 0, 0, useApp.getState().rent)).toBe(1800);
  });

  it('resetAll() devuelve la actividad al inicio', () => {
    useAdmin.getState().logActividad('algo', 'ambar');
    resetAll();
    expect(useAdmin.getState().actividad).toHaveLength(5);
  });
});
