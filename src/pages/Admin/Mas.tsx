import { Link } from 'react-router-dom';
import { PageTitle } from '../../components/layout/PanelShell';
import s from './Admin.module.css';

/** Menú del ítem "Más" del bottom nav mobile: las pantallas que no entran en los 5 lugares. */
export const MAS_ITEMS = [
  { to: '/admin/profesoras', label: 'Profesoras' },
  { to: '/admin/planes', label: 'Planes y precios' },
  { to: '/admin/promociones', label: 'Promociones' },
  { to: '/admin/avisos', label: 'Notificaciones' },
  { to: '/admin/config', label: 'Configuración' },
];

export function Mas() {
  return (
    <div className={s.stack18}>
      <PageTitle>Más</PageTitle>
      <div className={s.listBox}>
        {MAS_ITEMS.map((m) => <Link key={m.to} to={m.to} className={s.masRow}>{m.label}</Link>)}
      </div>
    </div>
  );
}
