#!/usr/bin/env node
// Los logos de los cuatro en la portada (ronda 37).
//   node scripts/prepara-logos.mjs
// Entra: la silueta oficial de cada logo, blanca sobre transparente (src/assets/dj/logos/<slug>.png,
// sacadas de los presskits; son marcas de personas: no se redibujan ni se deforman).
// Sale:
// - src/data/logos.ts: el contorno de cada silueta como trazo SVG (va en línea en la portada: se pinta
//   con el primer fotograma, como el texto, sin petición) y sus medidas en em del nombre que sustituye.
// - src/assets/dj/logos/halo-<slug>.webp: el halo de noche de los nombres, ya desenfocado (va en CSS;
//   pesa menos de 4 kB y Vite lo mete en la hoja).
// El trazo no es un dibujo nuevo: es la curva de nivel del 50 % del alfa (marching squares, con el
// corte interpolado dentro de cada píxel), simplificada con una tolerancia de 0,45 px sobre 2000 de
// ancho (menos de 0,06 px en pantalla). Al acabar se pinta el SVG y se compara con el original.
// Lo único que se toca: Rosée M va sin el emblema (su logo es vertical: emblema encima del nombre) y
// se le quita el escalón del JPEG de 900 px del que viene (desenfoque leve del alfa y vuelta a un
// borde limpio en el 50 %: el contorno no se mueve).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const at = (...p) => path.join(root, ...p);
const EM = 46.5;          // cuerpo de los nombres del cartel en la mesa de 1440
const TOL = 0.45;         // tolerancia del trazo, en px del original
// ancho: ancho del logo en la mesa de 1440 (los cuatro, con la misma mancha a ojo: ver DESIGN.md).
// banda: centro de la banda de letras, en px del original (lo que se alinea con el centro de las mayúsculas).
// eje: dónde cae el centro del logotipo (sin el emblema) en el ancho del logo; en el teléfono va bajo la cara.
const LOGOS = [
  { slug: 'javi-boss', ancho: 198, banda: 232, eje: 0.62 },
  { slug: 'dany-bpm', ancho: 196, banda: 206.5, eje: 0.5 },
  { slug: 'di-carlo', ancho: 220, banda: 176, eje: 0.6 },
  { slug: 'rosee-m', ancho: 182, banda: 1185, eje: 0.5, filas: [890, 1371], suaviza: true },
];

