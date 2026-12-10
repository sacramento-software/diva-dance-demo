export type Audiencia = 'todas' | 'ritmo' | 'persona';
export type Canal = 'inapp' | 'email' | 'wa';

export const CANALES: { key: Canal; label: string }[] = [
  { key: 'inapp', label: 'In-app' },
  { key: 'email', label: 'Email' },
  { key: 'wa', label: 'WhatsApp' },
];
/** Alumnas que alcanza cada audiencia (cifras de la demo). */
export const ALCANCE: Record<Audiencia, number> = { todas: 128, ritmo: 12, persona: 1 };

export interface AvisoForm {
  aud: Audiencia;
  ritmo: string;
  persona: string;
  canales: Record<Canal, boolean>;
  title: string;
  text: string;
}

/** Texto de error, o null si el aviso se puede enviar. */
export function validarAviso(f: AvisoForm): string | null {
  if (!CANALES.some((c) => f.canales[c.key])) return 'Elige al menos un canal';
  if (!f.title.trim()) return 'Agrega un título';
  if (!f.text.trim()) return 'Escribe el mensaje';
  return null;
}

export const canalesLabel = (f: AvisoForm) => CANALES.filter((c) => f.canales[c.key]).map((c) => c.label);

export const destinoLabel = (f: AvisoForm) =>
  f.aud === 'todas' ? `Todas (${ALCANCE.todas})` : f.aud === 'ritmo' ? `${f.ritmo} (${ALCANCE.ritmo})` : f.persona;

export const alcanceLabel = (f: AvisoForm) => (f.aud === 'persona' ? f.persona : `${ALCANCE[f.aud]} alumnas`);

export interface Contexto {
  /** nombre de la clienta de la demo */
  cliente: string;
  /** ritmos en los que la clienta de la demo tiene reserva */
  ritmosCliente: string[];
  /** ritmo que dicta la profesora de la demo */
  ritmoProfesora: string;
}

/** A cuál de los dos paneles de la demo le llega el aviso (las demás destinatarias no tienen panel). */
export function llegaA(f: AvisoForm, ctx: Contexto): { cliente: boolean; profesora: boolean } {
  if (f.aud === 'todas') return { cliente: true, profesora: true };
  if (f.aud === 'ritmo') return { cliente: ctx.ritmosCliente.includes(f.ritmo), profesora: f.ritmo === ctx.ritmoProfesora };
  return { cliente: f.persona === ctx.cliente, profesora: false };
}
