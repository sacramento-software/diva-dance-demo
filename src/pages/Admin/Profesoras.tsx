import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button, Modal } from '../../components/ui';
import { DAYS_SHORT } from '../../config';
import { SALAS } from '../../data/salas';
import type { ClaseForm } from '../../domain/clases';
import { aLiquidar, fmt, parseMonto } from '../../domain/pricing';
import { hm, initials } from '../../domain/schedule';
import { useAdmin } from '../../store/admin';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import { ClaseModal } from './ClaseModal';
import { nombreRitmo } from './util';
import s from './Admin.module.css';

function NuevaProfesora({ onClose }: { onClose: () => void }) {
  const addProfesora = useAdmin((x) => x.addProfesora);
  const show = useToast((x) => x.show);
  const [f, setF] = useState({ name: '', email: '', valor: '900' });
  const crear = () => {
    const valorHora = parseMonto(f.valor);
    if (!f.name.trim()) return show('Agrega el nombre y apellido');
    if (!valorHora) return show('El valor hora debe ser mayor a 0');
    addProfesora({ name: f.name.trim(), email: f.email.trim(), valorHora });
    show(`${f.name.trim()} agregada · todavía sin clases asignadas`);
    onClose();
  };
  return (
    <Modal open onClose={onClose} label="Nueva profesora" maxWidth={560}>
      <div className={s.modalTitle}>Nueva profesora</div>
      <label className={s.field}>Nombre y apellido<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} placeholder="Ej. Lucía Piñeyro" /></label>
      <label className={s.field}>Email<input value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} placeholder="profe@email.com" /></label>
      <label className={s.field}>Valor hora ($ UY)<input value={f.valor} onChange={(e) => setF({ ...f, valor: e.target.value.replace(/\D/g, '') })} inputMode="numeric" /></label>
      <Button size="lg" block onClick={crear}>Crear profesora</Button>
    </Modal>
  );
}

export function Profesoras() {
  const profesoras = useAdmin((x) => x.profesoras);
  const clases = useApp((x) => x.clases);
  const show = useToast((x) => x.show);
  const [claseModal, setClaseModal] = useState<ClaseForm | null>(null);
  const [nueva, setNueva] = useState(false);

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <div>
          <PageTitle>Profesoras</PageTitle>
          <div className={s.sub}>Horas dictadas en diciembre · valor hora $900</div>
        </div>
        <Button size="lg" onClick={() => setNueva(true)}>+ Nueva profesora</Button>
      </div>

      <div className={s.profGrid}>
        {profesoras.map((p) => {
          const slots = clases
            .filter((c) => c.profesoraId === p.id)
            .sort((a, b) => a.d - b.d || hm(a.start) - hm(b.start))
            .map((c) => `${DAYS_SHORT[c.d]} ${c.start}–${c.end} · ${SALAS[c.salaId].name}`);
          const pago = aLiquidar(p.hours, p.valorHora);
          return (
            <div key={p.id} className={s.prof}>
              <div className={s.profTop}>
                <span className={s.profAva}>{initials(p.name)}</span>
                <div>
                  <b>{p.name}</b>
                  <span>{p.ritmoId ? nombreRitmo(p.ritmoId) : 'Sin ritmo asignado'}</span>
                </div>
              </div>
              <div className={s.profSlots}>{slots.length ? slots.join(' / ') : 'Sin clases asignadas'}</div>
              <div className={s.two}>
                <div className={s.stat}><b>{p.hours} h</b><span>Dictadas</span></div>
                <div className={s.stat}><b>{fmt(pago)}</b><span>A liquidar</span></div>
              </div>
              <div className={s.rowBtns}>
                <Button
                  variant="outline"
                  style={{ flex: 1, height: 44 }}
                  disabled={p.propia}
                  title={p.propia ? 'Las profesoras nuevas todavía no pueden tener clases en la agenda' : undefined}
                  onClick={() => setClaseModal({ ritmoId: p.ritmoId, profesoraId: p.id, d: 2, salaId: 0, start: '18:00', end: '19:00', cupo: '10' })}
                >Asignar clase</Button>
                <Button variant="ghost" style={{ flex: 1, height: 44, background: 'rgba(242,240,238,.08)', textDecoration: 'none', color: 'var(--text)', fontWeight: 600 }} onClick={() => show(`Liquidación de ${p.name}: ${p.hours} h · ${fmt(pago)}`)}>Liquidar</Button>
              </div>
            </div>
          );
        })}
      </div>

      {claseModal && <ClaseModal initial={claseModal} onClose={() => setClaseModal(null)} />}
      {nueva && <NuevaProfesora onClose={() => setNueva(false)} />}
    </div>
  );
}
