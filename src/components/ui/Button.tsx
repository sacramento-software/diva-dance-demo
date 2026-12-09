import type { ButtonHTMLAttributes } from 'react';
import s from './Button.module.css';

type Variant = 'primary' | 'outline' | 'light' | 'ghost';
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  block?: boolean;
  size?: 'md' | 'lg';
}
export function Button({ variant = 'primary', block, size = 'md', className = '', ...rest }: Props) {
  return <button {...rest} className={`${s.btn} ${s[variant]} ${s[size]} ${block ? s.block : ''} ${className}`} />;
}
