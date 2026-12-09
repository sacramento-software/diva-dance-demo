import { useNavigate } from 'react-router-dom';
import { resetAll } from '../../store/reset';
import { useToast } from '../../store/toast';
import s from './ResetDemoButton.module.css';

export function ResetDemoButton({ className = '' }: { className?: string }) {
  const nav = useNavigate();
  const toast = useToast((x) => x.show);
  return (
    <button
      className={`${s.btn} ${className}`}
      onClick={() => {
        resetAll();
        nav('/');
        toast('Demo reseteada: datos y sesión vuelven al inicio');
      }}
    >
      ↺ Resetear demo
    </button>
  );
}
