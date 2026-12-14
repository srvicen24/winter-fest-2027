// La grieta entre secciones, en un solo sitio: el trazo que dibuja Grieta.astro y el borde con el
// que se recortan los fondos de hielo que llegan hasta ella (Barra.astro, Entradas.astro).
// El dibujo vive en una caja de 1440 × 56 que se escala con el alto del corte (--grieta, en
// global.css) y se centra: en el móvil se ve el tramo central con los mismos ángulos.
export type Variante = 'a' | 'b' | 'c';

const ANCHO = 1440;
const ALTO = 56;
const PUNTOS: [number, number][] = [
  [-20, 30], [150, 27], [262, 35], [395, 21], [540, 31], [655, 17],
  [770, 33], [905, 24], [1020, 37], [1168, 25], [1300, 33], [1460, 22],
];

export const caja = `0 0 ${ANCHO} ${ALTO}`;
export const linea = PUNTOS.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
export const ramas = 'M395 21 L428 4 M655 17 L640 2 M770 33 L806 52 L838 47 M1020 37 L1046 55';

// Las variantes son el mismo trazo en espejo (site.css: b, de lado; c, boca abajo).
const puntos = (v: Variante) =>
  PUNTOS.map(([x, y]): [number, number] => (v === 'b' ? [ANCHO - x, y] : v === 'c' ? [x, ALTO - y] : [x, y])).sort((p, q) => p[0] - q[0]);

const x = (n: number) => `calc(50% + ${n - ANCHO / 2} * var(--gs))`;

/** El `style` de un fondo que llega hasta la grieta de arriba, la de abajo o las dos: sube o baja
 *  el alto del corte y se recorta por el trazo. Sin grieta en un lado, ese borde queda recto. */
export function hastaLaGrieta({ arriba, abajo }: { arriba?: Variante; abajo?: Variante }): string {
  const sube = arriba ? puntos(arriba).map(([px, py]) => `${x(px)} calc(${py} * var(--gs))`) : ['0 0', '100% 0'];
  const baja = abajo ? puntos(abajo).reverse().map(([px, py]) => `${x(px)} calc(100% - ${ALTO - py} * var(--gs))`) : ['100% 100%', '0 100%'];
  return [
    arriba && '--sube: var(--grieta)',
    abajo && '--baja: var(--grieta)',
    `clip-path: polygon(${[...sube, ...baja].join(', ')})`,
  ].filter(Boolean).join('; ');
}
