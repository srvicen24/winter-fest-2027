// Engine core (awwwards engine.md), reducido a lo que usa esta web: una página más el 404, con
// transición entre las dos (ClientRouter de Astro; el adaptador es src/engine/astro.ts), sin
// pantalla de carga y sin el módulo GL del motor (la nieve es un lienzo propio en
// src/motion/nieve.ts, en el mismo reloj).
//   boot(setup)          una vez, al cargar: setup → init de página → intro
//   leave() → cleanup()  antes de que el router cambie el DOM (leave corre mientras se pide la página)
//   enter()              con el DOM nuevo en su sitio: init de página → transición de entrada
//   onPage(fn)           fn corre dentro de un gsap.context en cada página; devuelve su limpieza
import { gsap } from 'gsap';
import { initScroll, startScroll, stopScroll, syncScroll } from './scroll';
import { initRefresh, refresh } from './refresh';
import { initReveals } from './reveal';
import { playEnter, playLeave } from './transition';
import { prefersReducedMotion } from './env';

export { setTransition } from './transition';
export { onRefresh, refresh } from './refresh';
export { alPasar } from './disparo';
export { bloqueaScroll, cambiaPagina, onScroll, scrollState, scrollToTarget, stopScroll, startScroll } from './scroll';
export { ease, CRACK, enLibre, isTouch, isMobile, prefersReducedMotion } from './env';

/** `paso`: a esta página se ha llegado por navegación interna (no es la primera carga). */
export type PageFn = (page: { intro: gsap.core.Timeline; path: string; paso: boolean }) => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;
let paso = false;

/** Run fn on every page load (and now, if a page is ready). Returns an unsubscribe. */
export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => { pageFns.delete(fn); };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: location.pathname, paso });
    if (typeof c === 'function') cleanups.push(c);
  });
}

// Flags on <html>.
export function syncFlags() {
  const h = document.documentElement.classList;
  h.add('js', 'is-booted');
  h.toggle('motion', !prefersReducedMotion());
}

function initPage() {
  syncFlags();
  ctx = gsap.context(() => {
    // Al llegar por navegación interna no se repite la entrada: la transición ya es la entrada.
    const titulares = initReveals(document, { sinIntro: paso });
    intro = titulares.intro;
    cleanups.push(titulares.deshace);
  });
  ready = true;
  pageFns.forEach(runPageFn);
  if (!paso) gsap.delayedCall(0, refresh);
}

/** First load. `setup` runs once on the client after scroll init and before the page:
 *  register the driver modules there. */
export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  initScroll();
  initRefresh();
  setup?.();
  initPage();
  // Sin pantalla de carga: la intro espera a la tipografía, como mucho 1,2 s. El scroll no
  // espera a nada: no hay loader que tapar, así que la página se puede mover desde el primer
  // momento (antes Lenis quedaba parado, con overflow: clip, hasta que llegaban las fuentes).
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  refresh(); // con la tipografía puesta, las alturas ya son las definitivas
  document.documentElement.classList.add('is-loaded');
  intro?.play();
}

/** Tear down the current page: reverts every tween, disparo and split. */
export function cleanup() {
  if (!ready) return;
  ready = false;
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
}

/** La salida: empieza a apuntar el scroll (la página sigue moviéndose; ronda 26) y lanza la transición
 *  de salida (acaba con la pantalla tapada). */
export async function leave() {
  stopScroll();
  await playLeave();
}

/** La página nueva ya está en el DOM. El router ya ha puesto el scroll (arriba, en el ancla o
 *  donde estaba al volver atrás), pero lo ha hecho antes de que el driver midiera: `coloca` lo
 *  repite con las medidas puestas, y Lenis se pone al día con lo que haya quedado. */
export async function enter({ coloca }: { coloca?: () => void } = {}) {
  if (!booted) return;
  cleanup(); // no hace nada si el adaptador ya limpió
  paso = true;
  initPage();
  refresh();
  coloca?.();
  syncScroll();
  // El scroll vuelve en cuanto la página nueva está en su sitio: la transición de entrada corre
  // por encima, pero no retiene la página (antes Lenis seguía parado hasta que la entrada acababa,
  // de 1,5 a 2,2 s después del clic).
  startScroll({ aplica: Boolean(coloca) });
  await playEnter();
}
