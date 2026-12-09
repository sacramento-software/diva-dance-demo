import type { ReactNode } from 'react';
import type { CupoBadge } from '../../domain/schedule';
import s from './Badge.module.css';

export type BadgeTone = 'neutral' | 'danger' | 'outline' | 'ok' | 'pend' | 'bad' | 'wait';
export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`${s.badge} ${s[tone]}`}>{children}</span>;
}

/** Badge de cupo: Completo / Últimos N / N lugares. */
export function CupoTag({ b, long }: { b: CupoBadge; long?: boolean }) {
  const tone: BadgeTone = b.kind === 'full' ? 'outline' : b.kind === 'last' ? 'danger' : 'neutral';
  return <Badge tone={tone}>{long ? b.text : b.short}</Badge>;
}
