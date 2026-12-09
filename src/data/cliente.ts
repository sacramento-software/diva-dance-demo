import type { Asistencia, Compra, Notificacion, Reserva } from '../types';

/** Clienta de la demo (la que entra con "Entrar como Cliente"). */
export const ME = {
  name: 'Valentina Pereira',
  initials: 'VP',
  email: 'valentina.pereira@gmail.com',
  phone: '099 482 117',
  since: 'marzo 2025',
  emergencyName: 'Laura Rodríguez (madre)',
  emergencyPhone: '098 330 512',
  medical: 'Sin lesiones. Asma leve controlada.',
  expires: '31/12/2026',
};

export const seedCliente = () => ({
  total: 8,
  used: 5,
  planName: 'Plan mensual · 2 clases/semana',
  reservas: [
    { claseId: 'ballet-lun', estado: 'confirmada' },
    { claseId: 'reggaeton-vie', estado: 'confirmada' },
    { claseId: 'heels-sab', estado: 'espera' },
  ] as Reserva[],
  compras: [
    { date: '01 dic', title: 'Plan mensual · 2 clases/semana', sub: 'Mercado Pago', amount: 2590, status: 'Aprobado' },
    { date: '01 nov', title: 'Plan mensual · 2 clases/semana', sub: 'Transferencia BROU', amount: 2590, status: 'Aprobado' },
    { date: '18 oct', title: 'Clase suelta · On Heels', sub: 'Mercado Pago', amount: 590, status: 'Aprobado' },
    { date: '01 oct', title: 'Plan mensual · 1 clase/semana', sub: 'Mercado Pago', amount: 1490, status: 'Aprobado' },
  ] as Compra[],
  notifs: [
    { id: 'n1', title: 'Te confirmamos Ballet de hoy', text: 'Lunes 14/12 a las 19:00 en Salón 3. ¡Te esperamos!', time: 'Hace 2 h', read: false },
    { id: 'n2', title: 'Estás 2ª en la lista de espera', text: 'On Heels del sábado 19/12. Te avisamos si se libera un lugar.', time: 'Ayer', read: false },
    { id: 'n3', title: 'Muestra de fin de año', text: 'El sábado 20/12 es la muestra anual en el Salón 4. Entradas en recepción.', time: '12 dic', read: true },
    { id: 'n4', title: 'Tu plan vence el 31/12', text: 'Renueva antes del 5/1 para mantener tus horarios.', time: '10 dic', read: true },
  ] as Notificacion[],
});

export const ASISTENCIAS: Asistencia[] = [
  { date: '11 dic', title: 'Reggaetón Femme', sub: 'Antonela Ramos', status: 'Presente' },
  { date: '10 dic', title: 'Ballet para adultos', sub: 'Sofía Barbarich', status: 'Presente' },
  { date: '07 dic', title: 'Ballet para adultos', sub: 'Sofía Barbarich', status: 'Presente' },
  { date: '04 dic', title: 'Reggaetón Femme', sub: 'Antonela Ramos', status: 'Ausente' },
  { date: '03 dic', title: 'Ballet para adultos', sub: 'Sofía Barbarich', status: 'Presente' },
  { date: '30 nov', title: 'Ballet para adultos', sub: 'Sofía Barbarich', status: 'Cancelada' },
];
