import { useApp } from './app';
import { CLIENTE_KEY, useCliente } from './cliente';

/** Vuelve toda la demo (estado compartido + estado por rol + sesión) al inicio. */
export function resetAll() {
  localStorage.removeItem(CLIENTE_KEY);
  useCliente.getState().reset();
  useApp.getState().resetDemo();
}
