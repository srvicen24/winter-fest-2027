// Movimiento global: corre una vez en el cliente, antes de iniciar la página.
import { startIdle } from './idle';
import { startDeshielo } from './deshielo';
import { startUI } from './ui';

export function setupMotion() {
  startIdle();
  startDeshielo();
  startUI();
  // La nieve llega después del primer pintado: OGL se carga aparte y no frena la portada.
  const later = (fn: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
  later(() => { import('./nieve').then((m) => m.startNieve()); });
}
