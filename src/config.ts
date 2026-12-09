// Único lugar donde se define la fecha "actual" de la demo: lunes 14/12, 17:30.
export const DEMO_NOW = { day: 0, minutes: 17 * 60 + 30, label: 'Lunes 14/12 · 17:30' } as const;

export const DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'] as const;
export const DAYS_SHORT = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'] as const;
export const DATES = [14, 15, 16, 17, 18, 19] as const;

export const CANCEL_LIMIT_MIN = 120; // no se cancela con menos de 2 h
export const STORAGE_KEY = 'diva-demo-v1';

export const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`;
