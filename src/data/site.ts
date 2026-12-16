// Todo el contenido visible de la página. Solo se afirma lo que está en
// "Datos que se pueden publicar" de .landing/brief.md.
// Supuestos: el enlace de Instagram se deduce del usuario @fiestasnavares del brief.

/** Web de la Fiesta de la Tapa. Cuando la web nueva ocupe el dominio principal,
 *  cambia esta línea por 'https://fiestadelatapanavares.es'. */
export const TAPA_URL = 'https://invierno.2027.fiestadelatapanavares.es/';

export const site = {
  name: 'Navares Winter Fest',
  url: 'https://winterfest.fiestadelatapanavares.es',
  lang: 'es',
  title: 'Navares Winter Fest · 9 de enero de 2027 · Entradas',
  description:
    'Sábado 9 de enero de 2027 a las 19:30, en la Carpa Festera de Navares, después de la Tapa. Javi Boss, Dany BPM, Di Carlo y Rosee M. Entradas en Fourvenues.',
  themeColor: '#031127',

  buy: {
    label: 'Comprar entradas',
    href: 'https://www.fourvenues.com/fiestas-de-navares/HVQO',
  },

  event: {
    start: '2027-01-09T19:30:00+01:00',
    venue: 'Carpa Festera de Navares',
    locality: 'Caravaca de la Cruz',
    region: 'Región de Murcia',
    country: 'ES',
    capacity: 1000,
  },

  nav: [
    { label: 'Line-up', href: '#lineup' },
    { label: 'El día', href: '#dia' },
  ],

  hero: {
    brand: ['Winter', 'Fest'],
    place: 'Navares',
    edition: 'Primera edición',
    when: 'Sáb 9 ene 2027 · 19:30',
    after: 'Después de la XXIX Fiesta de la Tapa',
    castAlt: 'Javi Boss, Dany BPM, Di Carlo y Rosee M, los cuatro retratos del cartel sobre un cielo de hielo',
    islandAlt: 'La isla helada del cartel: flores de hielo sobre una roca nevada que flota en la noche',
  },

  thaw: {
    statement: 'Para romper el hielo',
    date: 'Sáb 9 ene',
    time: '19:30',
  },

  lineup: {
    heading: 'Line-up',
    headliners: [
      { slug: 'javi-boss', name: 'Javi Boss', alt: 'Javi Boss, retrato de estudio con chaqueta plateada' },
      { slug: 'dany-bpm', name: 'Dany BPM', alt: 'Dany BPM, retrato de estudio con los brazos cruzados' },
      { slug: 'di-carlo', name: 'Di Carlo', alt: 'Di Carlo, retrato de estudio con las manos juntas' },
      { slug: 'rosee-m', name: 'Rosee M', alt: 'Rosee M, retrato de estudio con gafas de sol' },
    ],
    withLabel: 'Y con',
    more: ['Sergio Sánchez', 'Gaby Reales', 'Francis Alarte', 'DJ Requena', 'Jota', 'Saydun', 'DJ Llamas'],
  },

  day: {
    heading: 'Primero la tapa, después la carpa',
    rows: [
      {
        time: '14:00',
        name: 'XXIX Fiesta de la Tapa de Navares',
        detail: 'Tapa y quinto por 2 €.',
        link: { label: 'Ir a la web de la Tapa', href: TAPA_URL },
      },
      {
        time: '19:30',
        name: 'Navares Winter Fest',
        detail: 'En la Carpa Festera de Navares.',
        current: true,
      },
    ],
  },

  bar: {
    label: 'Copas a',
    price: '4 €',
    text: 'Y para comer: bocadillos, montaditos y hamburguesas.',
  },

  tickets: {
    heading: 'Entradas promocionales',
    availability: 'Ya a la venta en Fourvenues',
    support: '¿Dudas con tu entrada? Contacta con el soporte de Fourvenues.',
  },

  footer: {
    instagram: { label: '@fiestasnavares', href: 'https://www.instagram.com/fiestasnavares/', prefix: 'Instagram' },
    tapa: { label: 'Fiesta de la Tapa de Navares', href: TAPA_URL, prefix: 'Ese mismo día, antes' },
    small: 'Navares Winter Fest 2027. Primera edición.',
    top: 'Volver arriba',
  },

  mobileBar: { label: 'Comprar entradas' },
  ambient: { label: 'Pausa de nieve y flotación', pause: 'Pausar nieve y flotación', resume: 'Reanudar nieve y flotación' },

  notFound: {
    title: 'Esta página se ha derretido',
    metaTitle: 'Página no encontrada · Navares Winter Fest',
    description: 'Esta dirección no existe. Vuelve al inicio del Navares Winter Fest, el sábado 9 de enero de 2027 en la Carpa Festera de Navares.',
    text: 'Aquí no queda nada. La fiesta es el sábado 9 de enero, desde las 19:30, en la Carpa Festera.',
    back: 'Volver al inicio',
    shardAlt: 'Un trozo de hielo de la isla del cartel',
  },

  skip: 'Saltar al contenido',
} as const;

// Comparar fechas civiles, sin contar horas ni depender del huso del visitante.
const madrid = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid', day: 'numeric', month: 'numeric', year: 'numeric',
});
function diaMadrid(fecha: Date) {
  const partes = madrid.formatToParts(fecha);
  const valor = (tipo: string) => Number(partes.find((p) => p.type === tipo)?.value);
  return Date.UTC(valor('year'), valor('month') - 1, valor('day')) / 86_400_000;
}

const inicio = new Date(site.event.start);
const diaInicio = diaMadrid(inicio);
export const cuentaEstatica = `9 ene · ${site.thaw.time}`;

export function countdown(now: Date = new Date()): string {
  if (now >= inicio) return '';
  const dias = diaInicio - diaMadrid(now);
  if (dias === 0) return `Hoy a las ${site.thaw.time}`;
  if (dias === 1) return `Mañana a las ${site.thaw.time}`;
  return `Faltan ${dias} días`;
}
