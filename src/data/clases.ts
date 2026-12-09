import type { Clase } from '../types';

export const CLASES: Clase[] = [
  { id: 'ballet-lun', ritmoId: 'ballet', profesoraId: 'sofia', d: 0, start: '19:00', end: '20:00', salaId: 2, cupo: 12, taken: 8 },
  { id: 'flamenco-lun', ritmoId: 'flamenco', profesoraId: 'lucia', d: 0, start: '19:00', end: '20:00', salaId: 1, cupo: 10, taken: 8 },
  { id: 'urbana-mar', ritmoId: 'urbana', profesoraId: 'romi', d: 1, start: '20:00', end: '21:30', salaId: 3, cupo: 20, taken: 14 },
  { id: 'ballet-jue', ritmoId: 'ballet', profesoraId: 'sofia', d: 3, start: '18:00', end: '20:00', salaId: 2, cupo: 12, taken: 12 },
  { id: 'reggaeton-vie', ritmoId: 'reggaeton', profesoraId: 'anto', d: 4, start: '19:00', end: '20:30', salaId: 3, cupo: 15, taken: 13 },
  { id: 'modelaje-sab', ritmoId: 'modelaje', profesoraId: 'steph', d: 5, start: '11:00', end: '13:00', salaId: 3, cupo: 10, taken: 5 },
  { id: 'heels-sab', ritmoId: 'heels', profesoraId: 'flor', d: 5, start: '19:30', end: '21:00', salaId: 2, cupo: 12, taken: 12 },
];