// Curva de nivel del 50 % (marching squares). Devuelve polígonos cerrados en px del original.
function contornos(a, W, H) {
  const T = 127.5, w = W + 2, h = H + 2; // un píxel de borde a cero: todos los contornos cierran
  const v = (x, y) => (x < 1 || y < 1 || x > W || y > H ? 0 : a[(y - 1) * W + (x - 1)]);
  // Cada punto vive en una arista de la rejilla: horizontal (x,y)-(x+1,y) o vertical (x,y)-(x,y+1).
  const idH = (x, y) => (y * w + x) * 2, idV = (x, y) => (y * w + x) * 2 + 1;
  const punto = (id) => {
    const c = id >> 1, x = c % w, y = (c - x) / w;
    if (id & 1) { const p = v(x, y), q = v(x, y + 1); return [x - 0.5, y - 0.5 + (T - p) / (q - p)]; }
    const p = v(x, y), q = v(x + 1, y); return [x - 0.5 + (T - p) / (q - p), y - 0.5];
  };
  const vecinos = new Map();
  const une = (p, q) => { for (const [m, n] of [[p, q], [q, p]]) { const l = vecinos.get(m); if (l) l.push(n); else vecinos.set(m, [n]); } };
  for (let y = 0; y < h - 1; y++) for (let x = 0; x < w - 1; x++) {
    const tl = v(x, y) > T, tr = v(x + 1, y) > T, br = v(x + 1, y + 1) > T, bl = v(x, y + 1) > T;
    const k = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);
    if (k === 0 || k === 15) continue;
    const t = idH(x, y), b = idH(x, y + 1), l = idV(x, y), r = idV(x + 1, y);
    const centro = (v(x, y) + v(x + 1, y) + v(x + 1, y + 1) + v(x, y + 1)) / 4 > T;
    switch (k) {
      case 1: case 14: une(l, b); break;
      case 2: case 13: une(b, r); break;
      case 3: case 12: une(l, r); break;
      case 4: case 11: une(t, r); break;
      case 6: case 9: une(t, b); break;
      case 7: case 8: une(l, t); break;
      case 5: if (centro) { une(l, t); une(b, r); } else { une(l, b); une(t, r); } break;
      case 10: if (centro) { une(l, b); une(t, r); } else { une(l, t); une(b, r); } break;
    }
  }
  const visto = new Set(), sale = [];
  for (const ini of vecinos.keys()) {
    if (visto.has(ini)) continue;
    const lazo = []; let ant = -1, act = ini;
    while (act !== undefined && !visto.has(act)) {
      visto.add(act); lazo.push(punto(act));
      const l = vecinos.get(act); const sig = l.find((n) => n !== ant && !visto.has(n));
      ant = act; act = sig;
    }
    if (lazo.length > 2) sale.push(lazo);
  }
  return sale;
}
// Douglas-Peucker sobre un polígono cerrado: se parte por sus dos puntos más alejados.
function simplifica(p, tol) {
  const dp = (pts) => {
    const guarda = new Uint8Array(pts.length); guarda[0] = guarda[pts.length - 1] = 1;
    const pila = [[0, pts.length - 1]];
    while (pila.length) {
      const [i, j] = pila.pop(); const [ax, ay] = pts[i], [bx, by] = pts[j];
      const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy) || 1; let max = 0, k = -1;
      for (let n = i + 1; n < j; n++) { const d = Math.abs((pts[n][0] - ax) * dy - (pts[n][1] - ay) * dx) / L; if (d > max) { max = d; k = n; } }
      if (max > tol) { guarda[k] = 1; pila.push([i, k], [k, j]); }
    }
    return pts.filter((_, n) => guarda[n]);
  };
  let far = 0, d0 = 0;
  for (let n = 1; n < p.length; n++) { const d = Math.hypot(p[n][0] - p[0][0], p[n][1] - p[0][1]); if (d > d0) { d0 = d; far = n; } }
  const a = dp(p.slice(0, far + 1)), b = dp([...p.slice(far), p[0]]);
  return [...a.slice(0, -1), ...b.slice(0, -1)];
}
const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const [x, y] = p[i], [u, w] = p[(i + 1) % p.length]; s += x * w - u * y; } return Math.abs(s) / 2; };

