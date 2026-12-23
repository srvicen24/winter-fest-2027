// La nieve de «El día» (rondas 34 y 35): dibuja las imágenes de src/assets/nieve/. node scripts/nieve-dia.mjs
// Sin generadores ni fotos: un campo de alturas (dunas, grano y las cifras hundidas) con dos luces, el sol bajo de la tarde por
// la izquierda y la luz cian de la noche, que sale de dentro de las 19:30 y de debajo de la tecla de los autobuses. Las cifras y las
// teclas van en piezas aparte, con el borde deshecho, para que su sitio lo ponga la maquetación.
import { mkdir, readFile, stat } from 'node:fs/promises';
import { chromium } from 'playwright';
import sharp from 'sharp';

const OUT = 'src/assets/nieve';
await mkdir(OUT, { recursive: true });
const entre = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const suave = (a, b, x) => { x = entre((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const azar = (x, y, s) => { let n = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
const celda = (x, y, s) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j;
  const a = u * u * u * (u * (u * 6 - 15) + 10), b = v * v * v * (v * (v * 6 - 15) + 10);
  const p = azar(i, j, s), q = azar(i + 1, j, s), r = azar(i, j + 1, s), t = azar(i + 1, j + 1, s);
  return p + (q - p) * a + (r - p) * b + (p - q - r + t) * a * b;
};
const ruido = (x, y, s, octavas) => { let f = 0, a = .5; for (let k = 0; k < octavas; k++) { f += a * (celda(x, y, s + k) - .5); x = x * 2.03 + 17.1; y = y * 2.01 + 9.7; a *= .5; } return f; };
function desenfoca(src, W, H, r) {
  const a = Float32Array.from(src), b = new Float32Array(W * H), k = 1 / (2 * r + 1);
  for (let n = 0; n < 3; n++) {
    for (let y = 0; y < H; y++) { let s = 0; for (let x = -r; x <= r; x++) s += a[y * W + entre(x, 0, W - 1)]; for (let x = 0; x < W; x++) { b[y * W + x] = s * k; s += a[y * W + Math.min(W - 1, x + r + 1)] - a[y * W + Math.max(0, x - r)]; } }
    for (let x = 0; x < W; x++) { let s = 0; for (let y = -r; y <= r; y++) s += b[entre(y, 0, H - 1) * W + x]; for (let y = 0; y < H; y++) { a[y * W + x] = s * k; s += b[Math.min(H - 1, y + r + 1) * W + x] - b[Math.max(0, y - r) * W + x]; } }
  }
  return a;
}
// La sombra arrojada: se camina hacia la luz y se mira si algo la tapa.
function sombra(h, W, H, lx, ly, pendiente, pasos) {
  const o = new Float32Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let m = -9;
    for (let i = 1; i <= pasos; i++) { const X = Math.round(x + lx * i * 2), Y = Math.round(y + ly * i * 2); if (X < 0 || Y < 0 || X >= W || Y >= H) break; const d = h[Y * W + X] - h[y * W + x] - pendiente * i * 2; if (d > m) m = d; }
    o[y * W + x] = 1 - suave(-.6, 1.6, m);
  }
  return o;
}
const luz = (h, W, H, x, y, L) => {
  const gx = (h[y * W + Math.min(W - 1, x + 1)] - h[y * W + Math.max(0, x - 1)]) / 2, gy = (h[Math.min(H - 1, y + 1) * W + x] - h[Math.max(0, y - 1) * W + x]) / 2;
  return Math.max(0, (-gx * L[0] - gy * L[1] + L[2]) / Math.hypot(gx, gy, 1));
};
const unidad = (v) => { const m = Math.hypot(...v); return v.map((x) => x / m); };
const SOL = unidad([-.80, -.50, .36]), LUNA = unidad([.80, -.42, .46]);

/** noche(u, v, x, y): 0 de día, 1 de noche. mascara: lo hundido. funde: el borde que se deshace. limpia(u, v): cuánto se alisa la
 *  nieve (detrás del texto). encendida: la luz de dentro. */
async function nieve(W, H, { noche, mascara, funde, limpia, encendida }) {
  const h = new Float32Array(W * H), hondo = new Float32Array(W * H);
  if (mascara) {
    const roto = new Float32Array(W * H); // el canto, desmigado
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) roto[y * W + x] = mascara[entre(Math.round(y + ruido(x / 9, y / 9, 25, 3) * 9), 0, H - 1) * W + entre(Math.round(x + ruido(x / 9, y / 9, 5, 3) * 9), 0, W - 1)];
    const a = desenfoca(roto, W, H, 2), b = desenfoca(roto, W, H, 11);
    for (let i = 0; i < h.length; i++) { hondo[i] = suave(.3, .75, a[i]); h[i] = -42 * hondo[i] + 9 * b[i] * (1 - hondo[i]); }
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, l = limpia(x / W, y / H);
    h[i] += ruido(x / 520, y / 210, 3, 2) * (mascara ? 0 : 92 * (1 - .68 * l)) + ruido(x / 90, y / 44, 12, 3) * 8 * (1 - .35 * hondo[i]) * (1 - .45 * l) + ruido(x / 12, y / 10, 22, 3) * (1.5 + 1.2 * hondo[i]) + (azar(x, y, 3) - .5) * .25;
  }
  const s1 = sombra(h, W, H, SOL[0], SOL[1], .30, mascara ? 60 : 34), s2 = sombra(h, W, H, LUNA[0], LUNA[1], .5, mascara ? 40 : 26);
  const media = desenfoca(h, W, H, 14), halo = mascara && desenfoca(hondo, W, H, 17), dentro = mascara && desenfoca(hondo, W, H, 7);
  const canales = funde ? 4 : 3, o = Buffer.alloc(W * H * canales);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, hoyo = hondo[i], ao = entre(1 + (h[i] - media[i]) / 34, .45, 1.12), t = noche(x / W, y / H, x, y);
    const d1 = luz(h, W, H, x, y, SOL) * s1[i], d2 = luz(h, W, H, x, y, LUNA) * s2[i], brillo = azar(x >> 1, y >> 1, 77) > .9985 ? .5 : 0;
    const pared = mascara ? suave(.75, .25, dentro[Math.min(H - 1, y + 13) * W + Math.min(W - 1, x + 11)]) : 0;
    const fondo = .6 + .6 * ao + ruido(x / 26, y / 26, 61, 4) * .9;
    const L = !encendida ? 0 : hoyo * (.66 + .36 * suave(.2, .95, dentro[i])) * (.86 + ruido(x / 26, y / 26, 61, 3) * .5) + halo[i] * .22 * (1 - hoyo) * (.5 + d2);
    const dia = [.50 * ao + 1.66 * d1, .57 * ao + 1.36 * d1, .77 * ao + .86 * d1].map((v, c) => v * (1 - hoyo) + hoyo * ([.022, .052, .150][c] * fondo + [.050, .095, .22][c] * pared));
    const osc = !encendida && mascara ? 1 - .62 * hoyo : 1;
    const nox = [(.008 * ao + .03 * d2) * osc + .30 * L, (.040 * ao + .16 * d2) * osc + .95 * L, (.112 * ao + .33 * d2) * osc + 1.12 * L];
    for (let c = 0; c < 3; c++) { let v = dia[c] * (1 - t) + nox[c] * t + brillo * (1 - hoyo) * .6 * (d1 * (1 - t) + d2 * t * .8); v /= 1 + Math.max(0, v - .72) * .55; o[i * canales + c] = 255 * entre(v) ** .92; }
    if (funde) { const m = Math.min(Math.min(x, W - 1 - x) / funde[0], Math.min(y, H - 1 - y) / funde[1]); o[i * 4 + 3] = 255 * suave(0, 1, m + ruido(x / 30, y / 30, 3, 2) * .3 * suave(0, .2, m)); }
  }
  // Se lee: el 5 % más desfavorable de la cifra contra la nieve que la rodea.
  if (mascara) {
    const lin = (v) => ((v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), Y = (i) => .2126 * lin(o[i * 4]) + .7152 * lin(o[i * 4 + 1]) + .0722 * lin(o[i * 4 + 2]), A = [], B = [];
    for (let i = 0; i < W * H; i++) { if (hondo[i] > .97) A.push(Y(i)); else if (hondo[i] < .02 && halo[i] > .03) B.push(Y(i)); }
    A.sort((p, q) => p - q); B.sort((p, q) => p - q); const en = (l, p) => l[Math.floor(l.length * p)] + .05, [osc2, cla] = en(A, .5) < en(B, .5) ? [A, B] : [B, A];
    console.log('  contraste cifra/nieve: 1 %', (en(cla, .01) / en(osc2, .99)).toFixed(1), '· 5 %', (en(cla, .05) / en(osc2, .95)).toFixed(1), '· mediana', (en(cla, .5) / en(osc2, .5)).toFixed(1));
  }
  return sharp(o, { raw: { width: W, height: H, channels: canales } });
}
async function guarda(img, nombre, ancho, quality) {
  const f = `${OUT}/${nombre}.avif`;
  await sharp(await img.png().toBuffer()).resize(ancho).avif({ quality, effort: 9 }).toFile(f);
  console.log(nombre, ((await stat(f)).size / 1024).toFixed(1), 'KB');
}

// Las cifras, con la Anton de la página: cada pieza mide lo que su tinta (823 × 336) más 90 y 80 px por lado (Dia.astro).
const anton = (await readFile('public/fonts/anton-400-normal.woff2')).toString('base64');
const b = await chromium.launch({ channel: 'chrome' });
async function cifras(texto) {
  const p = await b.newPage({ viewport: { width: 1400, height: 700 } });
  await p.setContent(`<style>@font-face{font-family:A;src:url(data:font/woff2;base64,${anton})}body{margin:0;background:#000}span{position:absolute;left:200px;top:100px;font:${330 / .86}px/1.3 A;letter-spacing:.03em;color:#fff;white-space:nowrap}</style><span>${texto}</span>`);
  await p.evaluate(() => document.fonts.load('100px A')); await p.waitForTimeout(200);
  const r = await sharp(await p.screenshot()).greyscale().trim({ background: '#000', threshold: 20 }).toBuffer({ resolveWithObject: true });
  await p.close();
  const W = r.info.width + 180, H = r.info.height + 160;
  const g = await sharp(r.data).extend({ left: 90, right: 90, top: 80, bottom: 80, background: '#000' }).greyscale().raw().toBuffer();
  return { W, H, mascara: Float32Array.from(g, (v) => v / 255) };
}
const catorce = await cifras('14:00'), diecinueve = await cifras('19:30');
await b.close();

// Las teclas: un bloque de nieve prensada, en dos piezas con la misma silueta. La cara, que se mueve al señalar y al pulsar, y el
// canto, quieto debajo (Dia.astro lo baja unos píxeles). El canto de día es nieve en sombra; el de noche es la luz.
const TW = 1040, TH = 200, TP = 64;
const silueta = Float32Array.from(await sharp(Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='${TW + 2 * TP}' height='${TH + 2 * TP}'><rect width='100%' height='100%'/><path transform='translate(${TP} ${TP})' d='M6 5L${TW - 46} 3L${TW - 4} 40L${TW - 6} ${TH - 5}L44 ${TH - 3}L4 ${TH - 38}Z' fill='#fff'/></svg>`)).greyscale().raw().toBuffer(), (v) => v / 255);
function tecla(noche, canto) {
  const W = TW + 2 * TP, H = TH + 2 * TP, roto = new Float32Array(W * H), h = new Float32Array(W * H), o = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) roto[y * W + x] = silueta[entre(Math.round(y + ruido(x / 10, y / 10, 25, 3) * 9), 0, H - 1) * W + entre(Math.round(x + ruido(x / 10, y / 10, 5, 3) * 9), 0, W - 1)];
  const m = desenfoca(roto, W, H, 1), bisel = desenfoca(roto, W, H, 5), halo = desenfoca(roto, W, H, 15);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; h[i] = 15 * suave(.35, 1, bisel[i]) + ruido(x / 80, y / 40, 12, 3) * 5 + ruido(x / 12, y / 10, 22, 3) * 1.6 + (azar(x, y, 3) - .5) * .25; }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = y * W + x, a = suave(.35, .65, m[i]), grano = 1 + ruido(x / 14, y / 9, 61, 3) * .5; let v, alfa = a;
    if (!canto) { const d = luz(h, W, H, x, y, noche ? LUNA : SOL), ao = .82 + .18 * suave(.3, .95, bisel[i]); v = noche ? [.012 * ao + .055 * d, .070 * ao + .27 * d, .19 * ao + .50 * d] : [.66 * ao + 1.62 * d, .70 * ao + 1.42 * d, .80 * ao + 1.10 * d]; }
    else if (noche) { v = [.30, .93, 1.08].map((q) => q * (grano * .5 + .5) * a + q * .9 * (1 - a)); alfa = Math.max(a, suave(0, .9, halo[i]) * .62); }
    else { v = [.14, .24, .50].map((q) => q * grano * (a + (1 - a) * .4)); alfa = Math.max(a, suave(0, 1, halo[entre(y - 5, 0, H - 1) * W + entre(x - 9, 0, W - 1)]) * .5); }
    for (let c = 0; c < 3; c++) { const q = v[c] / (1 + Math.max(0, v[c] - .72) * .55); o[i * 4 + c] = 255 * entre(q) ** .92; }
    o[i * 4 + 3] = 255 * alfa;
  }
  return sharp(o, { raw: { width: W, height: H, channels: 4 } });
}

const corte = (v, w) => suave(-w, w, v), todo = () => 1;
await guarda(await nieve(1600, 694, { noche: (u, v, x, y) => corte(u - (.685 - v * .09) + ruido(x / 333, y / 200, 41, 4) * .16, .055), limpia: (u, v) => suave(.70, .56, u) * suave(0, .2, v) }), 'fondo-mesa', 1600, 47);
await guarda(await nieve(780, 1482, { noche: (u, v, x, y) => corte(v - (.636 - u * .022) + ruido(x / 240, y / 234, 41, 4) * .06, .022), limpia: (u, v) => suave(.70, .58, v) }), 'fondo-movil', 720, 41);
await guarda(await nieve(catorce.W, catorce.H, { ...catorce, noche: () => 0, funde: [80, 70], limpia: todo }), 'hora-tapa', 760, 48);
for (const encendida of [true, false]) {
  const n = encendida ? '' : '-apagada';
  await guarda(await nieve(diecinueve.W, diecinueve.H, { ...diecinueve, noche: todo, funde: [80, 70], limpia: todo, encendida }), 'hora-fiesta' + n, 560, encendida ? 48 : 40);
}
await guarda(tecla(false, false), 'tecla-tapa', 800, 42);
await guarda(tecla(false, true), 'canto-tapa', 400, 34);
await guarda(tecla(true, false), 'tecla-bus', 800, 40);
await guarda(tecla(true, true), 'canto-bus', 400, 34);
