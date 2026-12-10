import { PanelShell, type NavItem } from '../../components/layout/PanelShell';
import { useApp } from '../../store/app';
import { MAS_ITEMS } from './Mas';

export function AdminLayout() {
  const pendientes = useApp((x) => x.alquileres).filter((a) => a.status === 'pendiente').length;
  const salones: NavItem = { to: '/admin/salones', label: 'Salones', count: pendientes };
  const nav: NavItem[] = [
    { to: '/admin', label: 'Dashboard', short: 'Inicio', end: true },
    { to: '/admin/clases', label: 'Clases y ritmos', short: 'Clases' },
    { to: '/admin/profesoras', label: 'Profesoras' },
    { to: '/admin/clientes', label: 'Clientes' },
    { to: '/admin/planes', label: 'Planes y precios' },
    salones,
    { to: '/admin/promociones', label: 'Promociones' },
    { to: '/admin/avisos', label: 'Notificaciones' },
    { to: '/admin/config', label: 'Configuración' },
  ];
  // En mobile entran 5: las demás pantallas viven detrás de "Más".
  const bottom: NavItem[] = [
    nav[0],
    nav[1],
    nav[3],
    salones,
    { to: '/admin/mas', label: 'Más', also: MAS_ITEMS.map((m) => m.to) },
  ];
  return (
    <PanelShell
      role="admin"
      panelLabel="Administradora"
      sidebarTitle="Administración"
      nav={nav}
      bottom={bottom}
      user={{ initials: 'DD', name: 'Dirección', sub: 'Diva Dance' }}
      bellTo="/admin/avisos"
    />
  );
}
