// La isla, la esquirla y el reparto se calculan en un solo sitio: el <img> y su <link rel="preload"> tienen que
// apuntar exactamente a los mismos archivos, o el navegador descarga dos.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { esquirla404, isla, reparto } from './media';

/** Portada, deshielo y 404 comparten srcset y sizes: el navegador baja un solo archivo. */
export const ISLA_SIZES = '(max-width: 767px) 100vw, 80vw';

// `original` añade el ancho del archivo de origen; la isla no lo lleva (un recorte de 2100 px pesa
// más de 500 KB en WebP y ninguna pantalla lo pide: el mayor que se pinta ronda los 1950 px físicos).
async function conjunto(src: ImageMetadata, anchos: number[], format: 'avif' | 'webp', quality: number, original = true) {
  const ws = [...anchos, ...(original ? [src.width] : [])].filter((w, i, all) => w <= src.width && all.indexOf(w) === i).sort((a, b) => a - b);
  const imgs = await Promise.all(ws.map((width) => getImage({ src, width, format, quality })));
  return { srcset: imgs.map((img, i) => `${img.src} ${ws[i]}w`).join(', '), imgs, ws };
}

let islaCache: ReturnType<typeof islaBuild> | null = null;
async function islaBuild() {
  const anchos = [640, 800, 960, 1280, 1600];
  // AVIF primero (la mitad de peso que WebP en esta ilustración); WebP para quien no lo lea.
  const [avif, webp] = await Promise.all([conjunto(isla, anchos, 'avif', 50, false), conjunto(isla, anchos, 'webp', 76, false)]);
  const medio = webp.imgs[Math.min(2, webp.imgs.length - 1)];
  return { avif: avif.srcset, webp: webp.srcset, src: medio.src };
}
export const islaSources = () => (islaCache ??= islaBuild());

// La esquirla del 404 se pinta a 125vw en el teléfono (la mitad de una isla de 250vw) y a 30vw en
// escritorio. En el teléfono se pide algo menos (80vw): es una ilustración girada y de fondo, y
// así el archivo que baja con datos lentos pesa la mitad.
// Ronda 19: en la mesa la flor sangra por la derecha y se pinta a unos 55-61vw (877 px a 1440): 60vw.
export const ESQUIRLA_SIZES = '(max-width: 767px) 80vw, 60vw';
let esquirlaCache: ReturnType<typeof esquirlaBuild> | null = null;
async function esquirlaBuild() {
  if (!esquirla404) return null;
  const anchos = [320, 480, 640, 960];
  const [avif, webp] = await Promise.all([conjunto(esquirla404.img, anchos, 'avif', 50, false), conjunto(esquirla404.img, anchos, 'webp', 76, false)]);
  return { avif: avif.srcset, webp: webp.srcset, src: webp.imgs[Math.min(1, webp.imgs.length - 1)].src, width: esquirla404.img.width, height: esquirla404.img.height, caja: esquirla404.caja };
}
export const esquirlaSources = () => (esquirlaCache ??= esquirlaBuild());

// EL REPARTO: el plano de fotos de la portada (scripts/compone-cartel.mjs). Es la imagen más
// grande del primer pantallazo y, por tanto, el LCP: un solo archivo por formato, en AVIF.
//   ancho  3960 × 940, referencia 1440 de un lienzo de 1980 (escritorio)
//   alto   1170 × 1200, referencia 390 (teléfono)
// Se pinta a 1980/1440 del ancho de la referencia, y la referencia nunca pasa del ancho de la
// pantalla: de ahí el 137.5vw.
// En la tableta de pie el montaje vertical ocupa el 80 % del ancho (site.css, "1 Portada").
export const REPARTO_SIZES = { ancho: 'min(137.5vw, 220vh)', alto: '(min-width: 768px) 80vw, 100vw' };
// Cuándo va cada composición (las mismas consultas que en site.css, "1 Portada"): la vertical en
// el teléfono y en cualquier pantalla más alta que ancha; la apaisada en el resto.
// Ronda 20: el teléfono apaisado (alto de 500 px o menos) lleva el montaje ancho, los cuatro en fila.
export const REPARTO_MEDIA = {
  alto: '(max-width: 767px) and (orientation: portrait), (max-width: 767px) and (min-height: 501px), (max-width: 559px), (max-aspect-ratio: 999/1000)',
  ancho: '(min-width: 768px) and (min-aspect-ratio: 1/1), (orientation: landscape) and (max-height: 500px) and (min-width: 560px)',
};
let repartoCache: ReturnType<typeof repartoBuild> | null = null;
async function repartoBuild() {
  if (!reparto.ancho || !reparto.alto) return null;
  const [ancho, alto, respaldo, respaldoAlto] = await Promise.all([
    conjunto(reparto.ancho, [1400, 1980, 2240, 2800], 'avif', 58),
    conjunto(reparto.alto, [585, 780, 1170], 'avif', 58),
    conjunto(reparto.ancho, [1980], 'webp', 78, false),
    // Sin AVIF (iOS 15 y anteriores) el teléfono también necesita la vertical: la ancha saldría deformada.
    conjunto(reparto.alto, [780], 'webp', 78, false),
  ]);
  return {
    ancho: { srcset: ancho.srcset, width: reparto.ancho.width, height: reparto.ancho.height },
    alto: { srcset: alto.srcset, width: reparto.alto.width, height: reparto.alto.height },
    src: respaldo.imgs[0].src,
    srcAlto: respaldoAlto.imgs[0].src,
  };
}
export const repartoSources = () => (repartoCache ??= repartoBuild());

// La isla de la portada: la misma ilustración, pequeña (un tercio del ancho del teléfono, un
// sexto en escritorio). Va aparte de la del escenario para que el primer pantallazo no espere a
// un archivo de 100vw.
export const ISLA_CHICA_SIZES = '(max-width: 767px) 34vw, 17vw';
let chicaCache: ReturnType<typeof chicaBuild> | null = null;
async function chicaBuild() {
  const anchos = [160, 240, 320, 480];
  const [avif, webp] = await Promise.all([conjunto(isla, anchos, 'avif', 52, false), conjunto(isla, anchos, 'webp', 78, false)]);
  return { avif: avif.srcset, webp: webp.srcset, src: webp.imgs[1].src };
}
export const islaChicaSources = () => (chicaCache ??= chicaBuild());
