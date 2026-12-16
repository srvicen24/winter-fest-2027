// Huecos de medios. Cada uno usa el archivo generado si existe y, si no, su respaldo.
// No hay que tocar nada cuando lleguen los archivos de /landing-media: basta con dejarlos
// en su ruta y volver a construir.
//   src/assets/generated/isla-recortada.png      isla del deshielo (respaldo: recorte del cartel)
//   src/assets/generated/fondo-hielo-*.jpg       fondos de sección
//   src/assets/generated/og-base.jpg             imagen para redes (respaldo: public/og.jpg)
import fs from 'node:fs';
import path from 'node:path';
import type { ImageMetadata } from 'astro';
import islaProvisional from '../assets/cartel/isla-provisional.webp';

const generated = import.meta.glob<{ default: ImageMetadata }>('../assets/generated/*.{png,jpg,jpeg,webp,avif}', { eager: true });
const pick = (name: string) => Object.entries(generated).find(([file]) => file.endsWith(`/${name}`))?.[1].default;

export const isla: ImageMetadata = pick('isla-recortada.png') ?? islaProvisional;

// La esquirla del 404: el recorte de la isla que hace `node scripts/prepara-medios.mjs esquirla`.
// Solo vale si salió de la isla que se está usando (mismo archivo, mismo peso); si la isla ha
// cambiado y el recorte no se ha rehecho, el 404 usa la isla entera, como antes.
const recortes = import.meta.glob<{ default: ImageMetadata }>('../assets/cartel/esquirla-404.webp', { eager: true });
function esquirlaValida() {
  const img = Object.values(recortes)[0]?.default;
  const ficha = path.join(process.cwd(), 'src/assets/cartel/esquirla-404.json');
  if (!img || !fs.existsSync(ficha)) return null;
  const { origen, bytes, caja } = JSON.parse(fs.readFileSync(ficha, 'utf8')) as { origen: string; bytes: number; caja: number[] };
  const usada = pick('isla-recortada.png') ? 'src/assets/generated/isla-recortada.png' : 'src/assets/cartel/isla-provisional.webp';
  const archivo = path.join(process.cwd(), usada);
  if (path.basename(usada) !== origen || !fs.existsSync(archivo) || fs.statSync(archivo).size !== bytes) return null;
  return { img, caja };
}
/** El recorte y su caja en % de la isla (x0, y0, x1, y1), o null si no hay recorte al día. */
export const esquirla404 = esquirlaValida();

export const fondos: ImageMetadata[] = Object.entries(generated)
  .filter(([file]) => /\/fondo-hielo-[^/]+$/.test(file))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, mod]) => mod.default);

export const ogBase = pick('og-base.jpg');

const djFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/dj/*.jpg', { eager: true });
export const djPhoto = (slug: string) =>
  Object.entries(djFiles).find(([file]) => file.endsWith(`/${slug}.jpg`))?.[1].default;

// El reparto de la portada: los cuatro retratos reales sobre el cielo generado, compuestos por
// scripts/compone-cartel.mjs (ancho para escritorio, alto para el teléfono).
const cartel = import.meta.glob<{ default: ImageMetadata }>('../assets/cartel/reparto-*.webp', { eager: true });
const delCartel = (name: string) => Object.entries(cartel).find(([file]) => file.endsWith(`/${name}`))?.[1].default;
export const reparto = { ancho: delCartel('reparto-ancho.webp'), alto: delCartel('reparto-alto.webp') };
