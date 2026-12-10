import { ADMIN_KEY, useAdmin } from './admin';
import { useApp } from './app';
import { CLIENTE_KEY, useCliente } from './cliente';
import { PROFESORA_KEY, useProfesora } from './profesora';

/** Vuelve toda la demo (estado compartido + estado por rol + sesión) al inicio. */
export function resetAll() {
  localStorage.removeItem(CLIENTE_KEY);
  localStorage.removeItem(PROFESORA_KEY);
  localStorage.removeItem(ADMIN_KEY);
  useAdmin.getState().reset();
  useCliente.getState().reset();
  useProfesora.getState().reset();
  useApp.getState().resetDemo();
}
