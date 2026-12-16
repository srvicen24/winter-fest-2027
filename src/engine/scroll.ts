// Smooth scroll on ONE clock: Lenis is driven by gsap.ticker, ScrollTrigger reads Lenis.
// Reduced motion → native scroll, no Lenis.
// Qué suaviza y qué no:
//   rueda y trackpad   Lenis, lerp 0,1 (una muesca de 100 px llega al 90 % en ~0,39 s)
//   dedo               scroll nativo del teléfono (sin syncTouch): nunca se secuestra el gesto
//   teclado            nativo e inmediato
//   anclas             viaje con duración según la distancia y la curva "inOut" (abajo)
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ease, prefersReducedMotion } from './env';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
const listeners = new Set<(s: ScrollState) => void>();

export type ScrollState = { y: number; velocity: number; progress: number };
const state: ScrollState = { y: 0, velocity: 0, progress: 0 };

export function initScroll() {
  if (lenis || prefersReducedMotion()) {
    // Still publish native scroll position for the drivers.
    if (!lenis) addEventListener('scroll', nativeTick, { passive: true });
    return;
  }
  // anchors: false. Las anclas van por onAnchorClick: con `anchors: true` Lenis las recorre por
  // lerp y cruza 3500 px (el escenario del deshielo entero) en menos de medio segundo.
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, touchMultiplier: 1.2, anchors: false });
  lenis.on('scroll', (l: Lenis) => {
    state.y = l.scroll;
    state.velocity = l.velocity;
    state.progress = l.limit > 0 ? l.scroll / l.limit : 0; // Lenis reports 1 on pages that cannot scroll
    ScrollTrigger.update();
    listeners.forEach((fn) => fn(state));
  });
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', antesDelClic, true);
  document.addEventListener('click', onAnchorClick);
}

// Anclas de la misma página: menú, "Ver el line-up", la marca y "Volver arriba".
// El clic es del router de Astro (ClientRouter): lo cancela, apunta la entrada en el historial y
// salta al ancla de golpe, con lo que la URL y el punto de foco quedan como con un enlace normal y
// el botón atrás vuelve a donde estaba la página sin cambiar de documento. Aquí solo se pone el
// viaje: se apunta dónde estaba la página antes del clic (en la fase de captura, antes de que
// nadie la mueva) y, cuando todos los oyentes del clic han acabado y antes de pintar, se deshace
// el salto y Lenis lo recorre. Por eso no se mira `defaultPrevented`.
let antes = 0;
function antesDelClic() { antes = window.scrollY; }
function onAnchorClick(e: MouseEvent) {
  if (!lenis || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href]');
  if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
  const url = new URL(a.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
  const target = document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  const teclado = e.detail === 0;
  const desde = antes;
  requestAnimationFrame(() => {
    if (!lenis) return;
    // Con el teclado (Intro sobre el enlace, el salto al contenido) no hay viaje: llega al momento.
    if (teclado) return void scrollToTarget(target, true);
    if (Math.abs(window.scrollY - desde) > 1) {
      window.scrollTo({ top: desde, behavior: 'instant' });
      lenis.scrollTo(desde, { immediate: true, force: true });
    }
    scrollToTarget(target);
  });
}

function nativeTick() {
  const max = document.documentElement.scrollHeight - innerHeight;
  state.velocity = scrollY - state.y;
  state.y = scrollY;
  state.progress = max > 0 ? scrollY / max : 0;
  listeners.forEach((fn) => fn(state));
}

export const onScroll = (fn: (s: ScrollState) => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};
export const scrollState = () => state;
export const stopScroll = () => lenis?.stop();
export const startScroll = () => lenis?.start();
export function resetScroll() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else scrollTo(0, 0);
  state.y = 0;
  state.velocity = 0;
}
/** Tras un cambio de página: el router ya ha colocado el scroll de la ventana; Lenis mide la
 *  página nueva y se pone ahí, sin viaje, y los drivers reciben la posición. */
export function syncScroll() {
  const y = window.scrollY;
  if (lenis) {
    lenis.resize();
    lenis.scrollTo(y, { immediate: true, force: true });
  }
  const max = document.documentElement.scrollHeight - innerHeight;
  state.y = y;
  state.velocity = 0;
  state.progress = max > 0 ? y / max : 0;
  listeners.forEach((fn) => fn(state));
}
// El viaje de un ancla. La curva es la de DESIGN.md para lo que arrastra el scroll (power2.inOut):
// la página arranca, cruza y frena, en vez de salir disparada. La duración crece con la distancia
// y tiene tope: un salto corto no se hace largo y el más largo no pesa. La rueda o el dedo lo
// interrumpen en cualquier momento (no lleva `lock`).
const TRAVEL = { min: 0.6, max: 1.3, base: 0.45, pxPerSecond: 4000 };
const travelEase = gsap.parseEase(ease.inOut);

export function scrollToTarget(target: string | HTMLElement | number, immediate = false) {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : typeof target === 'number' ? null : target;
  if (!lenis) {
    if (typeof target === 'number') scrollTo({ top: target });
    else el?.scrollIntoView();
    return;
  }
  if (typeof target !== 'number' && !el) return;
  if (immediate) { lenis.scrollTo(el ?? target, { immediate: true, force: true }); return; }
  const distance = Math.abs(el ? el.getBoundingClientRect().top : (target as number) - lenis.scroll);
  const duration = gsap.utils.clamp(TRAVEL.min, TRAVEL.max, TRAVEL.base + distance / TRAVEL.pxPerSecond);
  lenis.scrollTo(el ?? target, { duration, easing: travelEase });
}
