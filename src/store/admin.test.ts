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
const { crearClase, quitarClase, quitarRitmo, enviarAviso } = await import('./adminActions');
const { useCliente } = await import('./cliente');
const { useProfesora } = await import('./profesora');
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

  const claseForm = { ritmoId: 'flamenco', profesoraId: 'lucia', d: 2, salaId: 1, start: '18:00', end: '19:00', cupo: '10' };

  it('crear una clase la publica en la agenda compartida; un formulario inválido no crea nada', () => {
    const antes = useApp.getState().clases.length;
    expect(crearClase({ ...claseForm, end: '17:00' })).toMatch(/posterior/);
    expect(useApp.getState().clases).toHaveLength(antes);
    expect(crearClase(claseForm)).toBeNull();
    const nueva = useApp.getState().clases.at(-1)!;
    expect(useApp.getState().clases).toHaveLength(antes + 1);
    expect(nueva).toMatchObject({ ritmoId: 'flamenco', d: 2, salaId: 1, taken: 0, cupo: 10 });
  });

  it('quitar una clase en la que la clienta estaba anotada le devuelve el saldo', () => {
    const { used } = useCliente.getState();
    quitarClase('ballet-lun'); // Valentina la tiene confirmada
    expect(useApp.getState().clases.some((c) => c.id === 'ballet-lun')).toBe(false);
    expect(useCliente.getState().reservas.some((r) => r.claseId === 'ballet-lun')).toBe(false);
    expect(useCliente.getState().used).toBe(used - 1);
    quitarClase('heels-sab'); // estaba en lista de espera: no devuelve saldo
    expect(useCliente.getState().used).toBe(used - 1);
  });

  it('un ritmo con clases en la agenda no se puede eliminar; sin clases sí', () => {
    quitarRitmo('flamenco');
    expect(useAdmin.getState().ritmos.some((r) => r.id === 'flamenco')).toBe(true);
    useApp.getState().patch({ clases: useApp.getState().clases.filter((c) => c.ritmoId !== 'flamenco') });
    quitarRitmo('flamenco');
    expect(useAdmin.getState().ritmos.some((r) => r.id === 'flamenco')).toBe(false);
  });

  it('un pago manual deja a la morosa "Al día"', () => {
    useAdmin.getState().registrarPago('Lucía Fernández', 2590, 'Efectivo');
    const lucia = useAdmin.getState().clientes.find((c) => c.name === 'Lucía Fernández')!;
    expect(lucia.status).toBe('Al día');
    expect(lucia.pays[0].concept).toBe('Pago manual · Efectivo');
  });

  const aviso = { aud: 'todas' as const, ritmo: 'Flamenco', persona: 'Valentina Pereira', canales: { inapp: true, email: false, wa: false }, title: 'Hola Divas', text: 'Mensaje' };

  it('un aviso a todas llega a la bandeja de la clienta y de la profesora y queda en Enviados', () => {
    const c0 = useCliente.getState().notifs.length;
    const p0 = useProfesora.getState().notifs.length;
    expect(enviarAviso(aviso)).toBeNull();
    expect(useCliente.getState().notifs[0]).toMatchObject({ title: 'Hola Divas', read: false });
    expect(useProfesora.getState().notifs[0]).toMatchObject({ title: 'Hola Divas', read: false });
    expect(useCliente.getState().notifs).toHaveLength(c0 + 1);
    expect(useProfesora.getState().notifs).toHaveLength(p0 + 1);
    expect(useAdmin.getState().enviados[0]).toMatchObject({ title: 'Hola Divas', to: 'Todas (128)', ch: 'In-app' });
  });

  it('un aviso sin canal no se envía; a una persona ajena no llega a ningún panel', () => {
    expect(enviarAviso({ ...aviso, canales: { inapp: false, email: false, wa: false } })).toBe('Elige al menos un canal');
    expect(useAdmin.getState().enviados).toHaveLength(2);
    const c0 = useCliente.getState().notifs.length;
    expect(enviarAviso({ ...aviso, aud: 'persona', persona: 'Camila Rodríguez' })).toBeNull();
    expect(useCliente.getState().notifs).toHaveLength(c0);
    expect(useAdmin.getState().enviados).toHaveLength(3);
  });

  it('resetAll() devuelve la actividad al inicio', () => {
    useAdmin.getState().logActividad('algo', 'ambar');
    resetAll();
    expect(useAdmin.getState().actividad).toHaveLength(5);
  });
});
