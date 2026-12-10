import type { Cliente, ClienteEstado } from '../types';
import { fmt } from './pricing';

export type FiltroCliente = 'todas' | ClienteEstado;

/** Busca por nombre o plan (sin distinguir mayúsculas) y filtra por estado de pago. */
export function filtrarClientes(list: Cliente[], q: string, filtro: FiltroCliente): Cliente[] {
  const nq = q.trim().toLowerCase();
  return list.filter((c) => (!nq || c.name.toLowerCase().includes(nq) || c.plan.toLowerCase().includes(nq)) && (filtro === 'todas' || c.status === filtro));
}

export const contarEstado = (list: Cliente[], estado: ClienteEstado) => list.filter((c) => c.status === estado).length;

/** Pago manual: deja a la clienta "Al día" y suma el pago al inicio de su historial. */
export function aplicarPago(c: Cliente, monto: number, metodo: string, fecha: string): Cliente {
  return { ...c, status: 'Al día', pays: [{ date: fecha, concept: `Pago manual · ${metodo}`, amount: fmt(monto) }, ...c.pays] };
}
