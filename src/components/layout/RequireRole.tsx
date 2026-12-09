import { Navigate, Outlet } from 'react-router-dom';
import { useApp } from '../../store/app';
import type { Role } from '../../types';

/** Ruta protegida por rol mock: sin sesión → /login; con otro rol → su propio panel. */
export function RequireRole({ role }: { role: Role }) {
  const current = useApp((x) => x.role);
  if (!current) return <Navigate to="/login" replace />;
  if (current !== role) return <Navigate to={`/${current}`} replace />;
  return <Outlet />;
}
