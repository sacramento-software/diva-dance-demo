import { useState } from 'react';
import { asset } from '../../config';
import { useMinWidth } from '../../hooks/useMediaQuery';
import { NAV, goTo, scrollToId } from './util';
import s from './Home.module.css';

export function Header({ onLogin }: { onLogin: () => void }) {
  const desktop = useMinWidth(768);
  const [menu, setMenu] = useState(false);
  return (
    <>
      <header className={s.header}>
        <div className={s.headerIn}>
          <a href="#/" onClick={goTo('inicio')} aria-label="Diva Dance — inicio" className={s.logoLink}>
            <img src={asset('logo.png')} alt="Diva Dance" style={{ height: 42 }} />
          </a>
          {desktop ? (
            <>
              <nav className={s.nav}>
                {NAV.map(([id, l]) => <a key={id} href="#/" onClick={goTo(id)}>{l}</a>)}
              </nav>
              <div className={s.headerActions}>
                <button className={s.hOutline} onClick={onLogin}>Ingresar</button>
                <a href="#/" onClick={goTo('agenda')} className={s.hPrimary}>Reserva tu clase</a>
              </div>
            </>
          ) : (
            <div className={s.headerMobile}>
              <button className={s.hOutline} onClick={onLogin}>Ingresar</button>
              <button className={s.burger} onClick={() => setMenu(true)} aria-label="Abrir menú"><i /><i /><i /></button>
            </div>
          )}
        </div>
      </header>
      {menu && !desktop && (
        <div className={s.menu}>
          <div className={s.menuTop}>
            <img src={asset('logo.png')} alt="Diva Dance" style={{ height: 40 }} />
            <button className={s.menuClose} onClick={() => setMenu(false)} aria-label="Cerrar menú">✕</button>
          </div>
          <nav className={s.menuNav}>
            {NAV.map(([id, l]) => (
              <a key={id} href="#/" onClick={(e) => { e.preventDefault(); setMenu(false); setTimeout(() => scrollToId(id), 0); }}>{l}</a>
            ))}
          </nav>
          <p className={`serif ${s.menuTag}`}>Brilla a tu ritmo.</p>
          <button className={s.menuCta} onClick={() => { setMenu(false); onLogin(); }}>Ingresar a mi cuenta</button>
        </div>
      )}
    </>
  );
}
