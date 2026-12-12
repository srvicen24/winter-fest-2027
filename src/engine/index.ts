// Engine core (awwwards engine.md), reducido a lo que usa esta web: una página más el 404,
// sin pantalla de carga, sin transiciones entre páginas y sin el módulo GL del motor
// (la nieve es un lienzo propio en src/motion/nieve.ts, en el mismo reloj).
//   boot(setup)   una vez, al cargar: setup → init de página → intro
//   onPage(fn)    fn corre dentro de un gsap.context; devuelve su limpieza
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScroll } from './scroll';
import { initReveals } from './reveal';
import { prefersReducedMotion } from './env';

export { onScroll, scrollState, scrollToTarget, stopScroll, startScroll } from './scroll';
export { ease, CRACK, isTouch, isMobile, prefersReducedMotion } from './env';

export type PageFn = (page: { intro: gsap.core.Timeline; path: string }) => void | (() => void);
const pageFns = new Set<PageFn>();
const cleanups: (() => void)[] = [];
let ctx: gsap.Context | null = null;
let intro: gsap.core.Timeline | null = null;
let ready = false;
let booted = false;

/** Run fn on every page load (and now, if a page is ready). Returns an unsubscribe. */
export function onPage(fn: PageFn) {
  pageFns.add(fn);
  if (ready) runPageFn(fn);
  return () => { pageFns.delete(fn); };
}

function runPageFn(fn: PageFn) {
  ctx?.add(() => {
    const c = fn({ intro: intro!, path: location.pathname });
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
    intro = initReveals(document);
  });
  ready = true;
  pageFns.forEach(runPageFn);
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

/** First load. `setup` runs once on the client after scroll init and before the page:
 *  register the driver modules there. */
export async function boot(setup?: () => void) {
  if (booted) return;
  booted = true;
  syncFlags();
  initScroll();
  setup?.();
  initPage();
  // Sin pantalla de carga: la intro espera a la tipografía, como mucho 1,2 s. El scroll no
  // espera a nada: no hay loader que tapar, así que la página se puede mover desde el primer
  // momento (antes Lenis quedaba parado, con overflow: clip, hasta que llegaban las fuentes).
  await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]);
  ScrollTrigger.refresh(); // con la tipografía puesta, las alturas ya son las definitivas
  document.documentElement.classList.add('is-loaded');
  intro?.play();
}

/** Tear down the current page: reverts every tween, ScrollTrigger and split. */
export function cleanup() {
  if (!ready) return;
  ready = false;
  cleanups.splice(0).forEach((c) => c());
  ctx?.revert();
  ctx = null;
}
