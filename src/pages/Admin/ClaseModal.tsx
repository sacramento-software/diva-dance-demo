import { useState } from 'react';
import { Button, Modal } from '../../components/ui';
import { DAYS } from '../../config';
import { RITMOS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import type { ClaseForm } from '../../domain/clases';
import { conflictoLabel, conflictosDe } from '../../domain/conflicts';
import { useAdmin } from '../../store/admin';
import { crearClase } from '../../store/adminActions';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import { nombreRitmo } from './util';
import s from './Admin.module.css';

/** Formulario de nueva clase. Avisa en vivo si el horario se pisa con otra clase o alquiler. */
export function ClaseModal({ initial, onClose }: { initial: ClaseForm; onClose: () => void }) {
  const clases = useApp((x) => x.clases);
  const alquileres = useApp((x) => x.alquileres);
  const ritmos = useAdmin((x) => x.ritmos).filter((r) => RITMOS.some((b) => b.id === r.id));
  const profesoras = useAdmin((x) => x.profesoras).filter((p) => !p.propia);
  const show = useToast((x) => x.show);
  const [f, setF] = useState(initial);
  const [cupo, setCupo] = useState(initial.cupo);
  const form: ClaseForm = { ...f, cupo };

  const conflictos = conflictosDe({ d: f.d, salaId: f.salaId, start: f.start, end: f.end }, clases, alquileres).map((c) => conflictoLabel(c, nombreRitmo));

  const guardar = () => {
    const error = crearClase(form);
    if (error) return show(error);
    onClose();
  };

  return (
    <Modal open onClose={onClose} label="Nueva clase" maxWidth={560}>
      <div className={s.modalTitle}>Nueva clase</div>
      <div className={s.two}>
        <label className={`${s.field} ${s.full}`}>Ritmo
          <select value={f.ritmoId} onChange={(e) => setF({ ...f, ritmoId: e.target.value })}>
            {ritmos.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label className={s.field}>Día
          <select value={f.d} onChange={(e) => setF({ ...f, d: +e.target.value })}>
            {DAYS.map((d, i) => <option key={d} value={i}>{d}</option>)}
          </select>
        </label>
        <label className={s.field}>Salón
          <select value={f.salaId} onChange={(e) => setF({ ...f, salaId: +e.target.value })}>
            {SALAS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </label>
        <label className={s.field}>Inicio<input value={f.start} onChange={(e) => setF({ ...f, start: e.target.value })} placeholder="19:00" /></label>
        <label className={s.field}>Fin<input value={f.end} onChange={(e) => setF({ ...f, end: e.target.value })} placeholder="20:00" /></label>
        <label className={s.field}>Cupo<input value={cupo} onChange={(e) => setCupo(e.target.value.replace(/\D/g, ''))} inputMode="numeric" /></label>
        <label className={s.field}>Profesora
          <select value={f.profesoraId} onChange={(e) => setF({ ...f, profesoraId: e.target.value })}>
            {profesoras.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
      </div>
      {conflictos.length > 0 && (
        <div className={s.alert}>Conflicto en {SALAS[f.salaId].name}: se superpone con {conflictos.join(', ')}. Puedes guardar igual o cambiar el salón o el horario.</div>
      )}
      <Button size="lg" block onClick={guardar}>Guardar clase</Button>
    </Modal>
  );
}
