import s from './Tabs.module.css';

interface Props<T extends string | number> {
  tabs: readonly { key: T; label: string }[];
  value: T;
  onChange: (k: T) => void;
  /** fondo del contenedor: 'surface' (sobre bg) o 'bg' (sobre surface) */
  on?: 'bg' | 'surface';
  wide?: boolean;
}
/** Control segmentado (role=tablist) del diseño. */
export function Tabs<T extends string | number>({ tabs, value, onChange, on = 'bg', wide }: Props<T>) {
  return (
    <div role="tablist" className={`${s.wrap} ${on === 'surface' ? s.onSurface : ''}`}>
      {tabs.map((t) => (
        <button key={t.key} role="tab" aria-selected={t.key === value} onClick={() => onChange(t.key)} className={`${s.tab} ${t.key === value ? s.active : ''} ${wide ? s.wide : ''}`}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
