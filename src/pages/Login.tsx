import { useNavigate, Link } from 'react-router-dom';
import { asset } from '../config';
import { useApp } from '../store/app';
import { useToast } from '../store/toast';
import type { Role } from '../types';
import s from './Login.module.css';

const QUICK: { role: Role; ini: string; title: string; sub: string; primary?: boolean }[] = [
  { role: 'admin', ini: 'AD', title: 'Entrar como Administradora', sub: 'Dashboard, clases, clientes y salones' },
  { role: 'profesora', ini: 'SB', title: 'Entrar como Profesora', sub: 'Sofía Barbarich · tu semana y asistencia' },
  { role: 'cliente', ini: 'VP', title: 'Entrar como Cliente', sub: 'Valentina Pereira · clases, plan y salones', primary: true },
];

export function Login() {
  const login = useApp((x) => x.login);
  const nav = useNavigate();
  const toast = useToast((x) => x.show);
  const enter = (role: Role) => { login(role); nav(`/${role}`); };
  const soon = (m: string) => (e: { preventDefault: () => void }) => { e.preventDefault(); toast(m); };

  return (
    <div className={s.page}>
      <div className={s.hero}>
        <img className={s.heroImg} src={asset('hero-siluetas.jpg')} alt="Bailarinas en silueta" />
        <div className={s.shade} />
        <div className={s.heroText}>
          <img src={asset('logo.png')} alt="Diva Dance" className={s.logo} />
          <p className={`serif ${s.tag}`}>Brilla a tu ritmo.</p>
        </div>
      </div>
      <div className={s.side}>
        <div className={s.box}>
          <Link to="/" className={s.back}>← Volver a la web</Link>
          <div>
            <div className={s.demo}>Modo demo</div>
            <h1 className={`display ${s.h1}`}>Entra a tu<br />espacio Diva</h1>
          </div>
          <div className={s.quick}>
            {QUICK.map((q) => (
              <button key={q.role} className={`${s.q} ${q.primary ? s.qPrimary : ''}`} onClick={() => enter(q.role)}>
                <span className={s.qIni}>{q.ini}</span>
                <span className={s.qText}><b>{q.title}</b><span>{q.sub}</span></span>
                <span className={s.arrow}>→</span>
              </button>
            ))}
          </div>
          <div className={s.or}><span />o con tu cuenta<span /></div>
          <form className={s.form} onSubmit={(e) => { e.preventDefault(); enter('cliente'); }}>
            <label>Email<input type="email" placeholder="tu@email.com" /></label>
            <label>Contraseña<input type="password" placeholder="••••••••" /></label>
            <button type="submit" className={s.submit}>Ingresar</button>
            <div className={s.links}>
              <a href="#/login" onClick={soon('Demo: la recuperación de contraseña no está disponible')}>¿Olvidaste tu contraseña?</a>
              <a href="#/login" onClick={soon('Demo: el registro no está disponible')} style={{ fontWeight: 700 }}>Crear cuenta</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
