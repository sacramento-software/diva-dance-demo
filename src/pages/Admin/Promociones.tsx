import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button, Modal } from '../../components/ui';
import { crearPromo } from '../../domain/promos';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import s from './Admin.module.css';

const VACIO = { title: '', big: '', desde: '15/12/2026', hasta: '31/01/2027' };

export function Promociones() {
  const promos = useApp((x) => x.promos);
  const patch = useApp((x) => x.patch);
  const show = useToast((x) => x.show);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState(VACIO);

  const toggle = (id: string) => {
    const p = promos.find((x) => x.id === id);
    if (!p) return;
    patch({ promos: promos.map((x) => (x.id === id ? { ...x, visible: !x.visible } : x)) });
    show(p.visible ? 'Promo oculta de la home' : 'Promo visible en la home');
  };

  const publicar = () => {
    const r = crearPromo(f, `p${Date.now()}`);
    if (!r.ok) return show(r.error);
    patch({ promos: [r.promo, ...promos] });
    setOpen(false);
    setF(VACIO);
    show('Promo publicada en la home');
  };

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <PageTitle>Promociones</PageTitle>
        <Button size="lg" onClick={() => setOpen(true)}>+ Nueva promo</Button>
      </div>

      <div className={s.promoGrid}>
        {promos.map((p) => (
          <div key={p.id} className={s.promo} style={{ borderColor: p.visible ? 'rgba(224,32,30,.5)' : 'var(--line)' }}>
            <div className={s.promoTop}>
              <div className={s.promoBig} style={{ color: p.visible ? 'var(--red)' : 'rgba(242,240,238,.4)' }}>{p.big}</div>
              <button
                role="switch"
                aria-checked={p.visible}
                aria-label={`Visible en la home: ${p.title}`}
                className={s.switch}
                style={{ background: p.visible ? 'var(--red)' : 'rgba(242,240,238,.2)', justifyContent: p.visible ? 'flex-end' : 'flex-start' }}
                onClick={() => toggle(p.id)}
              ><i /></button>
            </div>
            <b className={s.promoTitle}>{p.title}</b>
            <span className={s.promoText}>{p.text}</span>
            <div className={s.promoFoot}>
              <span>Vigencia: {p.range}</span>
              <b style={{ color: p.visible ? 'var(--text)' : 'rgba(242,240,238,.55)' }}>{p.visible ? 'Visible en la home' : 'Oculta'}</b>
            </div>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} label="Nueva promo">
        <div className={s.modalTitle}>Nueva promo</div>
        <label className={s.field}>Título<input value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Ej. 20% en tu primer mes" /></label>
        <label className={s.field}>Destacado (corto)<input value={f.big} onChange={(e) => setF({ ...f, big: e.target.value })} placeholder="20%" /></label>
        <div className={s.two}>
          <label className={s.field}>Desde<input value={f.desde} onChange={(e) => setF({ ...f, desde: e.target.value })} placeholder="dd/mm/aaaa" /></label>
          <label className={s.field}>Hasta<input value={f.hasta} onChange={(e) => setF({ ...f, hasta: e.target.value })} placeholder="dd/mm/aaaa" /></label>
        </div>
        <Button size="lg" block onClick={publicar}>Publicar en la home</Button>
      </Modal>
    </div>
  );
}
