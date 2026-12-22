// Adaptador de Astro (awwwards astro.md), con ClientRouter: la portada y el 404 se cambian sin
// recargar y la transición es del motor (src/engine/transition.ts; el aspecto, src/motion/paso.ts).
// La salida corre a la vez que se pide la página nueva: la transición no añade espera.
//   astro:before-preparation  leave() junto a la descarga
//   astro:before-swap         cleanup() de la página que se va; sus marcas de <html> pasan a la nueva
//   astro:after-swap          syncFlags()
//   astro:page-load           enter(): init de la página nueva y transición de entrada
import { gsap } from 'gsap';
import { boot, cambiaPagina, cleanup, enter, leave, syncFlags } from './index';

let navigating = false;
let volviendo = false; // atrás o adelante: el scroll vuelve a donde estaba
let destino = 0; // donde el router dejó el scroll al cambiar el DOM
let turno = 0; // cada llegada de página: la que arranca en el fotograma siguiente es la última
let vigia = 0; // si la página nueva no llega, la de ahora no se queda parada
// A los 2 s sin página nueva se deja de esperar: el telón se ha quitado (src/motion/paso.ts lo
// recoge a los 1,9 s) y el scroll vuelve. Si la página llega después, entra sin transición, como
// una navegación normal.
const ESPERA_MAX = 2000; // ms

// Astro coloca el scroll dentro del cambio de DOM, antes de que el driver del deshielo mida (el
// aire bajo la fecha mueve el line-up y todo lo que viene detrás). Con las medidas ya puestas se
// repite: al volver atrás, donde estaba la página (el router guarda esa posición por su cuenta, no
// en history.state: se lee la que acaba de poner); con ancla (/#lineup desde el 404), en su destino.
function coloca() {
  if (volviendo) return void scrollTo({ top: destino, behavior: 'instant' });
  if (!location.hash) return;
  document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}

export function start(setup?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    navigating = true;
    volviendo = e.navigationType === 'traverse';
    const load = e.loader;
    // leave() apunta el scroll y deja el telón puesto: si la página nueva no llega (la petición
    // falla o se queda colgada, la navegación se cancela y no viene otra), se vuelve a entrar en
    // la que hay: el telón se abre y Lenis arranca. `navigating` sigue puesto, así que si la
    // página llega más tarde entra igual, solo que sin transición.
    const retoma = () => { window.clearTimeout(vigia); void enter(); };
    window.clearTimeout(vigia);
    vigia = window.setTimeout(retoma, ESPERA_MAX);
    e.loader = async () => {
      try { await Promise.all([leave(), load()]); }
      catch (err) { retoma(); throw err; }
    };
  });
  document.addEventListener('astro:before-swap', (e) => {
    cambiaPagina();
    cleanup();
    // Astro sustituye los atributos de <html> por los del documento nuevo, que llega sin clases
    // (las pone el script de la cabecera, que no se vuelve a ejecutar). Las de ahora viajan con él:
    // así la página nueva se maqueta desde el primer momento con movimiento y con Lenis, y el
    // scroll que coloca el router cae donde debe. `de-paso` marca que se llegó por navegación
    // interna (la portada no repite su entrada con máscara). `lenis-stopped` no viaja: cierra el
    // scroll del documento (overflow: clip) y el router no podría colocarlo.
    const nuevas = e.newDocument.documentElement.classList;
    document.documentElement.classList.forEach((c) => { if (c !== 'lenis-stopped') nuevas.add(c); });
    nuevas.add('de-paso');
    // El cambio lo dibuja el motor, no la View Transition nativa con la que el router envuelve el
    // swap donde existe (<html transition:animate="none">). Si el navegador la aborta (cambia el
    // tamaño de la ventana a mitad, por ejemplo), el DOM se cambia igual: que su `ready` rechazada
    // no llegue a la consola como error sin capturar.
    e.viewTransition?.ready?.catch(() => {});
    // El telón ya cubre la página. Liberar la instantánea del navegador permite
    // que el enlace persistente siga recibiendo el puntero durante el cambio.
    e.viewTransition?.skipTransition?.();
  });
  document.addEventListener('astro:after-swap', () => {
    syncFlags();
    // Leer el scroll obliga a maquetar ya la página nueva entera (unos 50 ms en frío, dentro del
    // mismo fotograma que el cambio de DOM): solo hace falta al volver atrás.
    if (volviendo) destino = window.scrollY;
  });
  document.addEventListener('astro:page-load', () => {
    window.clearTimeout(vigia);
    if (!navigating) return void boot(setup); // primera carga (boot no repite)
    navigating = false;
    // Ronda 16: la página nueva arranca en el fotograma siguiente al del cambio de DOM. Con las
    // placas cerradas no se ve la diferencia, y así el cambio (DOM y maquetación) y el arranque
    // (medidas, ScrollTrigger, el driver de la lona) no caen en un mismo fotograma: en frío
    // sumaban de 100 a 150 ms seguidos sin pintar. Si llega otra navegación antes, no arranca.
    // Ronda 17: dos vueltas del reloj, no una. Con delayedCall(0) el arranque caía en el fotograma
    // pegado al del cambio y el hueco entre dos fotogramas pintados sumaba los dos (de 106 a 138 ms en
    // la mesa). Con un fotograma pintado en medio, cada hueco es el de uno solo.
    const esta = ++turno;
    let vueltas = 0;
    const arranca = () => {
      if (++vueltas < 2) return;
      gsap.ticker.remove(arranca);
      if (esta === turno && !navigating) void enter({ coloca });
    };
    gsap.ticker.add(arranca);
  });
  // Los scripts de módulo corren después de analizar el HTML: arranca ya, sin esperar al primer
  // astro:page-load.
  boot(setup);
}
