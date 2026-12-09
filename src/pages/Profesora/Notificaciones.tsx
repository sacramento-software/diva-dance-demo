import { PageTitle } from '../../components/layout/PanelShell';
import { useProfesora } from '../../store/profesora';
import s from './Profesora.module.css';

export function Notificaciones() {
  const { notifs, markAllRead } = useProfesora();
  return (
    <div className={s.stack16}>
      <div className={s.notifHead}>
        <PageTitle>Notificaciones</PageTitle>
        <button className={s.outlineBtn} onClick={markAllRead}>Marcar todo como leído</button>
      </div>
      {notifs.map((n) => (
        <div key={n.id} className={`${s.notif} ${n.read ? '' : s.notifNew}`}>
          <span className={s.dot} />
          <div className={s.notifBody}><b>{n.title}</b><span>{n.text}</span></div>
          <span className={s.time}>{n.time}</span>
        </div>
      ))}
    </div>
  );
}
