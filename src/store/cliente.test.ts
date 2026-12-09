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

const { useApp } = await import('./app');
const { useCliente } = await import('./cliente');
const { resetAll } = await import('./reset');
const taken = (id: string) => useApp.getState().clases.find((c) => c.id === id)!.taken;

describe('reglas de la cliente', () => {
  beforeEach(() => resetAll());

  it('anotarse descuenta saldo y suma cupo; clase llena va a lista de espera', () => {
    expect(useCliente.getState().enroll('urbana-mar')).toBe('ok');
    expect(useCliente.getState().used).toBe(6);
    expect(taken('urbana-mar')).toBe(15);
    const used = useCliente.getState().used;
    expect(useCliente.getState().enroll('ballet-jue')).toBe('espera');
    expect(useCliente.getState().used).toBe(used);
    expect(taken('ballet-jue')).toBe(12);
  });

  it('sin saldo no reserva', () => {
    useCliente.setState({ used: 8 });
    expect(useCliente.getState().enroll('urbana-mar')).toBe('sin-saldo');
    expect(taken('urbana-mar')).toBe(14);
  });

  it('no cancela con menos de 2 h (ballet lunes 19:00 con ahora 17:30) y sí con más', () => {
    expect(useCliente.getState().cancel('ballet-lun')).toBe('tarde');
    expect(useCliente.getState().used).toBe(5);
    expect(useCliente.getState().cancel('reggaeton-vie')).toBe('ok');
    expect(useCliente.getState().used).toBe(4);
    expect(taken('reggaeton-vie')).toBe(12);
  });

  it('pago aprobado acredita clases; transferencia queda pendiente sin acreditar', () => {
    useCliente.getState().addCompra({ date: '14 dic', title: 'x', sub: 'Mercado Pago', amount: 1, status: 'Aprobado' }, 4);
    expect(useCliente.getState().total).toBe(12);
    useCliente.getState().addCompra({ date: '14 dic', title: 'x', sub: 'Transferencia', amount: 1, status: 'Pendiente' }, 4);
    expect(useCliente.getState().total).toBe(12);
  });

  it('solicitar salón crea un alquiler pendiente en el estado compartido', () => {
    const n = useApp.getState().alquileres.length;
    useCliente.getState().requestRoom({ salaId: 0, d: 1, start: '09:00', end: '10:00', plan: 'Uso puntual', price: '$650' });
    const a = useApp.getState().alquileres;
    expect(a).toHaveLength(n + 1);
    expect(a[a.length - 1]).toMatchObject({ who: 'Valentina Pereira', status: 'pendiente' });
  });
});
