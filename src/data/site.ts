// Todo el contenido visible de la página. Solo se afirma lo que está en
// "Datos que se pueden publicar" de .landing/brief.md.
// Ronda 23: las redes, el mapa, quién organiza y el crédito del pie vienen del brief (2026-12-21).

/** Web de la Fiesta de la Tapa. */
export const TAPA_URL = 'https://fiestadelatapanavares.es/';
/** El mapa del sitio (el mismo de la web de la Tapa): la Carpa Festera está en el Salón Social de Navares. */
export const MAPA_URL = 'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n+Social+Navares';
/** Grupo de WhatsApp de los autobuses de ida y vuelta (brief, 2026-12-21). */
export const BUS_URL = 'https://chat.whatsapp.com/J6tjggjgmQiEd5cgsdkhrs';

export const site = {
  name: 'Navares Winter Fest',
  url: 'https://winterfest.fiestadelatapanavares.es',
  lang: 'es',
  title: 'Navares Winter Fest · 9 de enero de 2027 · DJs y entradas',
  description:
    // Ronda 23: 155 caracteres (Google corta hacia los 160).
    '9 de enero de 2027, 19:30: Javi Boss, Dany BPM, Di Carlo, Rosee M y 7 DJs más en la Carpa Festera de Navares (Caravaca de la Cruz). Entradas en Fourvenues.',
  themeColor: '#031127',

  buy: {
    label: 'Comprar entradas',
    href: 'https://www.fourvenues.com/fiestas-de-navares/HVQO',
  },

  event: {
    start: '2027-01-09T19:30:00+01:00',
    venue: 'Carpa Festera de Navares',
    // Ronda 23 (brief): dónde está la carpa, para el mapa y el JSON-LD. Sin calle ni código postal.
    place: 'Carpa Festera, Salón Social de Navares',
    hamlet: 'Navares',
    map: MAPA_URL,
    organizer: { name: 'Peñas de Navares', url: 'https://fiestadelatapanavares.es/' },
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
    time: '19:30',
    statement: 'Para romper el hielo',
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
        links: [{ label: 'Ir a la web de la Tapa', href: TAPA_URL }],
      },
      {
        time: '19:30',
        name: 'Navares Winter Fest',
        detail: 'En la Carpa Festera, en el Salón Social de Navares.',
        // Ronda 23: el mapa del Salón Social y los autobuses, que se organizan en un grupo de WhatsApp (sin
        // horarios ni paradas: brief). Cada uno cabe en una línea a 320 px (el de los autobuses, 251 + la flecha
        // de 288; con «de ida y vuelta» se partía en dos);
        // lo que va entre paréntesis lo leen los lectores de pantalla.
        links: [
          { label: 'Cómo llegar al Salón Social', href: MAPA_URL, fuera: 'la Carpa Festera de Navares, en el mapa de Google; se abre en otra pestaña' },
          { label: 'Autobuses ida y vuelta: WhatsApp', href: BUS_URL, fuera: 'grupo de WhatsApp de los autobuses de ida y vuelta; se abre en otra pestaña' },
        ],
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
    facebook: { label: 'Fiestas Navares', href: 'https://www.facebook.com/fiestas.navares/', prefix: 'Facebook' },
    credit: { text: 'Web hecha por', name: 'Vicente Marín', href: 'https://www.instagram.com/01vicente01/' },
    small: 'Navares Winter Fest 2027. Primera edición.',
    top: 'Volver arriba',
  },

  mobileBar: { label: 'Comprar entradas' },
  ambient: { label: 'Pausar nieve y luces', pause: 'Pausar nieve y luces', resume: 'Reanudar nieve y luces' },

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
