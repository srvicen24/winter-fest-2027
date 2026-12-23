// Volver a medir. Lo llevaba ScrollTrigger (refreshInit → sus medidas → refresh); esto es lo que la página usaba
// de él, sin la librería:
//   onRefresh(fn, 'antes')   lo que cambia la maquetación antes de medir (el final de la página, src/motion/ui.ts)
//   onRefresh(fn)            lo que mide con la maquetación ya puesta
//   refresh()                ahora mismo: lo llama el motor al arrancar la página y con la tipografía cargada
// Y por su cuenta, como él: al acabar de cargar, al cambiar el tamaño de la ventana (200 ms después del último
// cambio) y al girar el teléfono. En una pantalla táctil no cuenta el cambio de alto de la barra del navegador
// (mismo ancho y menos de un cuarto del alto). Estos esperan a que el scroll pare y a que se levante el dedo:
// medir cambia el aire del pie, y no se mueve la página bajo un gesto.
import { gsap } from 'gsap';
import { isTouch } from './env';

type Fn = () => void;
const antes = new Set<Fn>(), despues = new Set<Fn>();

export function onRefresh(fn: Fn, fase: 'antes' | 'despues' = 'despues') {
  const lista = fase === 'antes' ? antes : despues;
  lista.add(fn);
  return () => { lista.delete(fn); };
}

export function refresh() {
  // Lo de «antes» puede encoger la página un momento (quita el aire del pie y lo vuelve a poner): si eso recorta
  // el scroll, vuelve a donde estaba antes de que nadie mida.
  const y = window.scrollY;
  for (const fn of [...antes]) fn();
  if (Math.abs(window.scrollY - y) > 0.5) window.scrollTo({ top: y, behavior: 'instant' });
  for (const fn of [...despues]) fn();
}

let ultimoScroll = -Infinity;
let pulsado = false;
let cola: gsap.core.Tween | undefined;
/** El motor avisa de cada movimiento del scroll (src/engine/scroll.ts). */
export const scrollVisto = () => { ultimoScroll = performance.now(); };
/** El refresh que nadie ha pedido: si la página se está moviendo o hay un dedo puesto, espera. */
function cuandoPare() {
  cola?.kill();
  cola = undefined;
  if (pulsado || performance.now() - ultimoScroll < 200) { cola = gsap.delayedCall(0.1, cuandoPare); return; }
  refresh();
}

let iniciado = false;
export function initRefresh() {
  if (iniciado) return;
  iniciado = true;
  const tactil = isTouch();
  let anchoBase = innerWidth, altoBase = innerHeight;
  let anchoOculto = innerWidth, altoOculto = innerHeight;
  const tarde = gsap.delayedCall(0.2, cuandoPare).pause();
  const cambia = () => {
    if (document.fullscreenElement) return;
    if (tactil && anchoBase === innerWidth && Math.abs(innerHeight - altoBase) <= innerHeight * 0.25) return;
    tarde.restart(true);
  };
  addEventListener('resize', cambia);
  addEventListener('load', cuandoPare);
  document.addEventListener('DOMContentLoaded', cuandoPare);
  matchMedia('(orientation: portrait)').addEventListener('change', () => { anchoBase = innerWidth; altoBase = innerHeight; cuandoPare(); });
  // Una pestaña que vuelve con otro tamaño (se cambió mientras estaba oculta).
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { anchoOculto = innerWidth; altoOculto = innerHeight; }
    else if (anchoOculto !== innerWidth || altoOculto !== innerHeight) cambia();
  });
  const baja = () => { pulsado = true; }, sube = () => { pulsado = false; };
  for (const tipo of ['pointerdown', 'touchstart', 'mousedown']) document.addEventListener(tipo, baja, { passive: true });
  for (const tipo of ['pointerup', 'touchend', 'touchcancel', 'mouseup']) document.addEventListener(tipo, sube, { passive: true });
}
