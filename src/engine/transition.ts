// Transición entre páginas (awwwards engine.md). El adaptador lanza leave() mientras se pide la
// página siguiente, así que la transición no añade espera. El aspecto no es el del motor: lo pone
// src/motion/paso.ts con setTransition().
// Con movimiento reducido no hay transición: el cambio es inmediato (no el fundido de 0,2 s de
// engine.md: aquí "sin animación" es sin animación).
import { prefersReducedMotion } from './env';

// Lo que devuelven: una promesa o una línea de tiempo de GSAP (que se puede esperar), o nada.
type Fin = PromiseLike<unknown> | void;
export type Transition = {
  leave: (curtain: HTMLElement) => Fin;
  enter: (curtain: HTMLElement) => Fin;
};

const nada: Transition = { leave: () => {}, enter: () => {} };
let current: Transition = nada;

export const setTransition = (t: Transition) => { current = t; };
const pick = () => (prefersReducedMotion() ? nada : current);
const curtain = () => document.getElementById('curtain') as HTMLElement;

export const playLeave = () => Promise.resolve(pick().leave(curtain()));
export const playEnter = () => Promise.resolve(pick().enter(curtain()));
