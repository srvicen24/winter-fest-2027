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

export function setupMotion() {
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
