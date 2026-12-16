// Movimiento global: corre una vez en el cliente, antes de iniciar la página.
import { prefersReducedMotion } from '../engine';
import { startIdle } from './idle';
import { startDeshielo } from './deshielo';
import { startUI } from './ui';
import { startPaso } from './paso';

export function setupMotion() {
  startIdle();
  startDeshielo();
  startUI();
  startPaso();
  // La nieve llega cuando la portada ya ha cargado (evento load) y el hilo está libre: OGL se
  // baja aparte y no le quita ancho de banda a la imagen de la portada, que es el LCP.
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (prefersReducedMotion() || connection?.saveData) return;
  const idle = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
  const nieve = () => idle(() => { import('./nieve').then((m) => m.startNieve()); });
  if (document.readyState === 'complete') nieve();
  else addEventListener('load', nieve, { once: true });
}
