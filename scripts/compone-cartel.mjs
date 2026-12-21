// Compone el plano de fotos de la portada (el "reparto" del cartel) a partir de las capas de la
// dirección A, «La corona de hielo»: el cielo generado (sin personas) y los cuatro recortes reales
// en tratamiento frío. Sigue la receta de montaje de `.shots/codex/cartel/produccion/LEEME.md`
// ("Si se reconstruye por capas"), con dos diferencias decididas en la ronda 8:
//   - la isla NO va impresa: en la página es un elemento aparte (flota en reposo y es la que viaja
//     al deshielo), así que no puede quedar una copia pegada al cielo;
//   - solo se compone la franja de fotos (el resto del cartel es noche lisa y va en CSS), y la de
//     escritorio sale más ancha que la referencia (1980 de 1440, para pantallas apaisadas) y al doble de resolución.
// Los retratos solo se escalan y se colocan: ninguna cara se genera, se rellena ni se retoca.
//
//   node scripts/compone-cartel.mjs            escribe src/assets/cartel/reparto-{ancho,alto}.webp
//
// Las capas de origen no se versionan (están en .shots/, como el material de los presskits):
// este script queda como constancia del montaje y para rehacerlo si cambian.
import sharp from 'sharp';
import path from 'node:path';

const ORIGEN = path.resolve('.shots/codex/cartel/produccion');
const DESTINO = path.resolve('src/assets/cartel');
const NOCHE = '#031127';

const svg = (w, h, cuerpo) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${cuerpo}</svg>`);
/** Un velo de noche en vertical: de la opacidad `a` en y0 a `b` en y1 (px del lienzo). */
const velo = (w, h, y0, y1, a, b, id = 'v') => svg(w, h,
  `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y0}" x2="0" y2="${y1}"><stop offset="0" stop-color="${NOCHE}" stop-opacity="${a}"/><stop offset="1" stop-color="${NOCHE}" stop-opacity="${b}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${id})"/>`);

/** Un retrato: el lienzo cuadrado entero (con su margen transparente), por centro, arriba y ancho. */
async function retrato(slug, cx, top, ancho, S, ox = 0) {
  const lado = Math.round(ancho * S);
  const input = await sharp(path.join(ORIGEN, `${slug}-frio.png`)).resize(lado, lado, { kernel: 'lanczos3' }).png().toBuffer();
  return { input, left: Math.round((ox + cx - ancho / 2) * S), top: Math.round(top * S) };
}
/** Recorta lo que una capa se sale del lienzo (sharp no admite capas que desbordan). */
async function dentro(capa, W, H) {
  const meta = await sharp(capa.input).metadata();
  const l = Math.max(0, -capa.left), t = Math.max(0, -capa.top);
  const w = Math.min(meta.width - l, W - Math.max(0, capa.left)), h = Math.min(meta.height - t, H - Math.max(0, capa.top));
  if (l === 0 && t === 0 && w === meta.width && h === meta.height) return capa;
  return { input: await sharp(capa.input).extract({ left: l, top: t, width: w, height: h }).toBuffer(), left: Math.max(0, capa.left), top: Math.max(0, capa.top) };
}
const montar = async (base, capas, W, H) => sharp(base).composite(await Promise.all(capas.map((c) => dentro(c, W, H)))).png().toBuffer();

// Ronda 16: el entorno trae hibiscos helados y esquirlas en los dos bordes, y se leían como adorno
// de plantilla. Se quitan del CIELO antes de poner los retratos (nunca sobre el reparto montado:
// Javi Boss y Rosee M pisan esas zonas y no se toca una cara). Cada borde se rellena con el cielo
// limpio de su lado, reflejado en espejo desde el límite (L o R, en px del lienzo), con un fundido
// de `f` px en la costura, y se apaga hacia fuera (`apaga`, hacia la noche).
async function limpia(buf, W, H, L, R, f, apaga) {
  const data = await sharp(buf).removeAlpha().raw().toBuffer();
  const out = Buffer.from(data);
  const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const noche = [3, 17, 39];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let src = -1, w = 0, borde = 0;
    if (x < L + f) { src = Math.min(W - 1, 2 * L - x); w = 1 - ss(L - f, L + f, x); borde = ss(L, 0, x); }
    else if (x > R - f) { src = Math.max(0, 2 * R - x); w = ss(R - f, R + f, x); borde = ss(R, W - 1, x); }
    if (src < 0) continue;
    const i = 3 * (y * W + x), j = 3 * (y * W + src);
    for (let k = 0; k < 3; k++) {
      const v = data[i + k] * (1 - w) + data[j + k] * w;
      out[i + k] = Math.round(v + (noche[k] - v) * apaga * borde);
    }
  }
  return sharp(out, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer();
}

