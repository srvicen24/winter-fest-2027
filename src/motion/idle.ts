// La entrada de reposo (awwwards motion.md, "Idle state"): t en segundos; x e y en -0.5..0.5,
// con retardo. Publica números y no mueve nada: lo que significan lo decide el driver.
import { gsap } from 'gsap';
import { onScroll, prefersReducedMotion, isTouch } from '../engine';

export const idle = { t: 0, x: 0, y: 0, paused: false };

export function startIdle() {
  if (prefersReducedMotion()) return; // en reposo total: la isla se queda quieta
  const touch = isTouch();
  const aim = { x: 0, y: 0 };
  if (touch) onScroll(({ velocity }) => { aim.y = gsap.utils.clamp(-0.5, 0.5, velocity / 40); });
  else addEventListener('pointermove', (e) => { aim.x = e.clientX / innerWidth - 0.5; aim.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  gsap.ticker.add((_, delta) => {
    if (idle.paused || document.hidden) return;
    const r = gsap.ticker.deltaRatio(); // misma sensación a 60 y a 120 Hz
    if (touch) aim.y *= Math.pow(0.9, r); // la velocidad vuelve al reposo
    const k = 1 - Math.pow(0.95, r);
    idle.t += Math.min(delta, 64) / 1000;
    idle.x += (aim.x - idle.x) * k; idle.y += (aim.y - idle.y) * k;
  });
}
