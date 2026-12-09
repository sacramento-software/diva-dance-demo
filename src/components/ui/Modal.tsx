import { useEffect, type ReactNode } from 'react';
import { useMinWidth } from '../../hooks/useMediaQuery';
import s from './Modal.module.css';

interface Props {
  open: boolean;
  onClose: () => void;
  label: string;
  maxWidth?: number;
  z?: number;
  children: ReactNode;
  /** true: sin padding ni layout interno (el hijo maqueta todo) */
  bare?: boolean;
}
/** Sheet: bottom-sheet en mobile, modal centrado en desktop. */
export function Modal({ open, onClose, label, maxWidth = 440, z = 70, bare, children }: Props) {
  const desktop = useMinWidth(768);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className={s.overlay} style={{ zIndex: z, alignItems: desktop ? 'center' : 'flex-end', padding: desktop ? 32 : 0 }} onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onClick={(e) => e.stopPropagation()}
        className={`${s.sheet} ${bare ? '' : s.padded}`}
        style={{ maxWidth: desktop ? maxWidth : '100%', maxHeight: desktop ? 'calc(100vh - 64px)' : '92vh', borderRadius: desktop ? 20 : '20px 20px 0 0' }}
      >
        {children}
      </div>
    </div>
  );
}
