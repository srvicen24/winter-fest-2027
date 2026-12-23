// Ronda 15: los iconos de respaldo salen del favicon.svg (la esquirla de la isla sobre la noche).
//   public/favicon-32.png        el mismo dibujo, para quien no lea SVG
//   public/apple-touch-icon.png  180 px, con aire alrededor: iOS redondea las esquinas y recorta
//   public/favicon.ico           ronda 40: el mismo dibujo a 16, 32 y 48 px. Nadie lo enlaza: es para quien pide /favicon.ico
//                                por su cuenta (daba 404). Solo este:  node scripts/iconos.mjs ico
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
// El .ico: una cabecera de 6 bytes, una entrada de 16 por tamaño y los PNG tal cual (lo admiten todos los navegadores desde Vista).
async function ico() {
  const lados = [16, 32, 48];
  const pngs = await Promise.all(lados.map((l) => sharp(Buffer.from(svg), { density: 96 * 8 }).resize(l, l).png({ compressionLevel: 9 }).toBuffer()));
  const cab = Buffer.alloc(6 + 16 * lados.length);
  cab.writeUInt16LE(0, 0); cab.writeUInt16LE(1, 2); cab.writeUInt16LE(lados.length, 4);
  let desde = cab.length;
  lados.forEach((l, i) => {
    const o = 6 + 16 * i;
    cab.writeUInt8(l, o); cab.writeUInt8(l, o + 1); cab.writeUInt8(0, o + 2); cab.writeUInt8(0, o + 3);
    cab.writeUInt16LE(1, o + 4); cab.writeUInt16LE(32, o + 6); cab.writeUInt32LE(pngs[i].length, o + 8); cab.writeUInt32LE(desde, o + 12);
    desde += pngs[i].length;
  });
  fs.writeFileSync('public/favicon.ico', Buffer.concat([cab, ...pngs]));
  console.log('public/favicon.ico', fs.statSync('public/favicon.ico').size, 'bytes');
}
if (process.argv[2] === 'ico') { await ico(); process.exit(0); }
await sharp(Buffer.from(svg), { density: 96 * 4 }).resize(32, 32).png({ compressionLevel: 9 }).toFile('public/favicon-32.png');
await sharp(Buffer.from(grande), { density: 96 * 8 }).resize(180, 180).flatten({ background: fondo }).png({ compressionLevel: 9 }).toFile('public/apple-touch-icon.png');
for (const f of ['public/favicon-32.png', 'public/apple-touch-icon.png']) console.log(f, fs.statSync(f).size, 'bytes');
await ico();
