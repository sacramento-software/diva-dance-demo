import { PanelShell, type NavItem } from '../../components/layout/PanelShell';
import { PROFA } from '../../data/profesora';
import { useProfesora } from '../../store/profesora';

export function ProfesoraLayout() {
  const notifs = useProfesora((x) => x.notifs);
  const unread = notifs.filter((n) => !n.read).length;
  const nav: NavItem[] = [
    { to: '/profesora', label: 'Mi semana / Mi mes', short: 'Semana', end: true, also: ['/profesora/clase'] },
    { to: '/profesora/alumnas', label: 'Mis alumnas', short: 'Alumnas' },
    { to: '/profesora/notificaciones', label: 'Notificaciones', short: 'Avisos', count: unread },
    { to: '/profesora/perfil', label: 'Mi perfil', short: 'Perfil' },
  ];
  return (
    <PanelShell
      role="profesora"
      panelLabel="Profesora"
      sidebarTitle="Profesora"
      nav={nav}
      bottom={nav}
      user={{ initials: PROFA.initials, name: PROFA.name, sub: PROFA.ritmo }}
      unread={unread}
      bellTo="/profesora/notificaciones"
    />
  );
}
