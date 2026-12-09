import { PageTitle } from '../../components/layout/PanelShell';

/** Pantalla provisoria hasta las fases 3 (profesora) y 4 (admin). */
export function Placeholder({ title, fase }: { title: string; fase: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      <PageTitle>{title}</PageTitle>
      <p style={{ color: 'var(--muted)' }}>Se implementa en la Fase {fase}.</p>
    </div>
  );
}
