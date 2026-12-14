/** Fuente única de datos. Confirmados según el cronograma proporcionado por los novios. */
export const wedding = {
  bride: 'Natalia Nava',
  groom: 'Emmanuel Hernández',
  brideFirstName: 'Natalia',
  groomFirstName: 'Emmanuel',
  initials: 'N · E',
  // Inicio de la ceremonia religiosa, hora de Chiautla (México).
  dateISO: '2027-02-13T16:00:00-06:00',
  day: '13',
  month: 'FEBRERO',
  year: '2027',
  dateLabel: 'Sábado 13 de febrero de 2027',
  parentsBride: ['María Eugenia Ramírez Ramos', 'Jesús Carlos Nava Ortega'],
  parentsGroom: ['Pedro Hernández Pérez', 'Minerva Angélica Blanco Ortega'],
  ceremonyPlace: 'Iglesia de San Andrés Chiautla',
  ceremonyTime: '4:00 p. m.',
  ceremonyMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Iglesia+de+San+Andr%C3%A9s+Chiautla+Estado+de+M%C3%A9xico',
  venueName: 'El Mesón de San Pablo',
  venueAddress: '16 de Septiembre 16-A, San Francisco, 56030 Chiautla, Estado de México',
  mapsUrl: 'https://share.google/Yt0eHHXX7mdKzljEM',
  receptionTime: '5:30 p. m.',
  receptionTentative: false,
  dressCode: 'Te pedimos reservar los tonos blancos y marfil para los novios. Fuera de eso, no hay una paleta de colores sugerida.',
  giftDetails: 'Información próximamente',
  rsvpDeadline: 'Por confirmar',
  story: 'Hay historias que florecen poco a poco, entre miradas, momentos y promesas. Esta es la nuestra, y nos emociona comenzar un nuevo capítulo rodeados de quienes más queremos.',
};

export type ScheduleItem = { time: string; label: string; detail?: string; icon: 'church' | 'venue' | 'civil' | 'banquet' | 'toast' | 'dance' | 'cake' | 'drum' | 'goodbye' };

/** Programa del sábado 13 de febrero, excepto la despedida, ya en domingo 14. */
export const weddingSchedule: ScheduleItem[] = [
  { time: '4:00 p. m.', label: 'Ceremonia religiosa', detail: 'Iglesia de San Andrés Chiautla', icon: 'church' },
  { time: '5:30 p. m.', label: 'Recepción', detail: 'El Mesón de San Pablo', icon: 'venue' },
  { time: '6:00 p. m.', label: 'Ceremonia civil', icon: 'civil' },
  { time: '6:35 p. m.', label: 'Banquete y rondalla', icon: 'banquet' },
  { time: '7:35 p. m.', label: 'Brindis y vals', icon: 'toast' },
  { time: '8:00 p. m.', label: '¡Comienza el baile!', detail: 'Música en vivo', icon: 'dance' },
  { time: '10:00 p. m.', label: 'Corte del pastel', icon: 'cake' },
  { time: '11:15 p. m.', label: 'Batucada', icon: 'drum' },
  { time: '1:00 a. m.', label: 'Despedida', detail: 'Domingo 14 de febrero', icon: 'goodbye' },
];
