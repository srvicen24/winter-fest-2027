// Disparos de una vez: `fn` corre cuando el borde de arriba de `el` pasa una línea de la pantalla (su % del alto)
// al bajar, o desde el principio si la página ya está más abajo (al recargar a media página, al saltar a un ancla).
// Es lo que hacía un ScrollTrigger con `start: 'top N%'` y `once`, con sus mismas cuentas:
//   - el punto se mide en cada refresh (src/engine/refresh.ts) y se compara con el scroll, así que un salto que
//     cruza el elemento entero también lo dispara (un IntersectionObserver no lo vería);
//   - dispara cuando el scroll pasa del punto, no al llegar justo a él;
//   - `tope` (el clamp() de ScrollTrigger): un punto que caería antes del principio se pone al principio, y uno
//     al que la página no llega (el final del pie), en el último píxel del scroll.
import { onRefresh } from './refresh';
import { onScroll } from './scroll';

type Disparo = { el: Element; linea: number; tope: boolean; fn: () => void; desde: number };
const pendientes = new Set<Disparo>();

function mide(d: Disparo) {
  let desde = Math.round(d.el.getBoundingClientRect().top + window.scrollY - (innerHeight * d.linea) / 100);
  if (d.tope) {
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    if (desde < 0) desde = 0;
    if (desde >= max) desde = max - 1;
  }
  d.desde = desde;
}
function comprueba() {
  if (!pendientes.size) return;
  const y = window.scrollY;
  for (const d of [...pendientes]) if (y > d.desde) { pendientes.delete(d); d.fn(); }
}

let enMarcha = false;
let primera = false;
/** Devuelve con qué quitar el disparo si aún no ha saltado. */
export function alPasar(el: Element, linea: number, fn: () => void, { tope = false } = {}) {
  if (!enMarcha) {
    enMarcha = true;
    onRefresh(() => { pendientes.forEach(mide); comprueba(); });
    onScroll(comprueba);
  }
  const d: Disparo = { el, linea, tope, fn, desde: Infinity };
  mide(d);
  pendientes.add(d);
  // Los que ya están pasados saltan enseguida, con todos los de la página ya apuntados.
  if (!primera) { primera = true; queueMicrotask(() => { primera = false; comprueba(); }); }
  return () => { pendientes.delete(d); };
}
