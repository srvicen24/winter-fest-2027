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
import { ease, isTouch, prefersReducedMotion } from './env';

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
  // Ronda 28: el inicio es el píxel 0, no la caja de la portada: con movimiento la portada es sticky (lona.css) y,
  // bajada la página, su caja ya no está arriba del todo. La marca y «Volver arriba» se quedaban en la carpa (y = 378 a
  // 1440 × 900, 359 a 390 × 844; p28-inicio).
  const destino = target.id === 'inicio' ? 0 : target;
  const teclado = e.detail === 0;
  const desde = antes;
  requestAnimationFrame(() => {
    if (!lenis) return;
    // Con el teclado (Intro sobre el enlace, el salto al contenido) no hay viaje: llega al momento.
    // Ronda 28: el salto del navegador ya ha movido la página y Lenis puede no saberlo todavía; suma la caja del ancla
    // a su scroll viejo y acababa en 0 (Intro en #entradas a 1440 × 900: 11 de 12; p28-intro). Primero se pone al día.
    if (teclado) { lenis.scrollTo(window.scrollY, { immediate: true, force: true }); return void scrollToTarget(destino, true); }
    if (Math.abs(window.scrollY - desde) > 1) {
      window.scrollTo({ top: desde, behavior: 'instant' });
      lenis.scrollTo(desde, { immediate: true, force: true });
    }
    scrollToTarget(destino);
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
/** Ronda 29: la página quieta mientras el menú del teléfono está abierto. `html.menu-abierto` (site.css) la corta también
 *  sin Lenis (movimiento reducido). */
export const bloqueaScroll = (v: boolean) => { if (v) lenis?.stop(); else lenis?.start(); };
// Ronda 24: el cambio de página para el scroll unos 140 ms (de la salida a la página nueva en su sitio). Lo
// que el visitante baje en ese rato, con la rueda o con el dedo, no se pierde: se apunta y, en cuanto la
// página nueva está colocada, Lenis lo recorre como si llegara en ese momento. Los oyentes son pasivos y solo
// están puestos mientras el scroll está parado; no mueven nada por sí mismos.
let pendiente = 0;
let dedo: number | null = null;
let conDedo = false; // con el dedo se aplica de golpe: el dedo sigue en la pantalla y manda el scroll nativo
const anotaRueda = (e: WheelEvent) => { pendiente += e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1); };
// Ronda 27: el dedo que se pone durante el cambio se sigue en su propio nodo (el que tocó) hasta que se levanta.
// Ese nodo sale del documento con el cambio de DOM y sus touchmove ya no llegan a window: se perdía lo que el
// dedo recorría después (a 390, 180 de 300 px). Mientras el scroll está parado se apunta; cuando la página nueva
// ya está colocada (scrollVivo), cada movimiento la mueve en el acto, sin impulso al soltar.
let gesto: EventTarget | null = null;
let scrollVivo = true;
let tocaTodo = false; // el gesto va con touch-action: none (pantalla táctil): lo mueve mueveDedo
const mueveDedo = (e: TouchEvent) => {
  const y = e.touches[0]?.clientY;
  if (y === undefined) return;
  if (dedo !== null) {
    const d = dedo - y;
    conDedo = true;
    if (scrollVivo) { if (tocaTodo && lenis) lenis.scrollTo(lenis.scroll + d, { immediate: true, force: true }); }
    else pendiente += d;
  }
  dedo = y;
};
const sueltaDedo = () => {
  gesto?.removeEventListener('touchmove', mueveDedo as EventListener);
  gesto?.removeEventListener('touchend', sueltaDedo);
  gesto?.removeEventListener('touchcancel', sueltaDedo);
  gesto = null;
};
const anotaToque = (e: TouchEvent) => {
  sueltaDedo();
  dedo = e.touches[0]?.clientY ?? null;
  gesto = e.target;
  gesto?.addEventListener('touchmove', mueveDedo as EventListener, { passive: true });
  gesto?.addEventListener('touchend', sueltaDedo, { passive: true });
  gesto?.addEventListener('touchcancel', sueltaDedo, { passive: true });
};
const oyentes = (pon: boolean) => {
  const f = (pon ? window.addEventListener : window.removeEventListener).bind(window);
  f('wheel', anotaRueda as EventListener, { passive: true });
  f('touchstart', anotaToque as EventListener, { passive: true });
};
// Ronda 26: la página que se va ya no se para con Lenis. La rueda la mueve desde el primer fotograma, por debajo
// del telón (una capa aparte); antes se retenía de 141 a 152 ms (paso-scroll). El dedo, no (ver stopScroll). Lo que
// se mueve hasta el cambio de DOM se apunta igual y la página nueva lo recorre al llegar, como si el gesto
// empezara en ella.
export const stopScroll = () => {
  if (!lenis) return;
  window.removeEventListener('wheel', retieneRueda, { capture: true });
  pendiente = 0; dedo = null; conDedo = false; scrollVivo = false;
  sueltaDedo();
  // En una pantalla táctil Lenis sí se para desde el clic, como en la ronda 25: si el dedo movía la página que se
  // va, el impulso del gesto cruzaba el cambio de DOM y seguía en la nueva (a 390, un arrastre de 300 px acababa
  // entre 2.500 y 2.800 px, 10 de 10 veces). Un overflow: clip en el documento, puesto en el clic o en el toque,
  // no cortaba ese impulso; lenis.stop() sí (6 de 6 a 300 px). Lo que el dedo apunta se recorre al llegar.
  // Ronda 27: y touch-action: none en el documento. Un dedo que se pone mientras el hilo principal está ocupado
  // con el cambio no espera a Lenis (Chrome empieza el scroll por su cuenta) y su impulso cruzaba 2 de cada 10
  // veces; con touch-action el compositor no desplaza la página con ese dedo en todo el gesto (lo mueve
  // mueveDedo). El siguiente dedo, ya sin touch-action, va con el scroll nativo de siempre.
  tocaTodo = isTouch();
  if (tocaTodo) { lenis.stop(); document.documentElement.style.setProperty('touch-action', 'none'); }
  oyentes(true);
};
// Ronda 28: entre el cambio de DOM y el arranque de la página nueva (dos vueltas del reloj) la rueda se sigue
// apuntando, y Lenis no la ve: aún tiene las medidas de la página vieja (la 404 no tiene recorrido) y syncScroll
// cortaba su viaje. Una rueda de 400 px en ese hueco acababa en 206 o en 0 (p28-rueda-hueco).
const retieneRueda = (e: WheelEvent) => {
  if (e.ctrlKey) return; // el zoom del panel táctil
  e.preventDefault();
  e.stopImmediatePropagation();
  anotaRueda(e);
};
/** El cambio de DOM: la rueda pasa a retenerse hasta que la página nueva arranca, y se corta el viaje de
 *  Lenis en curso, para que no siga hacia un destino de la página vieja cuando el router ponga el scroll. */
export const cambiaPagina = () => {
  if (!lenis) return;
  oyentes(false);
  window.addEventListener('wheel', retieneRueda, { capture: true, passive: false });
  // Parado (pantalla táctil) no hay viaje que cortar: se deja como en la ronda 25.
  if (!lenis.isStopped) lenis.scrollTo(lenis.scroll, { immediate: true, force: true });
};
export const startScroll = ({ aplica = true }: { aplica?: boolean } = {}) => {
  if (!lenis) return;
  oyentes(false);
  window.removeEventListener('wheel', retieneRueda, { capture: true });
  document.documentElement.style.removeProperty('touch-action');
  lenis.start();
  const d = pendiente;
  pendiente = 0; scrollVivo = true;
  if (!gesto) dedo = null; // el dedo sigue puesto: desde aquí mueve la página nueva
  // Sin página nueva (no llegó y se vuelve a la de ahora), lo que apuntó la rueda ya movió esta página y no se
  // repite; lo del dedo, que no la movió, sí se recorre.
  if ((aplica || conDedo) && Math.abs(d) >= 1) lenis.scrollTo(lenis.scroll + d, conDedo ? { immediate: true, force: true } : {});
};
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
