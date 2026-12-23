// Movimiento global: corre una vez en el cliente, antes de iniciar la página.
import { gsap } from 'gsap';
import { onPage, prefersReducedMotion } from '../engine';
import { startIdle } from './idle';
import { startLona } from './lona';
import { lineup } from './lineup';
import { startMenu } from './menu';
import { startUI } from './ui';
import { startPaso } from './paso';
import { startCalienta } from './calienta';

// Ronda 39: lo de debajo de la portada espera (Base.astro y site.css, «espera») hasta que la portada tiene lo suyo: este
// código, que ya ha llegado si esto corre, la foto del reparto y las letras. Entonces se suelta, sin esperar a load: la
// carpa empieza a bajar cuanto antes y está lista a la vez que antes. Si esto no llega a correr, sueltan load y el
// primer gesto (Base.astro).
function sueltaEspera() {
  const raiz = document.documentElement;
  if (!raiz.classList.contains('espera')) return;
  const foto = document.querySelector<HTMLImageElement>('.cartel__foto img');
  const llega = !foto || foto.complete ? Promise.resolve() : new Promise<void>((listo) => {
    foto.addEventListener('load', () => listo(), { once: true });
    foto.addEventListener('error', () => listo(), { once: true });
  });
  Promise.all([llega, document.fonts?.ready]).then(() => raiz.classList.remove('espera'), () => raiz.classList.remove('espera'));
}

export function setupMotion() {
  sueltaEspera();
  startIdle();
  startLona();
  onPage(lineup); // solo pone clases: el encendido es CSS
  startUI();
  startMenu();
  startPaso();
  startCalienta();
  // La nieve llega cuando la portada ya ha cargado (evento load), después del primer pintado y
  // con el hilo libre: su script se baja aparte y no le quita ancho de banda a la imagen de la portada,
  // que es el LCP, ni retrasa el primer pintado con la compilación del shader. La espera va en
  // el reloj de GSAP (delayedCall), sin rAF propio.
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (prefersReducedMotion() || connection?.saveData) return;
  const libre = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
  const nieve = () => libre(() => { import('./nieve').then((m) => m.startNieve()); });
  const trasPintar = (fn: () => void) => {
    if (performance.getEntriesByName('first-contentful-paint').length || !('PerformanceObserver' in window)) { fn(); return; }
    const po = new PerformanceObserver((lista) => {
      if (!lista.getEntriesByName('first-contentful-paint').length) return;
      po.disconnect(); fn();
    });
    try { po.observe({ type: 'paint', buffered: true }); } catch { fn(); }
  };
  // Ronda 23: 1,2 s tras el primer pintado, no 0,4. En un navegador recién abierto la GPU pasa los
  // dos primeros segundos compilando sus programas (el primer pintado y el precalentado de la lona o
  // del 404), y crear el contexto WebGL es una llamada que espera a la GPU: costaba 89-197 ms en una
  // sola tarea; a partir de 1,2 s, 11-14 ms (GPU real, en frío).
  const arranca = () => trasPintar(() => gsap.delayedCall(1.2, nieve));
  if (document.readyState === 'complete') arranca();
  else addEventListener('load', arranca, { once: true });
}
