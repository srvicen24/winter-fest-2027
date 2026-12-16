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
    where: 'Carpa Festera de Navares, Caravaca de la Cruz',
    after: 'Después de la XXIX Fiesta de la Tapa',
    secondary: { label: 'Ver el line-up', href: '#lineup' },
    castAlt: 'Javi Boss, Dany BPM, Di Carlo y Rosee M, los cuatro retratos del cartel sobre un cielo de hielo',
    islandAlt: 'La isla helada del cartel: flores de hielo sobre una roca nevada que flota en la noche',
    pause: { on: 'Pausar el vídeo', off: 'Reproducir el vídeo' },
  },

  thaw: {
    // La frase que aparece en la grieta nombra lo que se ve: la isla se parte y la fiesta empieza.
    statement: 'Sales de la Tapa y rompes el hielo en la Carpa Festera.',
    date: 'Sábado 9 de enero',
    time: '19:30',
  },

  lineup: {
    heading: 'Line-up',
    lead: 'Once DJs desde las 19:30.',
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
        detail: 'En la Carpa Festera, con los once DJs.',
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
    heading: 'Entradas promocionales, ya a la venta',
    facts: ['Compras tu entrada en Fourvenues.', 'En la carpa caben 1000 personas.'],
    support: 'Si te surge una duda con la compra, te la resuelve el soporte de Fourvenues.',
  },

  footer: {
    instagram: { label: '@fiestasnavares', href: 'https://www.instagram.com/fiestasnavares/', prefix: 'Instagram' },
    tapa: { label: 'Fiesta de la Tapa de Navares', href: TAPA_URL, prefix: 'Ese mismo día, antes' },
    small: 'Navares Winter Fest 2027. Primera edición.',
    top: 'Volver arriba',
  },

  mobileBar: { label: 'Comprar entradas' },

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

/** Texto de la cuenta atrás. Vacío cuando la fiesta ya ha pasado. */
export function countdown(now: Date = new Date()): string {
  const start = new Date(site.event.start).getTime();
  const diff = start - now.getTime();
  if (diff <= 0) return diff > -8 * 3600_000 ? 'Es ahora' : '';
  const days = Math.floor(diff / 86_400_000);
  if (days > 1) return `Faltan ${days} días`;
  if (days === 1) return 'Falta 1 día';
  const hours = Math.floor(diff / 3600_000);
  if (hours > 1) return `Faltan ${hours} horas`;
  if (hours === 1) return 'Falta 1 hora';
  return 'Falta menos de una hora';
}
