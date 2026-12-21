export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => matchMedia('(hover: none), (pointer: coarse)').matches;
export const isMobile = () => matchMedia('(max-width: 767px)').matches;
/** Ronda 20: corre fn en el primer momento libre del hilo (requestIdleCallback, con un tope), no en
 *  medio de la entrada ni del primer clic. Devuelve con qué cancelarlo. */
export function enLibre(fn: () => void, tope = 1000): () => void {
  if ('requestIdleCallback' in window) { const id = requestIdleCallback(() => fn(), { timeout: tope }); return () => cancelIdleCallback(id); }
  const id = setTimeout(fn, 200);
  return () => clearTimeout(id);
}

// Vocabulario de curvas de DESIGN.md. Usa estos nombres en todas partes.
export const ease = {
  out: 'expo.out', // lo que entra
  inOut: 'power2.inOut', // lo que arrastra el scroll
  soft: 'power3.out', // interfaz pequeña
  crack: 'power4.out', // el crujido: golpe seco de 0,14 s
} as const;

export const CRACK = 0.14; // segundos
