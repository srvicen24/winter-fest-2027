#!/usr/bin/env node
// Prepara los medios que la página usa a partir del material en bruto.
//   pnpm fotos
// - Fotos de los DJs: de material/dj/ (no se versiona) a src/assets/dj/ (sí), 1280x1600, JPEG.
// - Isla provisional: recorte del cartel con máscara suave, mientras no exista
//   src/assets/generated/isla-recortada.png (la página la cambia sola cuando aparezca).
// - Imagen para redes provisional: public/og.jpg, mientras no exista
//   src/assets/generated/og-base.jpg.
// - Esquirla del 404: el trozo de la isla que enseña esa página, recortado (un cuarto de la imagen).
//   Hay que rehacerlo si cambia la isla:  node scripts/prepara-medios.mjs esquirla
// Si falta material/dj/ (por ejemplo en Vercel), las fotos ya versionadas se quedan como están.
// Con un argumento (dj, isla, og, esquirla) hace solo ese paso.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(root, ...p);

// Recorte en fracciones de la foto ya girada: [izquierda, arriba, ancho, alto]. Salida 4:5.
const fotos = [
  { slug: 'javi-boss', src: 'material/dj/javi-boss/preskit/fotos estudio Javi Boss 10 noviembre 2021-70-Editar.jpg.JPG', crop: [0, 0, 1, 0.8333] },
  { slug: 'dany-bpm', src: 'material/dj/Dany BPM Press Kit/FOTOS/DanyBPM_2026_00043.png', crop: [0, 0, 1, 0.8333] },
  { slug: 'di-carlo', src: 'material/dj/PRESSKIT Di Carlo/Di Carlo 00.jpg', crop: [0, 0, 1, 0.9484] },
  { slug: 'rosee-m', src: 'material/dj/rosee/IMG_3038.png', crop: [0.2, 0.05, 0.62, 0.62] },
];

async function dj() {
  fs.mkdirSync(at('src/assets/dj'), { recursive: true });
  for (const f of fotos) {
    const src = at(f.src);
    if (!fs.existsSync(src)) { console.log(`falta ${f.src}: se deja src/assets/dj/${f.slug}.jpg como está`); continue; }
    const girada = await sharp(src).rotate().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = girada.info;
    const [l, t, w, h] = f.crop;
    const box = { left: Math.round(l * W), top: Math.round(t * H), width: Math.min(W, Math.round(w * W)), height: Math.min(H, Math.round(h * H)) };
    const out = at('src/assets/dj', `${f.slug}.jpg`);
    await sharp(girada.data).extract(box).resize(1280, 1600, { fit: 'cover', position: 'top' }).jpeg({ quality: 80, mozjpeg: true }).toFile(out);
    console.log(`${f.slug}.jpg`, `${Math.round(fs.statSync(out).size / 1024)} KB`);
  }
}

// La isla del cartel (1122x1402): flores arriba, losa helada debajo. El rótulo "LINE UP"
// empieza en y=672, así que el recorte acaba antes.
async function isla() {
  const cartel = at('public/cartel/cartel.jpeg');
  if (!fs.existsSync(cartel)) return console.log('falta el cartel: no se toca la isla provisional');
  const box = { left: 96, top: 262, width: 930, height: 408 };
  const { width: w, height: h } = box;
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><filter id="b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter></defs>
    <rect width="100%" height="100%" fill="#000"/>
    <g filter="url(#b)" fill="#fff">
      <ellipse cx="${w * 0.5}" cy="${h * 0.44}" rx="${w * 0.33}" ry="${h * 0.4}"/>
      <ellipse cx="${w * 0.5}" cy="${h * 0.8}" rx="${w * 0.455}" ry="${h * 0.23}"/>
      <rect x="${w * 0.1}" y="${h * 0.78}" width="${w * 0.8}" height="${h * 0.3}"/>
    </g>
    <rect y="${h - 26}" width="100%" height="26" fill="url(#f)"/>
    <defs><linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000"/></linearGradient></defs>
  </svg>`);
  const alpha = await sharp(mask).resize(w, h).extractChannel(0).raw().toBuffer();
  const rgb = await sharp(cartel).extract(box).removeAlpha().raw().toBuffer();
  const out = at('src/assets/cartel/isla-provisional.webp');
  fs.mkdirSync(path.dirname(out), { recursive: true });
  // sharp une el canal después de redimensionar: primero se une y luego se amplía.
  const unida = await sharp(rgb, { raw: { width: w, height: h, channels: 3 } })
    .joinChannel(alpha, { raw: { width: w, height: h, channels: 1 } })
    .png()
    .toBuffer();
  await sharp(unida)
    .resize(w * 2, h * 2, { kernel: 'lanczos3' })
    .webp({ quality: 88, alphaQuality: 90, effort: 5 })
    .toFile(out);
  console.log('isla-provisional.webp', `${Math.round(fs.statSync(out).size / 1024)} KB`);
}

// Imagen para redes provisional: la cabecera del cartel (rótulo e isla), 1200x630.
async function og() {
  const cartel = at('public/cartel/cartel.jpeg');
  if (!fs.existsSync(cartel)) return;
  const out = at('public/og.jpg');
  await sharp(cartel).extract({ left: 0, top: 24, width: 1122, height: 589 }).resize(1200, 630).jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log('og.jpg', `${Math.round(fs.statSync(out).size / 1024)} KB`);
}

// La esquirla del 404: esa página solo enseña un trozo de la isla (arriba a la derecha), así que
// no hace falta que el teléfono baje la isla entera. La caja, en % de la isla, es la que encierra
// el polígono de src/pages/404.astro; si no coinciden, la página vuelve a usar la isla entera.
// Al lado se guarda de qué archivo salió (y su peso): si la isla cambia y esto no se rehace, la
// página lo nota y tampoco lo usa.
const ESQUIRLA = [50, 0, 100, 52]; // x0, y0, x1, y1
async function esquirla() {
  const origen = ['src/assets/generated/isla-recortada.png', 'src/assets/cartel/isla-provisional.webp'].find((f) => fs.existsSync(at(f)));
  if (!origen) return console.log('falta la isla: no se hace la esquirla del 404');
  const { width: W, height: H } = await sharp(at(origen)).metadata();
  const [x0, y0, x1, y1] = ESQUIRLA;
  const left = Math.round(W * x0 / 100), top = Math.round(H * y0 / 100);
  const box = { left, top, width: Math.round(W * x1 / 100) - left, height: Math.round(H * y1 / 100) - top };
  const out = at('src/assets/cartel/esquirla-404.webp');
  await sharp(at(origen)).extract(box).webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(out);
  fs.writeFileSync(at('src/assets/cartel/esquirla-404.json'), `${JSON.stringify({ origen: path.basename(origen), bytes: fs.statSync(at(origen)).size, caja: ESQUIRLA }, null, 2)}\n`);
  console.log('esquirla-404.webp', `${box.width}x${box.height}`, `${Math.round(fs.statSync(out).size / 1024)} KB`);
}

const pasos = { dj, isla, og, esquirla };
const solo = process.argv[2];
if (solo && !pasos[solo]) { console.error(`paso desconocido: ${solo} (dj, isla, og, esquirla)`); process.exit(1); }
for (const [nombre, paso] of Object.entries(pasos)) if (!solo || solo === nombre) await paso();
