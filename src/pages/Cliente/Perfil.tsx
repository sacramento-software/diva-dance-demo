import { useNavigate } from 'react-router-dom';
import { PageTitle } from '../../components/layout/PanelShell';
import { ME } from '../../data/cliente';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import s from './Cliente.module.css';

export function Perfil() {
  const nav = useNavigate();
  const logout = useApp((x) => x.logout);
  const toast = useToast((x) => x.show);
  const save = () => toast('Cambios guardados');
  return (
    <div className={s.stack18}>
      <PageTitle>Mi perfil</PageTitle>
      <div className={s.profile}>
        <div className={s.photo}>{ME.initials}</div>
        <div className={s.profileName}><b>{ME.name}</b><span>Alumna desde {ME.since}</span></div>
        <button className={s.outlineBtn} onClick={save}>Cambiar foto</button>
      </div>
      <div className={s.grid}>
        <div className={s.card20}>
          <div className={s.label}>Datos personales</div>
          <label>Nombre completo<input defaultValue={ME.name} /></label>
          <label>Email<input defaultValue={ME.email} /></label>
          <label>Celular<input defaultValue={ME.phone} /></label>
        </div>
        <div className={s.card20}>
          <div className={s.label}>Contacto de emergencia</div>
          <label>Nombre<input defaultValue={ME.emergencyName} /></label>
          <label>Teléfono<input defaultValue={ME.emergencyPhone} /></label>
          <div className={s.label} style={{ marginTop: 6 }}>Ficha médica · opcional</div>
          <textarea defaultValue={ME.medical} />
          <div className={s.apto}><span>Apto físico · <em>vigente hasta 03/2027</em></span><button className={s.smBtn} onClick={save}>Subir</button></div>
        </div>
        <div className={s.card20}>
          <div className={s.label}>Cambiar contraseña</div>
          <label>Contraseña actual<input type="password" placeholder="••••••••" /></label>
          <label>Nueva contraseña<input type="password" placeholder="Mínimo 8 caracteres" /></label>
          <div className={s.pwActions}>
            <button onClick={() => nav('/cliente/historial')}>Ver historial</button>
            <button onClick={() => { logout(); nav('/login'); }}>Cerrar sesión</button>
          </div>
        </div>
      </div>
      <button className={s.save} onClick={save}>Guardar cambios</button>
    </div>
  );
}
