import 'server-only';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type StoryPhoto = {
  file: string;
  src: string;
  alt: string;
  caption: string;
  shape: 'portrait' | 'landscape' | 'featured';
};
export type StoryChapter = {
  id: string;
  kicker: string;
  title: string;
  narrative: string;
  quote: string;
  photos: StoryPhoto[];
};

type PhotoDescription = Omit<StoryPhoto, 'src'>;
type ChapterDescription = Omit<StoryChapter, 'photos'> & { photos: PhotoDescription[] };

// Orden curado a partir de las fotografías reales de Natalia y Emmanuel.
// Sin fechas inventadas: las etapas intermedias son narrativas, no un calendario literal.
const chapters: ChapterDescription[] = [
  {
    id: 'el-comienzo', kicker: 'PRIMER CAPÍTULO', title: 'Donde empezó todo',
    narrative: 'Hay encuentros que, sin saberlo, cambian nuestra vida. Entre aquellas primeras sonrisas, las flores y los recuerdos que comenzamos a guardar, nació algo que con el tiempo se volvió nuestro lugar favorito.',
    quote: 'Y sin darnos cuenta, comenzó nuestra historia.',
    photos: [
      {file:'select_1.webp',alt:'Natalia y Emmanuel en uno de sus primeros recuerdos juntos',caption:'Las primeras sonrisas',shape:'portrait'},
      {file:'select_2.webp',alt:'Natalia y Emmanuel junto a un ramo de flores',caption:'Detalles que florecen',shape:'landscape'},
      {file:'select_3.webp',alt:'Dos recuerdos antiguos de Natalia y Emmanuel reunidos en una sola imagen',caption:'Nuestros primeros recuerdos',shape:'portrait'},
    ],
  },
  {
    id: 'las-cosas-pequenas', kicker: 'SEGUNDO CAPÍTULO', title: 'La magia de lo cotidiano',
    narrative: 'Un día al aire libre, una paleta que sabe mejor cuando se comparte, una pizza enorme o una mesa para dos. Aprendimos que el amor también vive en los planes sencillos y en las risas de cualquier tarde.',
    quote: 'La felicidad estaba en cada pequeño momento compartido.',
    photos: [
      {file:'select_5.webp',alt:'Natalia y Emmanuel disfrutando de un paseo junto al agua',caption:'Tardes que recordamos',shape:'landscape'},
      {file:'select_4.webp',alt:'Natalia y Emmanuel comiendo paletas de colores',caption:'El sabor de las cosas simples',shape:'portrait'},
      {file:'select_6.webp',alt:'Natalia y Emmanuel comiendo pizza en un restaurante',caption:'Siempre hay tiempo para compartir',shape:'landscape'},
      {file:'cena_01.webp',alt:'Natalia y Emmanuel sonríen juntos durante una comida',caption:'Una mesa, dos sonrisas',shape:'portrait'},
    ],
  },
  {
    id: 'descubrir-juntos', kicker: 'TERCER CAPÍTULO', title: 'Descubriendo el mundo juntos',
    narrative: 'Con los años llegaron nuevos lugares, paseos inesperados y recuerdos que no caben en una maleta. Descubrimos que lo verdaderamente especial no siempre era el destino, sino tenernos el uno al otro para recorrerlo.',
    quote: 'Cualquier lugar se vuelve especial cuando vamos juntos.',
    photos: [
      {file:'select_7.webp',alt:'Natalia y Emmanuel visitando un acuario',caption:'Curiosidad compartida',shape:'portrait'},
      {file:'select_8.webp',alt:'Natalia y Emmanuel de paseo frente a una construcción histórica',caption:'Nuevos rincones por descubrir',shape:'portrait'},
    ],
  },
  {
    id: 'el-mar', kicker: 'CUARTO CAPÍTULO', title: 'El mar también guarda nuestra historia',
    narrative: 'Entre olas, viento, arena y atardeceres, nos regalamos tiempo para ser nosotros mismos. Hay viajes que se quedan en la memoria por sus paisajes; este también por las risas, los juegos y el amor que llevamos con nosotros.',
    quote: 'Que nunca nos falten caminos nuevos y ganas de recorrerlos juntos.',
    photos: [
      {file:'mejr.webp',alt:'Natalia y Emmanuel sonríen en una playa',caption:'Frente al mar',shape:'portrait'},
      {file:'playa_01.webp',alt:'Natalia y Emmanuel disfrutan del viento y del mar en la playa',caption:'El viento a favor',shape:'portrait'},
      {file:'playa_02.webp',alt:'Natalia y Emmanuel se fotografían juntos en la arena',caption:'Recuerdos de arena',shape:'portrait'},
      {file:'playa_03.webp',alt:'Natalia y Emmanuel forman un corazón con sus brazos frente a las olas',caption:'Un corazón frente al océano',shape:'featured'},
      {file:'playa_04.webp',alt:'Natalia y Emmanuel se besan bajo el cielo de la playa',caption:'Besos bajo el cielo',shape:'portrait'},
      {file:'playa_05.webp',alt:'Natalia y Emmanuel forman un corazón con sus manos',caption:'El amor en nuestras manos',shape:'portrait'},
      {file:'playa_06.webp',alt:'Natalia y Emmanuel disfrutan de columpios junto al mar',caption:'La alegría de seguir jugando',shape:'featured'},
    ],
  },
  {
    id: 'familias', kicker: 'QUINTO CAPÍTULO', title: 'El amor también se vuelve familia',
    narrative: 'Nuestra historia no la hemos recorrido solos. En el cariño de nuestras familias, las convivencias y los abrazos encontramos nuevas razones para agradecer y celebrar todo lo que hemos construido.',
    quote: 'El amor crece cuando también tiene con quién compartirse.',
    photos: [
      {file:'familiEmma.webp',alt:'Natalia y Emmanuel durante una convivencia con los padres de Emmanuel',caption:'Con la familia de Emmanuel',shape:'portrait'},
      {file:'familiNat.webp',alt:'Natalia y Emmanuel compartiendo una salida con la mamá de Natalia',caption:'Con la familia de Natalia',shape:'portrait'},
    ],
  },
  {
    id: 'antes-del-si', kicker: 'SEXTO CAPÍTULO', title: 'Un futuro que elegimos juntos',
    narrative: 'Después de tantas experiencias compartidas, llegó una etapa llena de ilusión. Las miradas de siempre adquirieron un nuevo significado: el de dos personas que quieren seguir escribiendo su historia, día tras día.',
    quote: 'No se trata de llegar al final del camino, sino de elegir caminar juntos.',
    photos: [
      {file:'select_9.webp',alt:'Natalia y Emmanuel durante su sesión de pareja entre flores y jardines',caption:'Una nueva etapa',shape:'landscape'},
      {file:'sesion_previa_01.webp',alt:'Natalia y Emmanuel se miran sonrientes en su sesión de pareja',caption:'Miradas que lo dicen todo',shape:'featured'},
      {file:'select_10.webp',alt:'Natalia y Emmanuel abrazados junto a una puerta antigua',caption:'El abrazo de siempre',shape:'portrait'},
      {file:'select_11.webp',alt:'Natalia y Emmanuel se besan durante su sesión romántica',caption:'Un instante para recordar',shape:'landscape'},
      {file:'select_12.webp',alt:'Natalia y Emmanuel tomados de la mano y con sus frentes juntas',caption:'Tomados de la mano',shape:'landscape'},
      {file:'select_13.webp',alt:'Natalia y Emmanuel comparten una mirada en su sesión de compromiso',caption:'Nuestros sueños compartidos',shape:'portrait'},
    ],
  },
  {
    id: 'para-siempre', kicker: 'ÚLTIMO CAPÍTULO', title: 'Y nuestra historia apenas comienza',
    narrative: 'Cada recuerdo nos trajo hasta aquí. Hoy nos emociona mirar hacia atrás y reconocer cuánto hemos vivido, pero nos ilusiona aún más pensar en todo lo que está por venir. Gracias por acompañarnos en este nuevo capítulo.',
    quote: 'Natalia & Emmanuel · 13 de febrero de 2027',
    photos: [
      {file:'final1.webp',alt:'Natalia y Emmanuel abrazados en su sesión formal',caption:'Lo que hemos construido',shape:'portrait'},
      {file:'final2.webp',alt:'Natalia y Emmanuel frente a una puerta de madera, sonriendo juntos',caption:'Una vida por compartir',shape:'portrait'},
      {file:'final3.webp',alt:'Natalia y Emmanuel besándose con el anillo de compromiso en primer plano',caption:'Nuestro sí',shape:'featured'},
    ],
  },
];

/** No muestra imágenes ausentes; la portada usa sus propios archivos 1,2,3… */
export function getLoveStoryChapters(): StoryChapter[] {
  const folder = join(process.cwd(), 'public', 'Nat_Emma(1)');
  return chapters.map(chapter => ({
    ...chapter,
    photos: chapter.photos
      .filter(photo => existsSync(join(folder, photo.file)))
      .map(photo => ({...photo, src:`/Nat_Emma(1)/${encodeURIComponent(photo.file)}`})),
  })).filter(chapter => chapter.photos.length > 0);
}
