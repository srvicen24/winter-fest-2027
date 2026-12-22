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
/** Ronda 23: el mismo trazo para recortar (el cambio de retrato del line-up, src/motion/ui.ts): x en % del
 *  ancho y la separación del eje en fracción del alto de la caja (de -0,2 a 0,16). */
export const crestas = PUNTOS.map(([px, py]): [number, number] => [Math.round((px / ANCHO) * 1000) / 10, (py - ALTO / 2) / ALTO]);
export const ramas = 'M395 21 L428 4 M655 17 L640 2 M770 33 L806 52 L838 47 M1020 37 L1046 55';
/** Ronda 27: las ramas de la grieta encendida de la portada, más cortas que las de las secciones: enteras cruzaban
 *  «Francis Alarte» a 1024 × 768 y el contorno de la taquilla a 1440 × 900. En el teléfono se ve el tramo
 *  central (de ~420 a ~1020) con «Y con» en medio: ahí las ramas salen de los dos picos que quedan a sus lados. */
export const ramasPortada = {
  mesa: 'M395 21 L414 12 M655 17 L647 10 M770 33 L784 40 L797 38 M1020 37 L1038 28',
  movil: 'M540 31 L522 42 M905 24 L923 13',
};

// La grieta del cambio de página (src/motion/paso.ts): cruza la pantalla entera en diagonal. Va en
// % del ancho y del alto de la pantalla, y de ella salen el trazo de luz y el recorte de las dos
// placas en que se parte la página que se va.
const PASO: [number, number][] = [[-4, 60], [12, 53], [25, 58], [39, 47], [52, 51], [66, 42], [81, 46], [104, 36]];
const pct = (pts: [number, number][]) => `polygon(${pts.map(([px, py]) => `${px}% ${py}%`).join(', ')})`;
export const paso = {
  linea: PASO.map(([px, py], i) => `${i ? 'L' : 'M'}${px} ${py}`).join(' '),
  ramas: 'M39 47 L43 39 M66 42 L63 35 M52 51 L57 59 L61 57',
  arriba: pct([[-4, -4], [104, -4], ...[...PASO].reverse()]),
  abajo: pct([...PASO, [104, 104], [-4, 104]]),
};

// Ronda 22: las tres grietas entre secciones eran el mismo trazo. Ahora se abren cada vez más hacia la
// venta: la de después del line-up (a) apenas se quiebra, la de antes de las copas (b) es la de siempre
// y la de antes de Entradas (c) es la más abierta. Lo que cambia es cuánto se separa del eje (y = 28).
const APERTURA: Record<Variante, number> = { a: 0.55, b: 1, c: 1.45 };
// Dentro de la caja (de 1 a 55): la punta de una rama más abierta no se corta en recto contra su borde.
const abre = (v: Variante, y: number) => Math.min(55, Math.max(1, Math.round((28 + (y - 28) * APERTURA[v]) * 10) / 10));
const RAMAS: [number, number][][] = [[[395, 21], [428, 4]], [[655, 17], [640, 2]], [[770, 33], [806, 52], [838, 47]], [[1020, 37], [1046, 55]]];
const traza = (pts: [number, number][]) => pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px} ${py}`).join(' ');
/** El trazo de una variante, antes del espejo de site.css. */
export const trazoDe = (v: Variante) =>
  `${traza(PUNTOS.map(([px, py]) => [px, abre(v, py)]))} ${RAMAS.map((r) => traza(r.map(([px, py]) => [px, abre(v, py)]))).join(' ')}`;

// Las variantes son el mismo trazo en espejo (site.css: b, de lado; c, boca abajo).
const puntos = (v: Variante) =>
  PUNTOS.map(([x, y]): [number, number] => [x, abre(v, y)])
    .map(([x, y]): [number, number] => (v === 'b' ? [ANCHO - x, y] : v === 'c' ? [x, ALTO - y] : [x, y])).sort((p, q) => p[0] - q[0]);

const x = (n: number) => `calc(50% + ${n - ANCHO / 2} * var(--gs))`;

/** Ronda 28: el recorte del line-up cuando se queda fijo (site.css, .lineup--fija). La sección mide --tramo de más por
 *  abajo y lo que se ve de ella acaba en el trazo de la grieta que la sigue, que sube con la página. */
export const bordeFijo = `--borde: polygon(-5% -200px, 105% -200px, ${puntos('a').reverse().map(([px, py]) => `${x(px)} calc(100% - var(--tramo, 0px) + ${py} * var(--gs))`).join(', ')})`;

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
