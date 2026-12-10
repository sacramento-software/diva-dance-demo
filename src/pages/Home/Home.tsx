import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { asset } from '../../config';
import { WhatsAppIcon } from '../../components/icons/WhatsAppIcon';
import { useToast } from '../../store/toast';
import { Button } from '../../components/ui';
import { Header } from './Header';
import { ClasesSection, AgendaSection } from './ClasesAgenda';
import { PlanesSection, PromosSection } from './PlanesPromos';
import { SalonesSection } from './Salones';
import { NosotrasSection, ContactoSection, Footer } from './About';
import { ClassDetail, AuthPrompt, type AuthKind } from './Dialogs';
import { goTo } from './util';
import s from './Home.module.css';

export function Home() {
  const toast = useToast((x) => x.show);
  const nav = useNavigate();
  const [detail, setDetail] = useState<string | null>(null);
  const [auth, setAuth] = useState<AuthKind | null>(null);
  const whatsapp = () => toast('Abriría WhatsApp: 099 123 456');

  return (
    <div className={s.page}>
      <Header onLogin={() => setAuth('login')} />

      <section id="inicio" className={s.hero}>
        <img className={s.heroImg} src={asset('hero-siluetas.jpg')} alt="Tres bailarinas en silueta sobre fondo rojo" />
        <div className={s.heroShade} />
        <div className={s.heroTint} />
        <div className={s.heroBody}>
          <div className="eyebrow">Academia de danza · Montevideo</div>
          <h1 className={`display ${s.heroTitle}`}>Baila.<br />Brilla.</h1>
          <p className={`serif ${s.heroTag}`}>Sé tu propia Diva.</p>
          <p className={s.heroText}>Ballet, flamenco, urbano, heels y reggaetón femme para mujeres que quieren moverse con actitud. Ven como eres, sal brillando.</p>
          <div className={s.heroCtas}>
            <Button size="lg" onClick={goTo('clases')} className={s.heroBtn}>Ver clases <span>→</span></Button>
            <Button size="lg" variant="outline" onClick={goTo('salones')} className={`${s.heroBtn} ${s.glass}`}>Alquilar un salón</Button>
          </div>
        </div>
      </section>

      <div className={s.strip}>
        <div className={`display ${s.stripIn}`}>
          {['Ballet', 'Flamenco', 'Danza urbana', 'Modelaje', 'Reggaetón Femme', 'On Heels'].map((r, i) => (
            <span key={r} className={s.stripItem}>{i > 0 && <i className={s.diamond} />}{r}</span>
          ))}
        </div>
      </div>

      <ClasesSection onOpen={setDetail} />
      <AgendaSection onOpen={setDetail} />
      <PlanesSection onPick={() => setAuth('plan')} />
      <PromosSection />
      <SalonesSection onReserve={() => setAuth('room')} />
      <NosotrasSection />
      <ContactoSection onWhatsApp={whatsapp} onInstagram={() => toast('Abriría Instagram @divadance.uy')} />
      <Footer />

      <button className={s.fab} onClick={whatsapp} aria-label="Escríbenos por WhatsApp">
        <WhatsAppIcon size={26} />WhatsApp
      </button>

      <ClassDetail id={detail} onClose={() => setDetail(null)} onEnroll={() => { setDetail(null); setAuth('class'); }} />
      <AuthPrompt kind={auth} onClose={() => setAuth(null)} onGo={() => nav('/login')} />
    </div>
  );
}
