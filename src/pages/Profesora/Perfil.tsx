import { PageTitle } from '../../components/layout/PanelShell';
import { PROFA, SPECS } from '../../data/profesora';
import { useProfesora } from '../../store/profesora';
import { useToast } from '../../store/toast';
import s from './Profesora.module.css';

export function Perfil() {
  const toast = useToast((x) => x.show);
  const { bio, specs, setBio, toggleSpec } = useProfesora();
  const save = () => toast('Perfil actualizado en la web');
  return (
    <div className={s.stack18}>
      <PageTitle>Mi perfil</PageTitle>
      <div className={s.profGrid}>
        <div className={s.card}>
          <div className={s.photoRow}>
            <div className={s.photo}>{PROFA.initials}</div>
            <button className={s.outlineBtn} onClick={save}>Cambiar foto</button>
          </div>
          <label>Bio pública<textarea value={bio} onChange={(e) => setBio(e.target.value)} /></label>
          <div>
            <div className={s.specsT}>Especialidades</div>
            <div className={s.specs}>
              {SPECS.map((sp) => <button key={sp} className={`${s.pill} ${specs.includes(sp) ? s.pillOn : ''}`} onClick={() => toggleSpec(sp)}>{sp}</button>)}
            </div>
          </div>
          <button className={s.saveBlock} onClick={save}>Guardar y publicar</button>
        </div>
        <div className={s.stack16} style={{ gap: 10 }}>
          <div className={s.label}>Así te ven en la web</div>
          <div className={s.preview}>
            <div className={s.previewImg}>foto · {PROFA.name}</div>
            <div className={s.previewBody}>
              <div className={s.previewName}>{PROFA.name}</div>
              <div className={s.tags}>{specs.map((a) => <span key={a}>{a}</span>)}</div>
              <p>{bio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
