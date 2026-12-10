export type Role = 'admin' | 'profesora' | 'cliente';

export interface Ritmo {
  id: string;
  name: string;
  level: string;
  short: string;
  long: string;
  bring: string[];
  img: string;
  pos: string;
  duo: boolean; // tratamiento duotono en la card
  profesoraId: string;
}

export interface Profesora {
  id: string;
  name: string;
  ritmoId: string;
  hours: number;
  /** archivo de la foto dentro de public/assets */
  img?: string;
}

export interface Sala {
  id: number;
  name: string;
  /** archivo de la foto dentro de public/assets */
  img?: string;
  cap: number;
  note: string;
  mult: number;
}

/** Un horario concreto de un ritmo en la semana. */
export interface Clase {
  id: string;
  ritmoId: string;
  profesoraId: string;
  d: number; // 0 = lunes
  start: string; // HH:MM
  end: string;
  salaId: number;
  cupo: number;
  taken: number;
}

export type PlanKind = 'mensual' | 'cuponera' | 'suelta';
export type PriceKey = 'm1' | 'm2' | 'm3' | 'c4' | 'c8' | 'c12' | 's1' | 's2';

export interface Plan {
  id: string;
  kind: PlanKind;
  title: string;
  sub: string;
  per: string;
  priceKey: PriceKey;
  n: number; // clases que acredita
  featured?: boolean;
  feats: string[];
}

export type Prices = Record<PriceKey, number>;

export interface Promo {
  id: string;
  big: string;
  title: string;
  text: string;
  until: string;
  range: string;
  visible: boolean;
}

export type EstadoReserva = 'confirmada' | 'espera';
export interface Reserva {
  claseId: string;
  estado: EstadoReserva;
}

export type PagoEstado = 'Aprobado' | 'Pendiente';
export interface Compra {
  date: string;
  title: string;
  sub: string;
  amount: number;
  status: PagoEstado;
}

export type AlquilerEstado = 'pendiente' | 'confirmada' | 'rechazada';
export interface AlquilerSala {
  id: number;
  who: string;
  salaId: number;
  d: number;
  start: string;
  end: string;
  plan: string;
  status: AlquilerEstado;
  price?: string;
}

export interface Notificacion {
  id: string;
  title: string;
  text: string;
  time: string;
  read: boolean;
}

export type ClienteEstado = 'Al día' | 'Pago pendiente' | 'Por vencer';
export interface Cliente {
  name: string;
  plan: string;
  saldo: string;
  status: ClienteEstado;
  phone: string;
  since: string;
  att: number;
  pays: { date: string; concept: string; amount: string }[];
}

export type AsistenciaEstado = 'Presente' | 'Ausente' | 'Cancelada';
export interface Asistencia {
  date: string;
  title: string;
  sub: string;
  status: AsistenciaEstado;
}