// ESCRITORIO. Referencia 1440 × 900; el lienzo lleva 270 más por lado (1980, para cubrir hasta 2,2:1)
// y los 470 px de arriba. Posiciones de LEEME, "Escritorio · 1440 × 900".
async function ancho() {
  const S = 2, OX = 270, W = 1980 * S, H = 470 * S;
  const sucio = await sharp(path.join(ORIGEN, 'entorno-horizontal.jpg')).resize(W, 1114 * S, { fit: 'cover' }).extract({ left: 0, top: 0, width: W, height: H }).png().toBuffer();
  const cielo = await limpia(sucio, W, H, Math.round(.222 * W), Math.round(.742 * W), 60, .35);
  const capas = [
    { input: velo(W, H, 0, 170 * S, 0.94, 0, 'a'), left: 0, top: 0 },
    await retrato('javi-boss', 245, 119, 418, S, OX),
    await retrato('dany-bpm', 499, 60, 462, S, OX),
    await retrato('di-carlo', 954, 55, 462, S, OX),
    await retrato('rosee-m', 1176, 118, 420, S, OX),
    { input: velo(W, H, 297 * S, 446 * S, 0, 1, 'b'), left: 0, top: 0 },
  ];
  const out = await montar(cielo, capas, W, H);
  await sharp(out).webp({ quality: 93, effort: 6 }).toFile(path.join(DESTINO, 'reparto-ancho.webp'));
  return { W, H };
}

// MÓVIL. Referencia 390 × 844; se componen los 400 px de arriba, al triple. Posiciones de LEEME,
// "Móvil · 390 × 844": primera pareja, fundido, el tramo de cielo repetido detrás de la segunda
// (para que no quede un borde recto bajo la primera), segunda pareja y fundido final.
async function alto() {
  const S = 3, W = 390 * S, H = 400 * S;
  const sucioEntero = await sharp(path.join(ORIGEN, 'entorno-vertical.jpg')).resize(W, 844 * S, { fit: 'cover' }).png().toBuffer();
  const entero = await limpia(sucioEntero, W, 844 * S, Math.round(.31 * W), Math.round(.69 * W), 36, .45);
  const cielo = await sharp(entero).extract({ left: 0, top: 0, width: W, height: H }).png().toBuffer();
  const primera = await montar(cielo, [
    { input: velo(W, H, 0, 103 * S, 0.94, 0, 'a'), left: 0, top: 0 },
    await retrato('javi-boss', 110, 52, 218, S),
    await retrato('dany-bpm', 275, 45, 218, S),
    { input: velo(W, H, 151 * S, 204 * S, 0, 1, 'b'), left: 0, top: 0 },
  ], W, H);
  // El tramo de cielo de y = 119 a 328, repetido en y = 202 a 411: opacidad 0 → 85 % (al 44 %) → 0.
  const th = 209 * S, vis = Math.min(th, H - 202 * S);
  const perfil = svg(W, th, `<defs><linearGradient id="p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.44" stop-color="#fff" stop-opacity="0.85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${th}" fill="url(#p)"/>`);
  const tramo = await sharp(entero).extract({ left: 0, top: 119 * S, width: W, height: th }).ensureAlpha().composite([{ input: perfil, blend: 'dest-in' }]).png().toBuffer();
  const tramoVisto = await sharp(tramo).extract({ left: 0, top: 0, width: W, height: vis }).toBuffer();
  const out = await montar(primera, [
    { input: tramoVisto, left: 0, top: 202 * S },
    await retrato('di-carlo', 94, 218, 208, S),
    await retrato('rosee-m', 293, 223, 211, S),
    { input: velo(W, H, 317 * S, 388 * S, 0, 1, 'c'), left: 0, top: 0 },
  ], W, H);
  await sharp(out).webp({ quality: 93, effort: 6 }).toFile(path.join(DESTINO, 'reparto-alto.webp'));
  return { W, H };
}

const [a, b] = await Promise.all([ancho(), alto()]);
console.log(`reparto-ancho.webp ${a.W}×${a.H} · reparto-alto.webp ${b.W}×${b.H}`);
