import { describe, expect, it } from 'vitest';
import { validarClase, type ClaseForm } from './clases';
import { aplicarPago, contarEstado, filtrarClientes } from './clientes';
import { alcanceLabel, destinoLabel, llegaA, validarAviso, type AvisoForm, type Contexto } from './avisos';
import { paresEnConflicto } from './conflicts';
import { aLiquidar } from './pricing';
import { CLASES } from '../data/clases';
import { ALQUILERES } from '../data/seed';
import { seedAdmin } from '../data/admin';

const form: ClaseForm = { ritmoId: 'flamenco', profesoraId: 'lucia', d: 2, salaId: 1, start: '9:30', end: '10:30', cupo: '10' };

describe('nueva clase', () => {
  it('normaliza la hora ("9:30" → "09:30") y arma la clase sin cupos tomados', () => {
    expect(validarClase(form)).toMatchObject({ ok: true, clase: { start: '09:30', end: '10:30', cupo: 10, taken: 0, salaId: 1 } });
  });
  it('rechaza horas inválidas, fin <= inicio y cupo 0 o vacío', () => {
    expect(validarClase({ ...form, start: '25:00' })).toMatchObject({ ok: false });
    expect(validarClase({ ...form, end: 'abc' })).toMatchObject({ ok: false });
    expect(validarClase({ ...form, end: '09:30' })).toMatchObject({ ok: false });
    expect(validarClase({ ...form, cupo: '0' })).toMatchObject({ ok: false });
    expect(validarClase({ ...form, cupo: '' })).toMatchObject({ ok: false });
  });
});

describe('clientes', () => {
  const { clientes } = seedAdmin();
  it('12 clientas: 2 con pago pendiente y 3 por vencer', () => {
    expect(clientes).toHaveLength(12);
    expect(contarEstado(clientes, 'Pago pendiente')).toBe(2);
    expect(contarEstado(clientes, 'Por vencer')).toBe(3);
  });
  it('busca por nombre o plan, sin distinguir mayúsculas, y combina con el filtro', () => {
    expect(filtrarClientes(clientes, 'valentina', 'todas')).toHaveLength(1);
    expect(filtrarClientes(clientes, 'CUPONERA', 'todas')).toHaveLength(3);
    expect(filtrarClientes(clientes, 'plan', 'Pago pendiente').map((c) => c.name)).toEqual(['Lucía Fernández', 'Micaela Silva']);
    expect(filtrarClientes(clientes, 'zzz', 'todas')).toHaveLength(0);
  });
  it('un pago manual deja "Al día" y suma el pago al inicio, sin tocar la original', () => {
    const lucia = clientes.find((c) => c.name === 'Lucía Fernández')!;
    const pagada = aplicarPago(lucia, 2590, 'Efectivo', '14 dic');
    expect(pagada.status).toBe('Al día');
    expect(pagada.pays[0]).toEqual({ date: '14 dic', concept: 'Pago manual · Efectivo', amount: '$2.590' });
    expect(pagada.pays).toHaveLength(lucia.pays.length + 1);
    expect(lucia.status).toBe('Pago pendiente');
  });
});

describe('avisos', () => {
  const base: AvisoForm = { aud: 'todas', ritmo: 'Flamenco', persona: 'Camila Rodríguez', canales: { inapp: true, email: false, wa: false }, title: 'Hola', text: 'Mensaje' };
  const ctx: Contexto = { cliente: 'Valentina Pereira', ritmosCliente: ['Ballet para adultos', 'Reggaetón Femme'], ritmoProfesora: 'Ballet para adultos' };

  it('valida canal, título y mensaje', () => {
    expect(validarAviso(base)).toBeNull();
    expect(validarAviso({ ...base, canales: { inapp: false, email: false, wa: false } })).toBe('Elige al menos un canal');
    expect(validarAviso({ ...base, title: ' ' })).toBe('Agrega un título');
    expect(validarAviso({ ...base, text: '' })).toBe('Escribe el mensaje');
  });
  it('etiquetas de destino y alcance', () => {
    expect(destinoLabel(base)).toBe('Todas (128)');
    expect(destinoLabel({ ...base, aud: 'ritmo' })).toBe('Flamenco (12)');
    expect(alcanceLabel({ ...base, aud: 'persona' })).toBe('Camila Rodríguez');
    expect(alcanceLabel(base)).toBe('128 alumnas');
  });
  it('a quién le llega en la demo: todas → ambas; ritmo → quien lo tiene; persona → solo si es la clienta', () => {
    expect(llegaA(base, ctx)).toEqual({ cliente: true, profesora: true });
    expect(llegaA({ ...base, aud: 'ritmo', ritmo: 'Ballet para adultos' }, ctx)).toEqual({ cliente: true, profesora: true });
    expect(llegaA({ ...base, aud: 'ritmo', ritmo: 'Flamenco' }, ctx)).toEqual({ cliente: false, profesora: false });
    expect(llegaA({ ...base, aud: 'persona' }, ctx)).toEqual({ cliente: false, profesora: false });
    expect(llegaA({ ...base, aud: 'persona', persona: 'Valentina Pereira' }, ctx)).toEqual({ cliente: true, profesora: false });
  });
});

describe('conflictos globales y liquidación', () => {
  it('con los datos de arranque hay exactamente un par: Flamenco vs. alquiler de Martina', () => {
    const pares = paresEnConflicto(CLASES, ALQUILERES);
    expect(pares).toHaveLength(1);
    expect(pares[0]).toMatchObject({ salaId: 1, d: 0 });
  });
  it('un alquiler rechazado deja de contar', () => {
    const sinMartina = ALQUILERES.map((a) => (a.id === 1 ? { ...a, status: 'rechazada' as const } : a));
    expect(paresEnConflicto(CLASES, sinMartina)).toHaveLength(0);
  });
  it('a liquidar = horas × valor hora', () => {
    expect(aLiquidar(10, 900)).toBe(9000);
    expect(aLiquidar(0, 900)).toBe(0);
  });
});
