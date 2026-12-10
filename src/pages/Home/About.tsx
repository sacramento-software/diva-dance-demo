import { asset } from '../../config';
import { PROFESORAS, RITMOS } from '../../data/ritmos';
import { initials } from '../../domain/schedule';
import { Button, ResetDemoButton } from '../../components/ui';
import { WhatsAppIcon } from '../../components/icons/WhatsAppIcon';
import { goTo } from './util';
import s from './Home.module.css';

export function NosotrasSection() {
  return (
    <section id="nosotras" className={`${s.section} ${s.alt}`}>
      <div className={`${s.inner} ${s.about}`}>
        <div>
          <div className="eyebrow" style={{ marginBottom: 20 }}>Sobre nosotras</div>
          <p className="serif" style={{ fontWeight: 500, fontSize: 'clamp(30px,3.6vw,46px)', lineHeight: 1.15, margin: '0 0 24px', textWrap: 'balance' }}>“Un lugar para moverte, expresarte y sentirte poderosa.”</p>
          <p className={s.body}>Diva Dance es una academia hecha por y para mujeres. Creemos que el baile es mucho más que técnica: es confianza, comunidad y la libertad de ocupar tu espacio.</p>
          <p className={s.body} style={{ marginTop: 14 }}>Grupos reducidos, profes que acompañan y salones pensados para que te sientas en un escenario desde el primer día.</p>
        </div>
        <div className={s.gallery}>
          <img src={asset('hero-siluetas.jpg')} alt="Bailarinas en silueta" style={{ objectPosition: '12% 50%', gridRow: 'span 2' }} />
          <img src={asset('vestidos-rojos.jpg')} alt="Bailarinas con vestidos rojos" />
          <img src={asset('grupo-rojo.jpg')} alt="Grupo de bailarinas sobre fondo rojo" style={{ objectPosition: '50% 45%' }} />
        </div>
      </div>
      <div className={s.inner} style={{ marginTop: 'clamp(48px,6vw,80px)' }}>
        <div className="display" style={{ fontSize: 'clamp(36px,4vw,52px)', lineHeight: 1, marginBottom: 20 }}>Nuestras profes</div>
        <div className={s.teachers}>
          {PROFESORAS.map((p) => (
            <div key={p.id} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className={s.teacherPh}>{p.img ? <img src={asset(p.img)} alt={p.name} /> : initials(p.name)}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{p.name}</div>
                <div style={{ fontSize: 13, color: 'var(--muted-2)' }}>{RITMOS.find((r) => r.id === p.ritmoId)!.name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const label: React.CSSProperties = { fontSize: 12, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted-2)' };

export function ContactoSection({ onWhatsApp, onInstagram }: { onWhatsApp: () => void; onInstagram: () => void }) {
  return (
    <section id="contacto" className={`${s.section} ${s.narrow}`}>
      <div className="eyebrow">Ubicación y contacto</div>
      <h2 className={`display ${s.h2}`} style={{ marginBottom: 'clamp(24px,3vw,40px)' }}>Ven a<br />conocernos</h2>
      <div className={s.contact}>
        <div className={s.map}>mapa · Google Maps embebido<span className={s.pin} /></div>
        <div className={s.contactCard}>
          <div><div style={label}>Dirección</div><div style={{ fontSize: 18, fontWeight: 600, marginTop: 4 }}>Av. Brasil 2741, Pocitos · Montevideo</div></div>
          <div><div style={label}>Horario de recepción</div><div style={{ fontSize: 16, lineHeight: 1.5, marginTop: 4 }}>Lunes a viernes 10:00 – 22:00<br />Sábados 10:00 – 21:30</div></div>
          <div><div style={label}>Escríbenos</div><div style={{ fontSize: 16, lineHeight: 1.5, marginTop: 4 }}>hola@divadance.com.uy · 099 123 456</div></div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
            <Button block onClick={onWhatsApp} style={{ flex: '1 1 160px' }}><span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}><WhatsAppIcon size={18} />WhatsApp</span></Button>
            <Button block variant="outline" onClick={onInstagram} style={{ flex: '1 1 160px' }}>@divadance.uy</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const col = (title: string, links: [string, string][]) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <div style={{ ...label, marginBottom: 6 }}>{title}</div>
      {links.map(([id, l]) => <a key={l} href="#/" onClick={goTo(id)} style={{ padding: '8px 0', fontSize: 15 }}>{l}</a>)}
    </div>
  );
  return (
    <footer className={s.footer}>
      <div className={`${s.inner} ${s.footGrid}`}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <img src={asset('logo.png')} alt="Diva Dance" style={{ width: 150 }} />
          <p className="serif" style={{ fontSize: 20 }}>Brilla a tu ritmo.</p>
        </div>
        {col('Academia', [['clases', 'Clases'], ['agenda', 'Agenda'], ['planes', 'Planes y precios']])}
        {col('Espacios', [['salones', 'Alquiler de salones'], ['salones', 'Plan Emprendedor'], ['nosotras', 'Sobre nosotras']])}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ ...label, marginBottom: 6 }}>Contacto</div>
          {['Av. Brasil 2741, Montevideo', '099 123 456', '@divadance.uy'].map((t) => <span key={t} style={{ padding: '8px 0', fontSize: 15 }}>{t}</span>)}
        </div>
      </div>
      <div className={`${s.inner} ${s.footBottom}`}>
        <span>© 2026 Diva Dance · Uruguay</span>
        <ResetDemoButton />
        <span>Política de cancelación · Términos</span>
      </div>
    </footer>
  );
}
