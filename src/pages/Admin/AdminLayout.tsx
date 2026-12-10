import { PanelShell, type NavItem } from '../../components/layout/PanelShell';
import { useApp } from '../../store/app';
import { MAS_ITEMS } from './Mas';

export function AdminLayout() {
  const pendientes = useApp((x) => x.alquileres).filter((a) => a.status === 'pendiente').length;
  const salones: NavItem = { to: '/admin/salones', label: 'Salones', count: pendientes, icon: 'building' };
  const nav: NavItem[] = [
    { to: '/admin', label: 'Dashboard', short: 'Inicio', end: true, icon: 'home' },
    { to: '/admin/clases', label: 'Clases y ritmos', short: 'Clases', icon: 'calendar' },
    { to: '/admin/profesoras', label: 'Profesoras' },
    { to: '/admin/clientes', label: 'Clientes', icon: 'users' },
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
    { to: '/admin/mas', label: 'Más', icon: 'more', also: MAS_ITEMS.map((m) => m.to) },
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
