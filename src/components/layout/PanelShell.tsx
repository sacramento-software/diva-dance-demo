import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { asset } from '../../config';
import { useApp } from '../../store/app';
import type { Role } from '../../types';
import { NavIcon, type IconName } from './NavIcon';
import s from './PanelShell.module.css';

export interface NavItem {
  to: string;
  label: string;
  /** label corto para el bottom nav (si no, `label`) */
  short?: string;
  end?: boolean;
  count?: number;
  /** otras rutas que también dejan activo este ítem (ej. detalle de clase) */
  also?: string[];
  /** ícono del bottom nav mobile */
  icon?: IconName;
}
interface Props {
  role: Role;
  panelLabel: string;
  sidebarTitle: string;
  nav: NavItem[];
  /** ítems del bottom nav mobile (5) */
  bottom: NavItem[];
  /** rutas extra que dejan activo cada ítem del bottom nav (ej. perfil → historial) */
  bottomAlso?: Record<string, string[]>;
  user: { initials: string; name: string; sub: string };
  unread?: number;
  bellTo?: string;
}

const ROLES: { role: Role; label: string }[] = [
  { role: 'admin', label: 'Admin' },
  { role: 'profesora', label: 'Profe' },
  { role: 'cliente', label: 'Cliente' },
];

/** Cambia de rol en la demo (login mock) y navega al panel correspondiente. */
function RoleSwitch({ role }: { role: Role }) {
  const login = useApp((x) => x.login);
  const nav = useNavigate();
  return (
    <div className={s.roles}>
      {ROLES.map((r) =>
        r.role === role ? (
          <span key={r.role} className={s.roleOn}>{r.label}</span>
        ) : (
          <button key={r.role} className={s.roleBtn} onClick={() => { login(r.role); nav(`/${r.role}`); }}>{r.label}</button>
        ),
      )}
    </div>
  );
}

function Skeleton() {
  return (
    <div className={s.skel}>
      <div className={s.pulse} style={{ width: 220, height: 48, borderRadius: 10 }} />
      <div className={s.skelGrid}>
        <div className={s.pulse} style={{ height: 180, borderRadius: 16 }} />
        <div className={s.pulse} style={{ height: 180, borderRadius: 16 }} />
      </div>
      <div className={s.pulse} style={{ height: 72, borderRadius: 14 }} />
      <div className={s.pulse} style={{ height: 72, borderRadius: 14 }} />
    </div>
  );
}

/** Layout común de los paneles: sidebar ≥900 px, bottom nav en mobile, skeleton de 420 ms al cambiar de pantalla. */
export function PanelShell({ role, panelLabel, sidebarTitle, nav, bottom, bottomAlso = {}, user, unread = 0, bellTo }: Props) {
  const { pathname } = useLocation();
  const logout = useApp((x) => x.logout);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 420);
    return () => clearTimeout(t);
  }, [pathname]);

  const salir = () => { logout(); navigate('/login'); };
  const bottomActive = (b: NavItem) =>
    (b.end ? pathname === b.to : pathname.startsWith(b.to)) || [...(bottomAlso[b.to] ?? []), ...(b.also ?? [])].some((p) => pathname.startsWith(p));

  return (
    <div className={s.root}>
      <aside className={s.aside}>
        <Link to="/" className={s.brand}><img src={asset('logo.png')} alt="Diva Dance" /></Link>
        <div className={s.asideTitle}>{sidebarTitle}</div>
        <nav className={s.nav}>
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => `${s.navItem} ${isActive || (n.also ?? []).some((p) => pathname.startsWith(p)) ? s.navOn : ''}`}>
              <span>{n.label}</span>
              {!!n.count && <span className={s.count}>{n.count}</span>}
            </NavLink>
          ))}
        </nav>
        <div className={s.me}>
          <span className={s.avatar}>{user.initials}</span>
          <div className={s.meText}>
            <div className={s.meName}>{user.name}</div>
            <div className={s.meSub}>{user.sub}</div>
          </div>
          <button className={s.salir} aria-label="Cerrar sesión" onClick={salir}>Salir</button>
        </div>
      </aside>

      <div className={s.col}>
        <header className={s.header}>
          <img className={s.logoMobile} src={asset('logo.png')} alt="Diva Dance" />
          <div className={s.panelLabel}>Panel <b>{panelLabel}</b></div>
          <div className={s.headerRight}>
            <span className={s.verComo}>Ver como</span>
            <RoleSwitch role={role} />
            {bellTo && (
              <button className={s.bell} aria-label="Notificaciones" onClick={() => navigate(bellTo)}>
                <span className={s.bellIcon} />
                {unread > 0 && <span className={s.bellCount}>{unread}</span>}
              </button>
            )}
          </div>
        </header>
        <main className={s.main}>{loading ? <Skeleton /> : <Outlet />}</main>
      </div>

      <nav className={s.bottom} aria-label="Navegación" style={{ gridTemplateColumns: `repeat(${bottom.length},1fr)` }}>
        {bottom.map((b) => {
          const on = bottomActive(b);
          return (
            <NavLink key={b.to} to={b.to} end={b.end} className={s.bItem} style={{ color: on ? 'var(--text)' : 'rgba(242,240,238,.65)' }}>
              <span className={s.pill} style={{ background: on ? 'var(--red)' : 'transparent' }} />
              {b.icon && <span className={s.bIcon} style={{ color: on ? 'var(--red)' : undefined }}><NavIcon name={b.icon} />{!!b.count && <span className={s.bCount}>{b.count}</span>}</span>}
              <span className={s.bLabel} style={{ fontWeight: on ? 700 : 500 }}>{b.short ?? b.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
}

/** Título de pantalla (Bebas) reutilizable por los paneles. */
export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className={s.title}>{children}</h1>;
}
