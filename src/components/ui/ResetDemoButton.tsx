import { useNavigate } from 'react-router-dom';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import s from './ResetDemoButton.module.css';

export function ResetDemoButton({ className = '' }: { className?: string }) {
  const reset = useApp((x) => x.resetDemo);
  const nav = useNavigate();
  const toast = useToast((x) => x.show);
  return (
    <button
      className={`${s.btn} ${className}`}
      onClick={() => {
        reset();
        nav('/');
        toast('Demo reseteada: datos y sesión vuelven al inicio');
      }}
    >
      ↺ Resetear demo
    </button>
  );
}
