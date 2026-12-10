import { useState } from 'react';
import { asset, DATES, DAYS, DAYS_SHORT } from '../../config';
import { PROFESORAS, RITMOS } from '../../data/ritmos';
import { cupoBadge, durLabel, initials, rangeLabel } from '../../domain/schedule';
import { useApp } from '../../store/app';
import { useMinWidth } from '../../hooks/useMediaQuery';
import { CupoTag } from '../../components/ui';
import { goTo, profeOf, ritmoOf, salaOf } from './util';
import s from './Home.module.css';

export const lookOf = (duo: boolean) => ({ filter: duo ? 'grayscale(1) contrast(1.25) brightness(1.05)' : 'none', tint: duo ? 0.9 : 0 });

export function ClasesSection({ onOpen }: { onOpen: (ritmoId: string) => void }) {
  const clases = useApp((x) => x.clases);
  return (
    <section id="clases" className={`${s.section} ${s.narrow}`}>
      <div className={s.secHead}>
        <div>
          <div className="eyebrow">Nuestras clases</div>
          <h2 className={`display ${s.h2}`}>Seis ritmos,<br />una actitud.</h2>
        </div>
        <p className={s.secLead}>Toca cada ritmo para ver qué traer, quién lo dicta y cuántos lugares quedan esta semana.</p>
      </div>
      <div className={s.cards}>
        {RITMOS.map((r) => {
          const slots = clases.filter((c) => c.ritmoId === r.id);
          const look = lookOf(r.duo);
          const profe = PROFESORAS.find((p) => p.id === r.profesoraId)!;
          return (
            <article key={r.id} className={s.card} onClick={() => onOpen(r.id)}>
              <div className={s.cardImg}>
                <img src={asset(r.img)} alt={r.name} style={{ objectPosition: r.pos, filter: look.filter }} />
                <div className={s.tint} style={{ opacity: look.tint }} />
                <div className={s.cardShade} />
                <span className={s.level}>{r.level}</span>
                <h3 className={`display ${s.cardTitle}`}>{r.name}</h3>
              </div>
              <div className={s.cardBody}>
                <p className={s.cardShort}>{r.short}</p>
                <div className={s.profe}>
                  <span className={s.avatar}>{profe.img ? <img src={asset(profe.img)} alt="" /> : initials(profe.name)}</span>
                  <span><span className={s.dim}>Profe</span> {profe.name}</span>
                </div>
                <div className={s.slots}>
                  {slots.map((c) => (
                    <div key={c.id} className={s.slotRow}>
                      <span style={{ fontWeight: 600 }}>{DAYS_SHORT[c.d]} {rangeLabel(c)}</span>
                      <CupoTag b={cupoBadge(c)} />
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function AgendaSection({ onOpen }: { onOpen: (ritmoId: string) => void }) {
  const clases = useApp((x) => x.clases);
  const desktop = useMinWidth(768);
  const [day, setDay] = useState(0);
  const byDay = DAYS.map((_, i) => clases.filter((c) => c.d === i).sort((a, b) => a.start.localeCompare(b.start)));
  const Empty = ({ compact }: { compact?: boolean }) =>
    compact ? (
      <div className={s.restCompact}>
        <span className="display" style={{ fontSize: 24 }}>Descanso</span>
        <a href="#/" onClick={goTo('salones')} style={{ fontSize: 13, textDecoration: 'underline', color: 'var(--muted)' }}>Salones libres →</a>
      </div>
    ) : (
      <div className={s.rest}>
        <div className="display" style={{ fontSize: 30 }}>Día de descanso</div>
        <p style={{ margin: '6px 0 16px', fontSize: 14, lineHeight: 1.5, color: 'var(--muted)' }}>No hay clases grupales los {DAYS[day].toLowerCase()}. Los salones están disponibles para alquilar.</p>
        <a href="#/" onClick={goTo('salones')} className={s.restBtn}>Ver salones</a>
      </div>
    );

  return (
    <section id="agenda" className={`${s.section} ${s.alt}`}>
      <div className={s.inner}>
        <div className={s.secHead}>
          <div>
            <div className="eyebrow">Agenda semanal</div>
            <h2 className={`display ${s.h2}`}>Tu semana<br />en movimiento</h2>
          </div>
          <div className={s.weekTag}><span className={s.redDot} />Semana del 14 al 19 de diciembre</div>
        </div>
        {desktop ? (
          <div className={s.week}>
            {DAYS.map((label, i) => (
              <div key={label} className={s.dayCol}>
                <div className={s.dayHead} style={{ borderColor: byDay[i].length ? 'var(--red)' : 'rgba(242,240,238,.15)' }}>
                  <span style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em' }}>{label}</span>
                  <span className="display" style={{ fontSize: 28, lineHeight: 1 }}>{DATES[i]}</span>
                </div>
                {byDay[i].map((c) => (
                  <button key={c.id} className={s.agendaCard} onClick={() => onOpen(c.ritmoId)}>
                    <span className="display" style={{ fontSize: 26, lineHeight: 1 }}>{rangeLabel(c)}</span>
                    <span style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.25 }}>{ritmoOf(c).name}</span>
                    <span style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.35 }}>{profeOf(c).name}<br />{salaOf(c).name}</span>
                    <span style={{ marginTop: 'auto', alignSelf: 'flex-start' }}><CupoTag b={cupoBadge(c)} /></span>
                  </button>
                ))}
                {!byDay[i].length && <Empty compact />}
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className={s.dayTabs}>
              {DAYS_SHORT.map((l, i) => (
                <button key={l} onClick={() => setDay(i)} className={`${s.dayTab} ${i === day ? s.dayTabOn : ''}`}>
                  <span style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em' }}>{l}</span>
                  <span className="display" style={{ fontSize: 24, lineHeight: 1 }}>{DATES[i]}</span>
                </button>
              ))}
            </div>
            <div className={`serif`} style={{ fontSize: 22, marginBottom: 12 }}>{DAYS[day]} {DATES[day]} de diciembre</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {byDay[day].map((c) => (
                <button key={c.id} className={s.agendaRow} onClick={() => onOpen(c.ritmoId)}>
                  <div className={s.agendaTime}>
                    <div className="display" style={{ fontSize: 30, lineHeight: 1 }}>{c.start}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted-2)', marginTop: 2 }}>{durLabel(c)}</div>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.25 }}>{ritmoOf(c).name}</div>
                    <div style={{ fontSize: 13, color: 'var(--muted)', margin: '3px 0 8px' }}>{profeOf(c).name} · {salaOf(c).name}</div>
                    <CupoTag b={cupoBadge(c)} long />
                  </div>
                </button>
              ))}
              {!byDay[day].length && <Empty />}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
