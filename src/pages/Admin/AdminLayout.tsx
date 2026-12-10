import { PanelShell, type NavItem } from '../../components/layout/PanelShell';
import { useApp } from '../../store/app';

export function AdminLayout() {
  const pendientes = useApp((x) => x.alquileres).filter((a) => a.status === 'pendiente').length;
  const nav: NavItem[] = [
    { to: '/admin', label: 'Dashboard', short: 'Inicio', end: true },
    { to: '/admin/planes', label: 'Planes y precios', short: 'Planes' },
    { to: '/admin/salones', label: 'Salones', count: pendientes },
    { to: '/admin/promociones', label: 'Promociones', short: 'Promos' },
  ];
  return (
    <PanelShell
      role="admin"
      panelLabel="Administradora"
      sidebarTitle="Administración"
      nav={nav}
      bottom={nav}
      user={{ initials: 'DD', name: 'Dirección', sub: 'Diva Dance' }}
    />
  );
}
