import { useState } from 'react';
import { PageTitle } from '../../components/layout/PanelShell';
import { Button, Modal, Tabs } from '../../components/ui';
import { DAYS, DAYS_SHORT, asset } from '../../config';
import { PROFESORAS } from '../../data/ritmos';
import { SALAS } from '../../data/salas';
import type { ClaseForm } from '../../domain/clases';
import { conflictoLabel, conflictosDe, paresEnConflicto, type Conflicto } from '../../domain/conflicts';
import { hm } from '../../domain/schedule';
import { useAdmin } from '../../store/admin';
import { quitarClase, quitarRitmo } from '../../store/adminActions';
import { useApp } from '../../store/app';
import { useToast } from '../../store/toast';
import { ClaseModal } from './ClaseModal';
import { nombreProfesora, nombreRitmo } from './util';
import s from './Admin.module.css';

type Tab = 'ritmos' | 'clases' | 'grilla';
const TABS = [{ key: 'ritmos', label: 'Ritmos' }, { key: 'clases', label: 'Clases' }, { key: 'grilla', label: 'Grilla semanal' }] as const;
const CLASE_NUEVA: ClaseForm = { ritmoId: 'flamenco', profesoraId: PROFESORAS[1].id, d: 2, salaId: 1, start: '19:00', end: '20:00', cupo: '10' };

interface RitmoEdit { id: string | null; name: string; level: string; desc: string }

function RitmoModal({ edit, onClose }: { edit: RitmoEdit; onClose: () => void }) {
  const guardarRitmo = useAdmin((x) => x.guardarRitmo);
  const show = useToast((x) => x.show);
  const [f, setF] = useState(edit);
  const guardar = () => {
    if (!f.name.trim()) return show('Agrega un nombre');
    guardarRitmo(f.id, { name: f.name.trim(), level: f.level.trim(), desc: f.desc.trim() });
    show('Cambios guardados');
    onClose();
  };
  return (
    <Modal open onClose={onClose} label={edit.id ? 'Editar ritmo' : 'Nuevo ritmo'} maxWidth={560}>
      <div className={s.modalTitle}>{edit.id ? 'Editar ritmo' : 'Nuevo ritmo'}</div>
      <div className={s.dropzone}>arrastra la foto del ritmo</div>
      <label className={s.field}>Nombre<input value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
      <label className={s.field}>Nivel<input value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })} /></label>
      <label className={s.field}>Descripción<textarea value={f.desc} onChange={(e) => setF({ ...f, desc: e.target.value })} /></label>
      <Button size="lg" block onClick={guardar}>Guardar ritmo</Button>
    </Modal>
  );
}

