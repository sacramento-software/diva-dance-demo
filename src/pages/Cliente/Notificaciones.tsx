import { PageTitle } from '../../components/layout/PanelShell';
import { useCliente } from '../../store/cliente';
import s from './Cliente.module.css';

export function Notificaciones() {
  const { notifs, markAllRead } = useCliente();
  return (
    <div className={s.stack18}>
      <div className={s.notifHead}>
        <PageTitle>Notificaciones</PageTitle>
        <button className={s.outlineBtn} onClick={markAllRead}>Marcar todo como leído</button>
      </div>
      <div className={s.notifs}>
        {notifs.map((n) => (
          <div key={n.id} className={`${s.notif} ${n.read ? '' : s.notifNew}`}>
            <span className={s.dot2} />
            <div className={s.notifBody}><b>{n.title}</b><span>{n.text}</span></div>
            <span className={s.time}>{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
