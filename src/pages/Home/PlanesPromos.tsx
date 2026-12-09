import { useState } from 'react';
import { PLANES } from '../../data/planes';
import { fmt } from '../../domain/pricing';
import { useApp } from '../../store/app';
import { Button, Tabs } from '../../components/ui';
import type { PlanKind } from '../../types';
import s from './Home.module.css';

export function PlanesSection({ onPick }: { onPick: () => void }) {
  const prices = useApp((x) => x.prices);
  const [mode, setMode] = useState<Exclude<PlanKind, 'suelta'>>('mensual');
  const plans = PLANES.filter((p) => p.kind === mode);
  return (
    <section id="planes" className={`${s.section} ${s.narrow}`}>
      <div className={s.secHead}>
        <div>
          <div className="eyebrow">Planes y precios</div>
          <h2 className={`display ${s.h2}`}>Elige cómo<br />quieres bailar</h2>
        </div>
        <Tabs on="surface" value={mode} onChange={setMode} tabs={[{ key: 'mensual', label: 'Plan mensual' }, { key: 'cuponera', label: 'Cuponera' }]} />
      </div>
      <div className={s.plans}>
        {plans.map((p) => (
          <div key={p.id} className={`${s.plan} ${p.featured ? s.planFeat : ''}`}>
            {p.featured && <span className={s.planBadge}>Más elegido</span>}
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase' }}>{p.title}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
              <span className="display" style={{ fontSize: 72, lineHeight: 0.9 }}>{fmt(prices[p.priceKey])}</span>
              <span style={{ fontSize: 15, opacity: 0.85 }}>{p.per}</span>
            </div>
            <ul className={s.feats}>{p.feats.map((f) => <li key={f}><i className={s.diamond} />{f}</li>)}</ul>
            <Button variant={p.featured ? 'light' : 'primary'} onClick={onPick} style={{ marginTop: 'auto' }}>Elegir plan</Button>
          </div>
        ))}
      </div>
      <div className={s.single}>
        <div style={{ flex: '1 1 260px' }}>
          <div className="serif" style={{ fontSize: 26, lineHeight: 1.2 }}>¿Quieres probar primero?</div>
          <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 4 }}>Clase suelta en cualquier ritmo, sujeta a cupo.</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <span className="display" style={{ fontSize: 52, lineHeight: 1 }}>{fmt(prices.s1)}</span>
          <Button onClick={onPick}>Reservar clase suelta</Button>
        </div>
      </div>
      <p style={{ fontSize: 13, color: 'var(--muted-2)', margin: '16px 0 0' }}>Precios en pesos uruguayos. Pagas con Mercado Pago o transferencia.</p>
    </section>
  );
}

export function PromosSection() {
  const promos = useApp((x) => x.promos).filter((p) => p.visible);
  return (
    <section className={s.promos}>
      <div className={`${s.inner} ${s.promosHead}`}>
        <h2 className={`display ${s.h2}`}>Promos<br />de diciembre</h2>
        <p className="serif" style={{ fontSize: 'clamp(20px,2vw,26px)', maxWidth: 340 }}>Cierra el año bailando con tus amigas.</p>
      </div>
      <div className={s.promoRow}>
        {promos.map((p) => (
          <div key={p.id} className={s.promo}>
            <span className={s.promoUntil}>{p.until}</span>
            <div className="display" style={{ fontSize: 88, lineHeight: 0.85, color: 'var(--red)' }}>{p.big}</div>
            <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.3 }}>{p.title}</div>
            <div style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--muted)', marginTop: 'auto' }}>{p.text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
