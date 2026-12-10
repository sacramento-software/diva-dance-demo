import { asset, DAYS } from '../../config';
import { PROFESORAS, RITMOS } from '../../data/ritmos';
import { cupoBadge, initials, rangeLabel } from '../../domain/schedule';
import { useApp } from '../../store/app';
import { Button, CupoTag, Modal } from '../../components/ui';
import { salaOf } from './util';
import { lookOf } from './ClasesAgenda';
import s from './Home.module.css';

export type AuthKind = 'login' | 'class' | 'plan' | 'room';
const AUTH: Record<AuthKind, [string, string]> = {
  login: ['Hola, Diva', 'Ingresa para ver tus clases, tu plan y tus reservas.'],
  class: ['Ingresa para anotarte', 'Necesitas una cuenta y un plan o cuponera con saldo para reservar tu lugar.'],
  plan: ['Crea tu cuenta', 'Regístrate para comprar tu plan y pagarlo con Mercado Pago o transferencia.'],
  room: ['Ingresa para reservar', 'Las reservas de salón requieren una cuenta. Te avisamos cuando la academia la confirme.'],
};

export function AuthPrompt({ kind, onClose, onGo }: { kind: AuthKind | null; onClose: () => void; onGo: () => void }) {
  const [title, text] = AUTH[kind ?? 'login'];
  return (
    <Modal open={!!kind} onClose={onClose} label={title} z={80}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 14 }}>
        <img src={asset('logo.png')} alt="Diva Dance" style={{ height: 64, marginBottom: 6 }} />
        <div className="display" style={{ fontSize: 40, lineHeight: 0.95 }}>{title}</div>
        <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--muted)', textWrap: 'pretty' }}>{text}</p>
        <Button block size="lg" onClick={onGo}>Iniciar sesión</Button>
        <Button block size="lg" variant="outline" onClick={onGo}>Crear cuenta</Button>
        <Button variant="ghost" onClick={onClose}>Seguir mirando</Button>
      </div>
    </Modal>
  );
}

export function ClassDetail({ id, onClose, onEnroll }: { id: string | null; onClose: () => void; onEnroll: () => void }) {
  const clases = useApp((x) => x.clases);
  const r = RITMOS.find((x) => x.id === id);
  if (!r) return null;
  const slots = clases.filter((c) => c.ritmoId === r.id);
  const profe = PROFESORAS.find((p) => p.id === r.profesoraId)!;
  const allFull = slots.length > 0 && slots.every((c) => c.cupo - c.taken <= 0);
  const look = lookOf(r.duo);
  return (
    <Modal open onClose={onClose} label={r.name} maxWidth={960} bare>
      <div className={s.detail}>
        <div className={s.detailImg}>
          <img src={asset(r.img)} alt={r.name} style={{ objectPosition: r.pos, filter: look.filter }} />
          <div className={s.tint} style={{ opacity: look.tint }} />
          <div className={s.detailShade} />
          <button className={s.close} onClick={onClose} aria-label="Cerrar">✕</button>
          <div style={{ position: 'absolute', left: 22, right: 22, bottom: 18 }}>
            <span className={s.levelRed}>{r.level}</span>
            <div className="display" style={{ fontSize: 'clamp(48px,5vw,64px)', lineHeight: 0.88 }}>{r.name}</div>
          </div>
        </div>
        <div className={s.detailBody}>
          <p style={{ fontSize: 16, lineHeight: 1.6, color: 'rgba(242,240,238,.88)', textWrap: 'pretty' }}>{r.long}</p>
          <div className={s.profeBox}>
            <span className={s.avatarLg}>{profe.img ? <img src={asset(profe.img)} alt="" /> : initials(profe.name)}</span>
            <div>
              <div style={{ fontSize: 12, letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted-2)', fontWeight: 600 }}>Profesora</div>
              <div style={{ fontSize: 16, fontWeight: 700 }}>{profe.name}</div>
            </div>
          </div>
          <div>
            <div className={s.miniTitle}>Horarios y cupos</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {slots.map((c) => (
                <div key={c.id} className={s.slotBox}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 15, fontWeight: 700 }}>{DAYS[c.d]} {rangeLabel(c)}</span>
                    <CupoTag b={cupoBadge(c)} />
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--muted-2)', margin: '4px 0 10px' }}>{salaOf(c).name} · {c.taken} de {c.cupo} ocupados</div>
                  <div className={s.bar}><div style={{ width: `${Math.round((c.taken / c.cupo) * 100)}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className={s.miniTitle}>Qué llevar</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>{r.bring.map((b) => <span key={b} className={s.chipBg}>{b}</span>)}</div>
          </div>
          <Button size="lg" onClick={onEnroll}>{allFull ? 'Sumarme a la lista de espera' : 'Anotarme'}</Button>
        </div>
      </div>
    </Modal>
  );
}
