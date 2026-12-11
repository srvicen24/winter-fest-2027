export const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isTouch = () => matchMedia('(hover: none), (pointer: coarse)').matches;
export const isMobile = () => matchMedia('(max-width: 767px)').matches;

// Vocabulario de curvas de DESIGN.md. Usa estos nombres en todas partes.
export const ease = {
  out: 'expo.out', // lo que entra
  inOut: 'power2.inOut', // lo que arrastra el scroll
  soft: 'power3.out', // interfaz pequeña
  crack: 'power4.out', // el crujido: golpe seco de 0,14 s
} as const;

export const CRACK = 0.14; // segundos
