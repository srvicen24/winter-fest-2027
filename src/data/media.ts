// Huecos de medios. Cada uno usa el archivo generado si existe y, si no, su respaldo.
// No hay que tocar nada cuando lleguen los archivos de /landing-media: basta con dejarlos
// en su ruta y volver a construir.
//   src/assets/generated/isla-recortada.png      isla del deshielo (respaldo: recorte del cartel)
//   src/assets/generated/hero-poster-16x9.jpg    imagen fija de la portada, escritorio
//   src/assets/generated/hero-poster-9x16.jpg    imagen fija de la portada, móvil
//   src/assets/generated/fondo-hielo-*.jpg       fondos de sección
//   src/assets/generated/og-base.jpg             imagen para redes (respaldo: public/og.jpg)
//   public/video/hero-loop-16x9.mp4, hero-loop-9x16.mp4   bucle de la portada
import fs from 'node:fs';
import path from 'node:path';
import type { ImageMetadata } from 'astro';
import islaProvisional from '../assets/cartel/isla-provisional.webp';

const generated = import.meta.glob<{ default: ImageMetadata }>('../assets/generated/*.{png,jpg,jpeg,webp,avif}', { eager: true });
const pick = (name: string) => Object.entries(generated).find(([file]) => file.endsWith(`/${name}`))?.[1].default;
const inPublic = (file: string) => (fs.existsSync(path.join(process.cwd(), 'public', file)) ? `/${file}` : null);

export const isla: ImageMetadata = pick('isla-recortada.png') ?? islaProvisional;

export const poster = {
  wide: pick('hero-poster-16x9.jpg'),
  tall: pick('hero-poster-9x16.jpg'),
};

export const video = {
  wide: inPublic('video/hero-loop-16x9.mp4'),
  tall: inPublic('video/hero-loop-9x16.mp4'),
};

export const fondos: ImageMetadata[] = Object.entries(generated)
  .filter(([file]) => /\/fondo-hielo-[^/]+$/.test(file))
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, mod]) => mod.default);

export const ogBase = pick('og-base.jpg');

const djFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/dj/*.jpg', { eager: true });
export const djPhoto = (slug: string) =>
  Object.entries(djFiles).find(([file]) => file.endsWith(`/${slug}.jpg`))?.[1].default;
