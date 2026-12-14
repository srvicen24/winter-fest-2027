// Las imágenes que pueden ser el LCP (la isla de la portada y del 404, o la imagen fija generada
// de la portada) se calculan en un solo sitio: el <img> y su <link rel="preload"> tienen que
// apuntar exactamente a los mismos archivos, o el navegador descarga dos.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { esquirla404, isla, poster } from './media';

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
export const ESQUIRLA_SIZES = '(max-width: 767px) 80vw, 30vw';
let esquirlaCache: ReturnType<typeof esquirlaBuild> | null = null;
async function esquirlaBuild() {
  if (!esquirla404) return null;
  const anchos = [320, 480, 640, 960];
  const [avif, webp] = await Promise.all([conjunto(esquirla404.img, anchos, 'avif', 50, false), conjunto(esquirla404.img, anchos, 'webp', 76, false)]);
  return { avif: avif.srcset, webp: webp.srcset, src: webp.imgs[Math.min(1, webp.imgs.length - 1)].src, width: esquirla404.img.width, height: esquirla404.img.height, caja: esquirla404.caja };
}
export const esquirlaSources = () => (esquirlaCache ??= esquirlaBuild());

let posterCache: ReturnType<typeof posterBuild> | null = null;
async function posterBuild() {
  const ancha = poster.wide ?? poster.tall;
  if (!ancha) return null;
  const wide = await conjunto(ancha, [768, 1280, 1920], 'webp', 72);
  // En el móvil la imagen fija vertical sustituye a la horizontal, en anchos de teléfono.
  const tall = poster.tall && poster.wide ? await conjunto(poster.tall, [540, 780, 1080], 'webp', 72) : null;
  return {
    wide: { srcset: wide.srcset, src: wide.imgs[wide.imgs.length - 1].src, width: ancha.width, height: ancha.height },
    tall: tall ? { srcset: tall.srcset } : null,
  };
}
export const posterSources = () => (posterCache ??= posterBuild());
