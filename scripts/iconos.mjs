// Ronda 15: los iconos de respaldo salen del favicon.svg (la esquirla de la isla sobre la noche).
//   public/favicon-32.png        el mismo dibujo, para quien no lea SVG
//   public/apple-touch-icon.png  180 px, con aire alrededor: iOS redondea las esquinas y recorta
// node scripts/iconos.mjs
import fs from 'node:fs';
import { createRequire } from 'node:module';
const sharp = createRequire(process.cwd() + '/package.json')(createRequire(process.cwd() + '/package.json').resolve('sharp'));
const svg = fs.readFileSync('public/favicon.svg', 'utf8');
const fondo = svg.match(/<rect[^>]*fill="([^"]+)"/)[1];
const dibujo = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<rect[^>]*\/>/, '');
// La esquirla ocupa del 3 al 29 del lienzo de 32: en el icono grande se deja al 72 %, centrada.
const k = 0.72, d = (32 - 32 * k) / 2;
const grande = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${fondo}"/><g transform="translate(${d} ${d}) scale(${k})">${dibujo}</g></svg>`;
await sharp(Buffer.from(svg), { density: 96 * 4 }).resize(32, 32).png({ compressionLevel: 9 }).toFile('public/favicon-32.png');
await sharp(Buffer.from(grande), { density: 96 * 8 }).resize(180, 180).flatten({ background: fondo }).png({ compressionLevel: 9 }).toFile('public/apple-touch-icon.png');
for (const f of ['public/favicon-32.png', 'public/apple-touch-icon.png']) console.log(f, fs.statSync(f).size, 'bytes');
