import { useToast } from '../../store/toast';
import s from './Toast.module.css';

/** Se monta una sola vez en el layout raíz. */
export function Toast() {
  const m = useToast((x) => x.message);
  if (!m) return null;
  return (
    <div role="status" className={s.toast}>
      <span className={s.dot} />
      {m}
    </div>
  );
}
