// Ronda 15: la tela de los paños, dibujada pliegue a pliegue a más del doble de lo que se ve.
// Antes los paños salían de remuestrear la foto de la sala a 650 × 625 y se veían bloques de
// 8 a 16 px. Aquí cada píxel se calcula: una superficie de pliegues (más rectos arriba, donde la
// lona cuelga del mástil, y con vaivén abajo), sombreada con una luz que llega desde el centro de
// la carpa. Sin ruido ni compresión que pixele: el grano de la trama lo pone lona.css encima.
// node scripts/tela-lona.mjs   → src/assets/lona/tela-{izq,der}-{d,m}.webp
import sharp from 'sharp';

const out = 'src/assets/lona/';
const ss = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mezcla = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const OSCURO = [2, 7, 18], CUERPO = [11, 36, 76], LUZ = [70, 118, 176], AMBAR = [255, 138, 61];

function tela(W, H, pliegues, semilla, izq) {
  const buf = Buffer.alloc(W * H * 3);
  const r = (k) => { const x = Math.sin(semilla * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const fase = [r(1), r(2), r(3), r(4)].map((v) => v * Math.PI * 2);
  // Altura de la superficie en (u, v): u de 0 (borde de fuera) a 1 (borde del cierre).
  const altura = (u, v) => {
    const vaiven = (.2 + .8 * v) * (.011 * Math.sin(2 * Math.PI * (.9 * v + .5 * u) + fase[0])
      + .005 * Math.sin(2 * Math.PI * (2.1 * v - 1.3 * u) + fase[1]));
    // Arriba los pliegues van más juntos (la lona recogida en el mástil) y abajo se abren.
    const n = pliegues * (1.18 - .3 * v);
    const t = 2 * Math.PI * n * (u + vaiven);
    const amp = .72 + .28 * Math.sin(2 * Math.PI * u * pliegues * .31 + fase[2]);
    return amp * (Math.sin(t) + .26 * Math.sin(2 * t + .9)) + .06 * Math.sin(2 * Math.PI * pliegues * 2.4 * u + 1.4 * v + fase[3]);
  };
  const lx = .5, lz = .87; // la luz entra desde el lado del cierre (el centro de la carpa)
  const e = .5 / W;
  for (let y = 0; y < H; y++) {
    const v = y / (H - 1);
    for (let x = 0; x < W; x++) {
      const u = (izq ? x : W - 1 - x) / (W - 1);
      const h = altura(u, v);
      // Pendiente normalizada por la frecuencia del pliegue (de -1,3 a 1,3, más o menos).
      const dh = (altura(u + e, v) - altura(u - e, v)) / (2 * e) / (2 * Math.PI * pliegues);
      const nx = -dh * (izq ? 1 : -1) * 1.1, nz = 1, nl = Math.hypot(nx, nz);
      const difusa = Math.max(0, (nx * lx + nz * lz) / nl);
      const hueco = .5 + .5 * ss(-1.25, 1.1, h);
      let luz = (.12 + .88 * Math.pow(difusa, 2.2)) * hueco;
      luz *= .5 + .5 * ss(0, .2, v); // recogida en el mástil, en sombra
      luz *= .82 + .18 * ss(.0, .7, u); // hacia el cierre llega más luz de dentro
      let c = luz < .45 ? mezcla(OSCURO, CUERPO, luz / .45) : mezcla(CUERPO, LUZ, (luz - .45) / .55);
      c = mezcla(c, AMBAR, .16 * ss(.72, 1, v) * difusa * ss(.3, 1, u));
      const i = 3 * (y * W + x);
      // Medio nivel de tramado para que los degradados largos no se vean en escalones.
      const d = ((x * 7 + y * 13) % 5) / 5 - .4;
      for (let k = 0; k < 3; k++) buf[i + k] = Math.max(0, Math.min(255, Math.round(c[k] + d)));
    }
  }
  return sharp(buf, { raw: { width: W, height: H, channels: 3 } });
}

for (const [nombre, W, H, pliegues] of [['d', 1920, 1680, 8], ['m', 640, 1720, 3.6]]) {
  for (const [lado, semilla, izq] of [['izq', 3, true], ['der', 11, false]]) {
    await tela(W, H, pliegues, semilla, izq).webp({ quality: 90, smartSubsample: true }).toFile(`${out}tela-${lado}-${nombre}.webp`);
    console.log(`tela-${lado}-${nombre}.webp`, W, H);
  }
}