export function ClasesRitmos() {
  const clases = useApp((x) => x.clases);
  const alquileres = useApp((x) => x.alquileres);
  const ritmos = useAdmin((x) => x.ritmos);
  const [tab, setTab] = useState<Tab>('ritmos');
  const [claseModal, setClaseModal] = useState<ClaseForm | null>(null);
  const [ritmoModal, setRitmoModal] = useState<RitmoEdit | null>(null);

  const pares = paresEnConflicto(clases, alquileres);
  const texto = (a: Conflicto) => conflictoLabel(a, nombreRitmo);
  const ordenadas = [...clases].sort((a, b) => a.d - b.d || hm(a.start) - hm(b.start));
  const nuevo = () => (tab === 'ritmos' ? setRitmoModal({ id: null, name: '', level: '', desc: '' }) : setClaseModal(CLASE_NUEVA));

  return (
    <div className={s.stack18}>
      <div className={s.head}>
        <PageTitle>Clases y ritmos</PageTitle>
        <Button size="lg" onClick={nuevo}>+ {tab === 'ritmos' ? 'Nuevo ritmo' : 'Nueva clase'}</Button>
      </div>
      <Tabs tabs={TABS} value={tab} onChange={setTab} on="surface" />

      {pares.length > 0 && (
        <div className={s.alertBox}>
          <b>Conflictos de salón detectados ({pares.length})</b>
          {pares.map((p, i) => (
            <div key={i}>{SALAS[p.salaId].name}, {DAYS[p.d].toLowerCase()}: {texto(p.a)} se superpone con {texto(p.b)}.</div>
          ))}
        </div>
      )}

      {tab === 'ritmos' && (
        <div className={s.ritmoGrid}>
          {ritmos.map((r) => (
            <div key={r.id} className={s.ritmo}>
              <div className={s.ritmoImg}>
                {r.img ? <img src={asset(r.img)} alt={r.name} style={{ objectPosition: r.pos }} /> : <span className={s.ritmoNoImg}>sin foto</span>}
                <div className={s.ritmoShade} />
                <div className={s.ritmoName}>{r.name}</div>
              </div>
              <div className={s.ritmoBody}>
                <span className={s.chip}>{r.level || 'Sin nivel'}</span>
                <p>{r.desc}</p>
                <div className={s.rowBtns}>
                  <Button variant="outline" style={{ flex: 1, height: 44 }} onClick={() => setRitmoModal({ id: r.id, name: r.name, level: r.level, desc: r.desc })}>Editar</Button>
                  <Button variant="ghost" style={{ height: 44, textDecoration: 'none' }} onClick={() => quitarRitmo(r.id)}>Eliminar</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'clases' && (
        <div className={s.listBox}>
          {ordenadas.map((c) => {
            const choca = conflictosDe(c, clases, alquileres, { claseId: c.id }).length > 0;
            return (
              <div key={c.id} className={s.clsRow}>
                <div className={s.clsWhen}><b>{DAYS[c.d]}</b><span>{c.start}–{c.end}</span></div>
                <div className={s.clsWho}><b>{nombreRitmo(c.ritmoId)}</b><span>{nombreProfesora(c.profesoraId)}</span></div>
                <span className={s.roomTag} style={{ background: choca ? 'rgba(224,32,30,.35)' : 'rgba(242,240,238,.08)' }}>{SALAS[c.salaId].name}</span>
                <span className={s.cupo}>Cupo {c.cupo}</span>
                <Button variant="outline" style={{ height: 40, padding: '0 12px', fontSize: 13 }} onClick={() => quitarClase(c.id)}>Quitar</Button>
              </div>
            );
          })}
        </div>
      )}

      {tab === 'grilla' && (
        <div className={s.gridBox}>
          <div className={s.week}>
            <div />
            {DAYS.map((d) => <div key={d} className={s.weekHead}>{d}</div>)}
            {SALAS.map((sala) => (
              <div key={sala.id} className={s.weekRow}>
                <div className={s.weekRoom}>{sala.name}</div>
                {DAYS_SHORT.map((_, d) => {
                  const its = [
                    ...clases.filter((c) => c.salaId === sala.id && c.d === d).map((c) => ({ start: c.start, end: c.end, label: nombreRitmo(c.ritmoId), kind: 'clase' as const })),
                    ...alquileres.filter((a) => a.salaId === sala.id && a.d === d && a.status !== 'rechazada').map((a) => ({ start: a.start, end: a.end, label: a.who, kind: a.status === 'pendiente' ? ('pendiente' as const) : ('confirmada' as const) })),
                  ].sort((a, b) => hm(a.start) - hm(b.start));
                  const choca = pares.some((p) => p.salaId === sala.id && p.d === d);
                  return (
                    <div key={d} className={s.weekCell} style={{ borderColor: choca ? 'var(--red)' : 'rgba(242,240,238,.05)' }}>
                      {its.map((it, i) => (
                        <div key={i} className={`${s.chipBlock} ${s[`block_${it.kind}`]}`}><b>{it.start}–{it.end}</b><br />{it.label}</div>
                      ))}
                      {choca && <span className={s.weekWarn}>Conflicto</span>}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className={s.legend}>
            <span><i className={s.block_clase} />Clase</span>
            <span><i className={s.block_confirmada} />Alquiler</span>
            <span><i className={s.block_pendiente} />Alquiler pendiente</span>
          </div>
        </div>
      )}

      {claseModal && <ClaseModal initial={claseModal} onClose={() => setClaseModal(null)} />}
      {ritmoModal && <RitmoModal edit={ritmoModal} onClose={() => setRitmoModal(null)} />}
    </div>
  );
}
