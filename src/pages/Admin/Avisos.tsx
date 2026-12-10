import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button, Tabs } from '../../components/ui';
import { alcanceLabel, CANALES, type Audiencia, type AvisoForm } from '../../domain/avisos';
import { useAdmin } from '../../store/admin';
import { enviarAviso } from '../../store/adminActions';
import { useToast } from '../../store/toast';
import s from './Admin.module.css';

const AUDIENCIAS = [{ key: 'todas', label: 'Todas' }, { key: 'ritmo', label: 'Un ritmo' }, { key: 'persona', label: 'Una persona' }] as const;
const INICIAL = (persona: string): AvisoForm => ({
  aud: 'todas',
  ritmo: 'Flamenco',
  persona,
  canales: { inapp: true, email: false, wa: true },
  title: 'Se suspende Flamenco el lunes',
  text: 'Hola Divas: el lunes 21/12 no hay clase de Flamenco. La recuperamos el miércoles 23/12 a las 19:00 en el Salón 2. ¡Gracias!',
});

export function Avisos() {
  const ritmos = useAdmin((x) => x.ritmos);
  const clientes = useAdmin((x) => x.clientes);
  const enviados = useAdmin((x) => x.enviados);
  const show = useToast((x) => x.show);
  const [f, setF] = useState(() => INICIAL(clientes[0]?.name ?? ''));

  const enviar = () => {
    const error = enviarAviso(f);
    if (error) show(error);
  };

  return (
    <div className={s.stack18}>
      <PageTitle>Enviar avisos</PageTitle>
      <div className={s.cols} style={{ alignItems: 'start' }}>
        <section className={`${s.card} ${s.gap16}`}>
          <div>
            <div className={s.label}>Destinatarias</div>
            <Tabs tabs={AUDIENCIAS} value={f.aud} onChange={(aud: Audiencia) => setF({ ...f, aud })} on="bg" wide />
          </div>
          {f.aud === 'ritmo' && (
            <select className={s.select} value={f.ritmo} onChange={(e) => setF({ ...f, ritmo: e.target.value })} aria-label="Ritmo">
              {ritmos.map((r) => <option key={r.id}>{r.name}</option>)}
            </select>
          )}
          {f.aud === 'persona' && (
            <select className={s.select} value={f.persona} onChange={(e) => setF({ ...f, persona: e.target.value })} aria-label="Persona">
              {clientes.map((c) => <option key={c.name}>{c.name}</option>)}
            </select>
          )}
          <div>
            <div className={s.label}>Canales</div>
            <div className={s.filters}>
              {CANALES.map((c) => (
                <button key={c.key} className={`${s.pill} ${f.canales[c.key] ? s.pillOn : ''}`} aria-pressed={f.canales[c.key]} onClick={() => setF({ ...f, canales: { ...f.canales, [c.key]: !f.canales[c.key] } })}>{c.label}</button>
              ))}
            </div>
          </div>
          <label className={s.field}>Título<input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
          <label className={s.field}>Mensaje<textarea value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} /></label>
          <div className={s.sendRow}>
            <span className={s.updated}>Llega a {alcanceLabel(f)}</span>
            <Button size="lg" onClick={enviar}>Enviar aviso</Button>
          </div>
        </section>

        <section className={s.card}>
          <div className={s.label}>Enviados</div>
          {enviados.map((e) => (
            <div key={e.id} className={s.sent}>
              <div><b>{e.title}</b><span>{e.time}</span></div>
              <div>{e.to} · {e.ch}</div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
