// Todo el contenido visible de la página. Solo se afirma lo que está en
// "Datos que se pueden publicar" de .landing/brief.md.
// Ronda 23: las redes, el mapa, quién organiza y el crédito del pie vienen del brief (2026-12-21).

/** Web de la Fiesta de la Tapa. */
export const TAPA_URL = 'https://fiestadelatapanavares.es/';
/** El mapa del sitio (el mismo de la web de la Tapa): la Carpa Festera está en el Salón Social de Navares. */
export const MAPA_URL = 'https://www.google.com/maps/search/?api=1&query=Sal%C3%B3n+Social+Navares';
/** Grupo de WhatsApp de los autobuses de ida y vuelta (brief, 2026-12-21). */
export const BUS_URL = 'https://chat.whatsapp.com/J6tjggjgmQiEd5cgsdkhrs';

import { EVENTO } from './cuenta.ts';
export { countdown } from './cuenta.ts';

export const site = {
  name: 'Navares Winter Fest',
  url: 'https://winterfest.fiestadelatapanavares.es',
  lang: 'es',
  title: 'Navares Winter Fest · 9 de enero de 2027 · DJs y entradas',
  description:
    // Ronda 23: hasta 160 caracteres (Google corta ahí). Ronda 28: 156, con los puntos de venta.
    '9 de enero de 2027, 19:30: Javi Boss, Dany BPM, Di Carlo, Rosée M y 7 DJs más en Navares (Caravaca de la Cruz). Entradas en Fourvenues y en puntos de venta.',
  themeColor: '#031127',

  buy: {
    label: 'Comprar entradas',
    href: 'https://www.fourvenues.com/fiestas-de-navares/HVQO',
    // Enlaces de RRPP de Fourvenues para ver las ventas por origen. Vacíos, se usa el de arriba.
    web: '', // quien llega por su cuenta
    anuncios: '', // quien llega de un anuncio de Meta (src/engine/medicion.ts)
  },

  event: {
    start: EVENTO.start,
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
    // La fecha tal como la oye quien usa lector de pantalla; `when` es la que se ve.
    whenFull: 'Sábado 9 de enero de 2027',
    // Sin los nombres: los dicen la lista de la portada y los h3 del line-up.
    castAlt: 'Los cuatro retratos del cartel sobre un cielo de hielo',
  },

  thaw: {
    time: EVENTO.time,
    statement: 'Para romper el hielo',
  },

  lineup: {
    heading: 'Line-up',
    headliners: [
      { slug: 'javi-boss', name: 'Javi Boss', alt: 'Retrato de estudio con chaqueta plateada' },
      { slug: 'dany-bpm', name: 'Dany BPM', alt: 'Retrato de estudio con los brazos cruzados' },
      { slug: 'di-carlo', name: 'Di Carlo', alt: 'Retrato de estudio con las manos juntas' },
      { slug: 'rosee-m', name: 'Rosée M', alt: 'Retrato de estudio con gafas de sol' },
    ],
    withLabel: 'Y con',
    more: ['Sergio Sánchez', 'Gaby Reales', 'Francis Alarte', 'DJ Requena', 'Jota', 'Saydun', 'DJ Llamas'],
  },

  day: {
    heading: 'El día empieza en la Tapa',
    // Ronda 30 (Vicente): dos datos de la Tapa, a la vista, y nada más. Son del brief; la orquesta va sin hora: no la hay.
    tapa: {
      time: '14:00',
      name: 'XXIX Fiesta de la Tapa',
      facts: ['Tapa y quinto por 2\u00a0€', 'Orquesta Kacike'],
      link: { title: 'Ir a la web de la Tapa', text: 'fiestadelatapanavares.es', href: TAPA_URL },
    },
    party: {
      time: '19:30',
      name: 'Navares Winter Fest',
      detail: 'Copas a 4\u00a0€',
      place: { text: 'Carpa Festera, Salón Social de Navares', href: '#como-llegar', note: 'ver en el mapa' },
      // Los autobuses se organizan en un grupo de WhatsApp (sin horarios, paradas ni precios: brief). `note` lo leen los lectores.
      bus: { title: 'Autobuses de ida y vuelta', text: 'Entra en el grupo de WhatsApp', href: BUS_URL, note: 'se abre en otra pestaña' },
    },
  },

  tickets: {
    heading: 'Entradas',
    availability: 'A la venta en Fourvenues',
    // Ronda 40: sin el imperativo. «Contacta con su soporte» pedía un enlace y no hay dirección de soporte que enlazar
    // (no se inventa): ahora dice quién atiende las dudas, que es lo que sabemos (brief). stop-slop: 44/50.
    support: '¿Dudas con tu compra? Las atiende el soporte de\u00a0Fourvenues.',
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
      phone: { town: 'Murcia y alrededores', name: 'RRPP Jose', label: '+34\u00a0629\u00a0913\u00a0696', href: 'tel:+34629913696' }, // ronda 40: el número no se parte
    },
  },

  // Ronda 28 (Vicente): el mapa del final. La dirección va en `event`.
  arrive: {
    heading: 'Cómo llegar',
    pin: 'Carpa Festera',
    link: 'Abrir en Google Maps',
    linkNote: 'el Salón Social de Navares; se abre en otra pestaña',
    bus: { text: 'Autobuses de ida y vuelta: WhatsApp', href: BUS_URL, note: 'grupo de los autobuses; se abre en otra pestaña' },
  },

  footer: {
    instagram: { label: '@fiestasnavares', href: 'https://www.instagram.com/fiestasnavares/', prefix: 'Instagram' },
    facebook: { label: 'Fiestas Navares', href: 'https://www.facebook.com/fiestas.navares/', prefix: 'Facebook' },
    credit: {
      text: 'Desarrollado por', name: 'Vicente Marín', href: 'https://www.instagram.com/01vicente01/', and: 'y',
      studio: { name: 'Kigumi Software', domain: 'kigumisoftware.com', href: 'https://kigumisoftware.com/' },
    },
    small: '© 2027 Navares Winter Fest. Todos los derechos reservados.',
    // Ni cookies ni almacenamiento. La medición (src/engine/medicion.ts) cuenta visitas y clics sin guardar nada.
    cookies: 'Esta web no usa cookies.',
    top: 'Volver arriba',
  },

  mobileBar: { label: 'Comprar entradas' },
  ambient: { label: 'Pausar nieve y luces', pause: 'Pausar nieve y luces', resume: 'Reanudar nieve y luces' },

  notFound: {
    title: 'Esta página se ha derretido',
    metaTitle: 'Página no encontrada · Navares Winter Fest',
    description: 'Esta dirección no existe. Vuelve al inicio del Navares Winter Fest, el sábado 9 de enero de 2027 en la Carpa Festera de Navares.',
    // Ronda 40: la hora no se separa de «las», ni el día de su mes, ni «Carpa» de «Festera» (el texto es el mismo).
    text: 'La fiesta es el sábado 9\u00a0de\u00a0enero, desde las\u00a019:30, en la Carpa\u00a0Festera.',
    back: 'Volver al inicio',
  },

  skip: 'Saltar al contenido',
} as const;

// La cuenta atrás vive en ./cuenta.ts (lo único que llega al navegador).
export const cuentaEstatica = `9 ene · ${site.thaw.time}`;
