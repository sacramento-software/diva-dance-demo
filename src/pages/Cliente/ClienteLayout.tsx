import { PanelShell, type NavItem } from '../../components/layout/PanelShell';
import { ME } from '../../data/cliente';
import { useCliente } from '../../store/cliente';

export function ClienteLayout() {
  const notifs = useCliente((x) => x.notifs);
  const planName = useCliente((x) => x.planName);
  const unread = notifs.filter((n) => !n.read).length;
  const nav: NavItem[] = [
    { to: '/cliente', label: 'Inicio', end: true, icon: 'home' },
    { to: '/cliente/clases', label: 'Clases', icon: 'calendar' },
    { to: '/cliente/comprar', label: 'Comprar', icon: 'bag' },
    { to: '/cliente/salones', label: 'Mis reservas de salón', short: 'Salones', icon: 'building' },
    { to: '/cliente/historial', label: 'Historial' },
    { to: '/cliente/notificaciones', label: 'Notificaciones', count: unread },
    { to: '/cliente/perfil', label: 'Mi perfil', short: 'Perfil', icon: 'user' },
  ];
  const pick = (...to: string[]) => to.map((t) => nav.find((n) => n.to === t)!);
  return (
    <PanelShell
      role="cliente"
      panelLabel="Cliente"
      sidebarTitle="Mi cuenta"
      nav={nav}
      bottom={pick('/cliente', '/cliente/clases', '/cliente/comprar', '/cliente/salones', '/cliente/perfil')}
      bottomAlso={{ '/cliente/perfil': ['/cliente/historial', '/cliente/notificaciones'] }}
      user={{ initials: ME.initials, name: ME.name, sub: planName.replace('Plan mensual · ', '') }}
      unread={unread}
      bellTo="/cliente/notificaciones"
    />
  );
}