const datos = {}; const informe = [];
for (const L of LOGOS) {
  const fuente = at('src/assets/dj/logos', `${L.slug}.png`);
  const meta = await sharp(fuente).metadata();
  let W = meta.width, H = meta.height, y0 = 0;
  let img = sharp(fuente).ensureAlpha().extractChannel(3);
  if (L.filas) { y0 = L.filas[0]; H = L.filas[1] - y0 + 1; img = img.extract({ left: 0, top: y0, width: W, height: H }); }
  let alfa = await img.raw().toBuffer();
  const tintaAntes = alfa.reduce((s, x) => s + x, 0) / 255;
  if (L.suaviza) {
    const b = await sharp(alfa, { raw: { width: W, height: H, channels: 1 } }).blur(2.6).extractChannel(0).raw().toBuffer();
    alfa = Buffer.from(b.map((x) => Math.max(0, Math.min(255, (x - 127.5) * 2.2 + 127.5))));
  }
  const tinta = alfa.reduce((s, x) => s + x, 0) / 255;
  // El trazo, en décimas de px del original: enteros cortos y relativos.
  const lazos = contornos(alfa, W, H).filter((p) => area(p) > 6).map((p) => simplifica(p, TOL)).filter((p) => p.length > 2);
  let d = '', puntos = 0;
  for (const p of lazos) {
    const q = p.map(([x, y]) => [Math.round(x), Math.round(y)]).filter((c, i, l) => i === 0 || c[0] !== l[i - 1][0] || c[1] !== l[i - 1][1]);
    puntos += q.length;
    d += `M${q[0][0]} ${q[0][1]}l` + q.slice(1).map(([x, y], i) => `${x - q[i][0]} ${y - q[i][1]}`).join(' ').replace(/ -/g, '-') + 'z';
  }
  // Comprobación: se pinta el trazo al tamaño del original y se compara con su alfa.
  const svg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path fill="#fff" fill-rule="evenodd" d="${d}"/></svg>`);
  const pintado = await sharp(svg).ensureAlpha().extractChannel(3).raw().toBuffer();
  let dif = 0, distintos = 0, tintaSvg = 0;
  for (let i = 0; i < W * H; i++) { const e = Math.abs(pintado[i] - alfa[i]); dif += e; if (e > 127) distintos++; tintaSvg += pintado[i]; }
  // El halo de los nombres (text-shadow 0 .04em .5em rgb(3 17 39 / .7)) y una sombra de contacto para el trazo fino.
  const f = L.ancho / W, sigma = (0.25 * EM) / f, sigma2 = (0.07 * EM) / f, P = Math.ceil(sigma * 2.6);
  const CW = W + 2 * P, CH = H + 2 * P, base = Buffer.alloc(CW * CH), baja = Math.round((0.04 * EM) / f);
  for (let y = 0; y < H; y++) alfa.copy(base, (y + P + baja) * CW + P, y * W, y * W + W);
  const lienzo = () => sharp(base, { raw: { width: CW, height: CH, channels: 1 } });
  const h1 = await lienzo().blur(sigma).extractChannel(0).raw().toBuffer(), h2 = await lienzo().blur(sigma2).extractChannel(0).raw().toBuffer();
  const rgba = Buffer.alloc(CW * CH * 4);
  for (let i = 0; i < CW * CH; i++) { rgba[i * 4] = 3; rgba[i * 4 + 1] = 17; rgba[i * 4 + 2] = 39; rgba[i * 4 + 3] = Math.round(255 * (1 - (1 - 0.7 * h1[i] / 255) * (1 - 0.8 * h2[i] / 255))); }
  const halo = at('src/assets/dj/logos', `halo-${L.slug}.webp`);
  await sharp(rgba, { raw: { width: CW, height: CH, channels: 4 } }).resize({ width: 112 }).webp({ quality: 50, alphaQuality: 60, effort: 6 }).toFile(halo);
  const n = (x) => +x.toFixed(4);
  datos[L.slug] = { caja: [W, H], d, w: n((W * f) / EM), h: n((H * f) / EM), bajo: n(((H - (L.banda - y0)) * f) / EM), halo: n((P * f) / EM), eje: L.eje };
  informe.push(`${L.slug.padEnd(10)} ${W}×${H} · ${lazos.length} lazos, ${puntos} puntos, ${(d.length / 1024).toFixed(1)} kB · mesa ${L.ancho}×${(H * f).toFixed(1)} · mancha ${(tinta * f * f).toFixed(0)} px²`
    + ` · fidelidad: diferencia media ${(dif / (W * H) / 2.55).toFixed(2)} %, píxeles en desacuerdo ${(100 * distintos / (W * H)).toFixed(3)} %, tinta ${(100 * (tintaSvg / 255 / tinta - 1)).toFixed(2)} %`
    + (L.suaviza ? ` · suavizado: tinta ${(100 * (tinta / tintaAntes - 1)).toFixed(2)} %` : '') + ` · halo ${(fs.statSync(halo).size / 1024).toFixed(1)} kB`);
}
const ts = `// Generado por scripts/prepara-logos.mjs a partir de src/assets/dj/logos/<slug>.png. No se edita a mano.
// caja: la del trazo, en px de la silueta oficial. d: su contorno (va en línea en Portada.astro).
// En em del nombre del cartel, a escala 1: w × h (el logo), bajo (del centro de su banda de letras a su pie)
// y halo (el margen del halo alrededor). eje: dónde cae el centro del logotipo en el ancho del logo.
export interface Logo { caja: [number, number]; d: string; w: number; h: number; bajo: number; halo: number; eje: number }
export const logos: Record<string, Logo> = ${JSON.stringify(datos, null, 1)};
`;
fs.writeFileSync(at('src/data/logos.ts'), ts);
console.log(informe.join('\n'));
console.log(`src/data/logos.ts: ${(ts.length / 1024).toFixed(1)} kB`);
