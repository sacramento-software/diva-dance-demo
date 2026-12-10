import type { Notificacion } from '../types';

/** Profesora de la demo (la que entra con "Entrar como Profesora"). */
export const PROFA = {
  id: 'sofia',
  name: 'Sofía Barbarich',
  initials: 'SB',
  ritmo: 'Ballet para adultos',
  bio: 'Bailarina formada en la Escuela Nacional de Danza. Hace más de 10 años que enseño ballet a adultas que se animan a empezar (o volver) sin miedo.',
  alumnasActivas: 20,
};

export const SPECS = ['Ballet clásico', 'Ballet para adultos', 'Contemporáneo', 'Barre', 'Elongación', 'Jazz'];

export const NAMES = ['Valentina Pereira', 'Camila Rodríguez', 'Lucía Fernández', 'Florencia González', 'Agustina Martínez', 'Sofía López', 'Micaela Silva', 'Martina Sosa', 'Carolina Díaz', 'Natalia Suárez', 'Paula Castro', 'Josefina Núñez', 'Romina Acosta', 'Victoria Méndez', 'Daniela Ramírez', 'Belén Cabrera', 'Ximena Olivera', 'Rocío Bentancor', 'Andrea Viera', 'Mercedes Píriz'];
export const PLANS = ['Plan 2x semana', 'Cuponera 8', 'Plan 1x semana', 'Plan 3x semana', 'Clase suelta'];
export const ATT = [96, 88, 75, 100, 92, 67, 83, 90, 78, 85];

export const seedProfesora = () => ({
  present: { 'ballet-lun': Object.fromEntries(NAMES.slice(0, 8).map((n, i) => [n, i < 5])) } as Record<string, Record<string, boolean>>,
  bio: PROFA.bio,
  specs: ['Ballet clásico', 'Ballet para adultos', 'Elongación'],
  notifs: [
    { id: 'p1', title: 'Nueva inscripción a Ballet del lunes', text: 'Valentina Pereira se anotó a tu clase de hoy 19:00.', time: 'Hace 2 h', read: false },
    { id: 'p2', title: 'Ballet del jueves está completa', text: '12 de 12 lugares. Hay 2 alumnas en lista de espera.', time: 'Ayer', read: false },
    { id: 'p3', title: 'Carga la asistencia del jueves 10/12', text: 'Te falta registrar quién vino a la clase del jueves pasado.', time: '11 dic', read: false },
    { id: 'p4', title: 'Liquidación de noviembre disponible', text: '12 h dictadas. Ya puedes verla en recepción.', time: '05 dic', read: true },
  ] as Notificacion[],
});
