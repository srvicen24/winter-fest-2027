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
    // Ronda 23: hasta 160 caracteres (Google corta ahí). Ronda 28: 156, con los puntos de venta.
    '9 de enero de 2027, 19:30: Javi Boss, Dany BPM, Di Carlo, Rosee M y 7 DJs más en Navares (Caravaca de la Cruz). Entradas en Fourvenues y en puntos de venta.',
  themeColor: '#031127',

  buy: {
    label: 'Comprar entradas',
    href: 'https://www.fourvenues.com/fiestas-de-navares/HVQO',
  },

  event: {
    start: '2027-01-09T19:30:00+01:00',
    venue: 'Carpa Festera de Navares',
    // Dónde está la carpa, para el mapa y el JSON-LD (brief; la calle y el punto, 2026-12-22).
    place: 'Carpa Festera, Salón Social de Navares',
    building: 'Salón Social de Navares',
    street: 'Ctra. Granada, 6',
    postalCode: '30410',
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
    // Ronda 28: la cabecera, desde 768 px (en el teléfono, `menu`). «Cómo llegar» lleva siempre al mapa de la página; a Google se va desde él.
    { label: 'Puntos de venta', href: '#puntos-de-venta', ancho: true, cede: true },
    { label: 'Cómo llegar', href: '#como-llegar', ancho: true },
  ],

  // Ronda 29: el menú del teléfono. Los dos últimos, secundarios, salen de la página.
  menu: {
    label: 'Menú',
    close: 'Cerrar',
    links: [
      { label: 'Line-up', href: '#lineup' },
      { label: 'El día', href: '#dia' },
      { label: 'Entradas', href: '#entradas' },
      { label: 'Puntos de venta', href: '#puntos-de-venta' },
      { label: 'Cómo llegar', href: '#como-llegar' },
    ],
    more: [
      { label: 'Fiesta de la Tapa', href: TAPA_URL },
      { label: 'Autobuses: WhatsApp', href: BUS_URL, fuera: 'grupo de los autobuses de ida y vuelta; se abre en otra pestaña' },
    ],
  },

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
        // Ronda 28 (Vicente): la web de la Tapa y los autobuses, a la vista. Van en una placa (Placa.astro).
        placa: { titulo: 'Ir a la web de la Tapa', texto: 'fiestadelatapanavares.es', href: TAPA_URL },
      },
      {
        time: '19:30',
        name: 'Navares Winter Fest',
        detail: 'En la Carpa Festera, en el Salón Social de Navares.',
        // Los autobuses se organizan en un grupo de WhatsApp (sin horarios, paradas ni precios: brief). El lugar
        // baja al mapa del final. `fuera` y `lugarNota` los leen los lectores de pantalla.
        placa: { titulo: 'Autobuses de ida y vuelta', texto: 'Entra en el grupo de WhatsApp', href: BUS_URL, fuera: 'se abre en otra pestaña' },
        lugar: '#como-llegar',
        lugarNota: 'ver en el mapa',
        current: true,
      },
    ],
  },

  bar: {
    label: 'Copas a',
    price: '4 €',
  },

  tickets: {
    heading: 'Entradas',
    availability: 'Ya a la venta en Fourvenues y en persona',
    support: '¿Dudas con tu compra en Fourvenues? Contacta con su soporte.',
    // Ronda 28: la venta física, del cartel de Vicente (carteles/puntos-de-venta). Nombres exactos. Sin direcciones,
    // horarios, precios ni formas de pago: no los tenemos (brief).
    inPerson: {
      heading: 'Puntos de venta',
      text: 'También puedes comprar en persona, en la comarca o en Murcia.',
      towns: [
        { town: 'Navares', shops: ['Peluquería Mari', 'Horno de Navares'] },
        { town: 'Barranda', shops: ['Cafetería Zeus'] },
        { town: 'Archivel', shops: ['Pub El Gallinero'] },
        { town: 'Caravaca', shops: ['Freedom', 'El Colmado de María José'] },
        { town: 'Cehegín', shops: ['Clave'] },
      ],
      phone: { town: 'Murcia y alrededores', name: 'RRPP Jose', label: '+34 629 913 696', href: 'tel:+34629913696' },
    },
  },

  // Ronda 28 (Vicente): el mapa del final. La dirección va en `event`.
  arrive: {
    heading: 'Cómo llegar',
    pin: 'Carpa Festera',
    link: 'Abrir en Google Maps',
    linkNote: 'el Salón Social de Navares; se abre en otra pestaña',
  },

  footer: {
    instagram: { label: '@fiestasnavares', href: 'https://www.instagram.com/fiestasnavares/', prefix: 'Instagram' },
    facebook: { label: 'Fiestas Navares', href: 'https://www.facebook.com/fiestas.navares/', prefix: 'Facebook' },
    credit: {
      text: 'Desarrollado por', name: 'Vicente Marín', href: 'https://www.instagram.com/01vicente01/', and: 'y',
      studio: { name: 'Kigumi Software', domain: 'kigumisoftware.com', href: 'https://kigumisoftware.com/' },
    },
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
