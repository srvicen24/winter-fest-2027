// node scripts/prepara-escarcha.mjs marcos.png cristal.png remates.png
// Originales de ImageGen, sin fotos. Los dos marcos miden juntos 1586 × 992,
// el cristal 1122 × 1402 y las dos tiras de nieve y puntas 1774 × 887.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const [marcos, cristal, remates] = process.argv.slice(2);
const destino = resolve(import.meta.dirname, '../src/assets/hielo');
mkdirSync(destino, { recursive: true });
// Suavizar las inclusiones antes de comprimir el bisel en la dirección del corte.
// Sin argumentos solo se regeneran los remates, los grabados y las máscaras de los logos.
const pixeles = marcos && await sharp(marcos).blur(1.35).raw().toBuffer();
const limitar = t => Math.max(0, Math.min(1, t));

// Las cuatro poligonales de .duotono--eN, recorridas de izquierda a derecha
// (arriba y abajo) o de arriba abajo (laterales). Coordenadas en %.
const formas = [
  [[0,5,60,0,100,9], [7,95,76,100], [5,0,95,7], [9,100,72,95,100,76]],
  [[8,0,100,6], [0,89,44,100,94,88], [0,8,27,3,89,0], [6,100,88,94]],
  [[0,0,86,4], [19,96,92,100], [0,0,68,4,96,19], [4,86,33,100,100,92]],
  [[13,3,95,0], [0,100,83,95], [3,13,23,5,100,0], [0,95,61,100,95,83]],
];
function borde(p, x) {
  const i = p.length === 6 && x > p[2] ? 2 : 0;
  return p[i+1] + (p[i+3] - p[i+1]) * (x - p[i]) / (p[i+2] - p[i]);
}

// Ajustar cada canto por separado. Comprimimos el bisel y conservamos
// la caída de los carámbanos. El segundo par usa los moldes invertidos.
const ancho = 864, alto = 1152; // foto 800 × 1000, margen 32 a los lados, 56 arriba
async function marco(n, movil) {
  const [sup, inf, izq, der] = formas[n];
  const segundo = n === 1 || n === 2;
  const buf = Buffer.alloc(ancho * alto * 4);
  for (let j = 0; j < alto; j++) {
    const y = (j - 56) / 10;
    const l = borde(izq, y), r = borde(der, y);
    for (let i = 0; i < ancho; i++) {
      const x = (i - 32) / 8;
      const t = borde(sup, x), b = borde(inf, x);
      let u = (x - l) / (r - l);
      if (n >= 2) u = 1 - u;
      const v = (y - t) / (b - t);
      const lado = Math.min(u, 1-u);
      // En móvil quedan las dos agujas mayores, más anchas y cortas.
      const k = movil ? 1.1 : 1.65;
      const d = lado * k - (k - 1) * Math.max(0, lado - .03) / .94;
      const sx = segundo ? 871 + 631 * (u < .5 ? d : 1-d) : 76 + 638 * (u < .5 ? d : 1-d);
      let sy = 70 + 772 * v;
      if (v < .5) sy += Math.min(v, .027) * 400 + Math.max(0, v-.05) * [95,310,515,50][n];
      else sy -= Math.min(1-v, .035) * 460;
      if (movil && v > .04 && v < .47) {
        sy += (v - .04) * 240;
        if (segundo ? sx < 1385 && sx > 1220 : sx > 190 && sx < 350) continue;
      }
      if (sy > (n === 0 || n === 2 ? 865 : 976) || sy < 0 || sx < (segundo ? 811 : 5) || sx > (segundo ? 1560 : 780)) continue;
      const a = 4 * (Math.round(sx) + Math.round(sy) * 1586);
      if (pixeles[a+3] < 30) continue;
      const o = 4 * (i + j * ancho);
      const luz = pixeles[a+1];
      // Filo estrecho paralelo al corte, con una banda de refracción hacia dentro.
      const distancia = Math.min(lado * 800, v * 1000, (1-v) * 1000);
      const filo = Math.exp(-(((distancia - 2) / 2.4) ** 2));
      const bisel = Math.exp(-(((distancia - 9) / 6) ** 2));
      const claro = luz + 90 * filo - 26 * bisel;
      buf[o] = Math.min(255, claro * .96);
      buf[o+1] = Math.min(255, claro * 1.06 + 6);
      buf[o+2] = Math.min(255, claro * 1.08 + 21);
      buf[o+3] = pixeles[a+3] * Math.min(1, .53 + .46 * limitar((luz-85)/140) + .4 * filo);
    }
  }

  // Fracturas capilares dentro del vidrio, con un labio de sombra.
  const trazos = [
    'M55 439 Q89 480 110 491 L157 506 247 562 M110 491 L140 493 157 506 M810 361 L696 443 647 455 604 500 M696 443 L669 447 647 455',
    'M53 394 L155 456 187 497 Q213 510 278 562 M155 456 L168 481 187 497 M800 500 L732 520 703 545 584 590 M732 520 L684 536 647 566',
    'M48 218 L133 263 171 269 269 346 M133 263 L178 292 250 335 M818 451 L738 519 713 563 571 668 M738 519 L734 555 713 563',
    'M89 290 L133 357 201 416 M133 357 L167 371 201 416 M818 639 L717 661 656 641 570 590 M717 661 L629 651 570 590',
  ];
  const grietas = Buffer.from(`<svg width="${ancho}" height="${alto}" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke-linejoin="bevel"><path d="${trazos[n]}" stroke="#173858" stroke-width="5" opacity=".42" transform="translate(0 3)"/>
    <path d="${trazos[n]}" stroke="#e1faff" stroke-width="4" opacity=".86"/></g></svg>`);
  const original = await sharp(grietas).raw().toBuffer();
  const veta = Buffer.alloc(original.length);
  for (let j = 0; j < alto; j++) {
    for (let i = 0; i < ancho; i++) {
      const o = 4 * (i + j * ancho);
      const ruido = .55*Math.cos(i*.41) + 1.3*Math.sin(i*.1) + 2*Math.sin(i*.043);
      const p = o + 4 * ancho * Math.round(ruido);
      const limite = (i < ancho/2 ? [247,278,269,201] : [260,280,293,294])[n];
      const fuerza = limitar((Math.abs(i-ancho/2) - (ancho/2-limite))/93);
      if (!original[p+3]) continue;
      original.copy(veta, o, p, p+3);
      veta[o+3] = original[p+3] * fuerza * (.86+.14*Math.sin(i*.085));
    }
  }
  const raw = { width: ancho, height: alto, channels: 4 };
  const capas = [{input: veta, raw}];
  // Puntas colgantes en los cortes oblicuos, fuera de la zona de las letras.
  if (n !== 1) {
    const [left, top] = [[742,768], [], [50,729], [786,656]][n];
    const input = await sharp(remates).extract({left: 429,top:487,width:208,height:309})
      .resize(54, movil ? 125 : 158, {fit:'fill'}).raw().toBuffer();
    for (let i = 3; i < 54 * 28 * 4; i += 4) input[i] *= i / (54 * 28 * 4);
    capas.push({input, left, top, raw:{width:54, height:movil ? 125 : 158, channels:4}});
  }
  return sharp(buf, { raw }).composite(capas).png().toBuffer();
}

// Cada celda escala al avance de su letra. En milésimas de em, los tramos
// de nieve (inicio, fin, altura) y las gotas (eje, ancho de raíz, caída).
// El orden coincide con los índices de Lineup.astro.
const rematesAnton = [
  /* L */ [397, [[24,214,44]], [[94,118,296],[175,65,84],[322,99,160]]],
  /* I */ [227, [[19,210,29]], [[114,145,188]]],
  /* N */ [498, [[20,193,41],[292,478,26]], [[101,120,110],[357,167,326],[429,64,126]]],
  /* E */ [412, [[21,402,53]], [[98,111,203],[182,81,97],[331,103,145]]],
  /* U */ [474, [[16,205,28],[270,462,44]], [[171,103,129],[258,160,301],[346,68,88]]],
  /* P */ [472, [[23,364,42]], [[92,103,224],[169,71,81]]],

];

function ornamentos() {
  const celdas = rematesAnton.map(([avance, nieve, gotas], i) => {
    const hombros = nieve.map(([a,b,h]) => {
      const w = b-a;
      return `<path transform="translate(${a} 124) scale(${w} ${h})" fill="url(#nieve)"
        d="M0 .43 Q-.03 -.24 .13 -.33 Q.21 -.74 .35 -.62 Q.45 ${i%2 ? -.52 : -1.15} .61 -.82 Q.74 -.91 .85 -.42 Q1 -.4 1 .49 L.91 .36 Q.76 .28 .66 .82 Q.38 .06 .24 .45 Z"/>`;
    });
    const puntas = gotas.map(([x,w,h], j) => {
      // La raíz entra en el glifo y se abre en curva a ambos lados.
      const curva = (i+j)%2 ? .54 : .45;
      return `<g transform="translate(${x-w/2} 984) scale(${w} ${h})">
        <path fill="url(#gota)" d="M0 ${-30/h} Q.43 ${-68/h} 1 ${-24/h} Q.98 .04 .79 .14 L.7 .21 Q.64 .29 .61 .58 L${curva} 1 L.37 .73 .3 .35 Q.26 .17 .11 .11 Z"/>
        <path fill="#f3fdff" opacity=".8" d="M.12 0 Q.33 .12 .38 .31 L${curva} .94 L.3 .42 Z"/>
        <path fill="#effaff" opacity=".6" d="M.91 .01 L.69 .24 .56 .78 .57 .29 Z"/>
        <path fill="#e2f5ff" opacity=".4" d="M0 0 L.24 .16 .46 .09 .69 .14 1 0 .67 .04 .51 -.04 .25 .09 Z"/>
      </g>`;
    });
    return `<g transform="translate(${i*500} 0) scale(${500/avance} 1)">${hombros.join('')}${puntas.join('')}</g>`;
  });
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="420" viewBox="0 0 3000 1400">
    <defs>
      <linearGradient id="nieve" x2="0" y2="1">
        <stop stop-color="#fff"/><stop offset=".6" stop-color="#f6fdff"/><stop offset="1" stop-color="#e0f3ff"/>
      </linearGradient>
      <linearGradient id="gota" x2="0" y2="1">
        <stop stop-color="#b6d6ec" stop-opacity="0"/><stop offset=".17" stop-color="#b6d6ec"/>
        <stop offset=".54" stop-color="#81a9c5"/><stop offset="1" stop-color="#d8efff"/>
      </linearGradient>
    </defs>${celdas.join('')}</svg>`);
}

const marcas = ['javi-boss', 'dany-bpm', 'di-carlo', 'rosee-m'];
const original = slug => sharp(resolve(import.meta.dirname, '../referencias/logos', slug + '.png'));

// Cuatro máscaras de 2:1. Las letras apoyan en la misma línea, al 76% de
// la celda. Por debajo solo cuelgan el emblema de Javi Boss y las
// descendentes de Dany BPM; la caja de Di Carlo y las mayúsculas de
// Rosée M se posan en ella. El ancho de Rosée M deja su mayúscula
// (sin la tilde) a la altura del rótulo de Javi Boss.
// Las puntas nacen solo en el contorno inferior, nunca en los huecos.
async function fijos(lado) {
  const capas = [];
  const linea = Math.round(lado * .38);
  const anchos = [.99, .85, .91, .8];
  // Parte del alto de cada original que queda bajo la línea de las letras.
  const cuelga = [.246, .239, 0, 0];
  const puntas = [
    [.09,.32,.38,.54,.79,.92],
    [.07,.24,.31,.46,.66,.85,.96],
    [.04,.15,.28,.42,.59,.78,.94],
    [.06,.26,.41,.58,.7,.88],
  ];
  for (const [i, slug] of marcas.entries()) {
    const fuente = original(slug);
    // Solo el fijo usa las letras de portada. El grabado conserva el emblema.
    if (slug === 'rosee-m') fuente.extract({left: 0, top: 890, width: 2000, height: 482});
    const { data, info: {width, height} } = await fuente
      .resize(Math.round(lado * anchos[i])).raw().toBuffer({resolveWithObject: true});
    const left = lado * i + Math.floor((lado - width) / 2);
    const top = linea - Math.round(height * (1 - cuelga[i]));
    // El color lo pone el degradado CSS. Solo se almacena la silueta.
    for (let k = 0; k < data.length; k += 4) data.fill(255, k, k + 3);
    capas.push({input: data, raw: {width, height, channels: 4}, left, top});
    for (const [j, u] of puntas[i].entries()) {
      const x = Math.round(u * width);
      let y = height - 1;
      while (y >= 0 && data[4 * (y * width + x) + 3] < 160) y--;
      if (y < 0) continue;
      const h = Math.round(lado * [.031, .05, .021, .04][(i+j)%4]);
      const w = Math.round(lado * .018);
      const input = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 10 30" preserveAspectRatio="none">
        <path fill="white" d="M0 0H10Q7 4 7 11L5 30 3 12Q3 4 0 0Z"/></svg>`);
      capas.push({input, left: left + x - Math.floor(w/2), top: top + y});
    }
  }
  return sharp({create: {width: lado*4, height: lado/2, channels: 4, background: '#0000'}}).composite(capas);
}

// Un mismo corte iluminado desde arriba a la izquierda. Se calcula una
// vez aquí para que las piezas no necesiten filtros en el navegador.
async function grabados(lado) {
  const width = lado * 4, height = lado / 2;
  const atlas = Buffer.alloc(width * height * 4);
  // Ancho óptico dentro del retrato. Conservamos todo el lienzo y su proporción.
  for (const [i, slug] of marcas.entries()) {
    const escala = [.8, .76, .82, .52][i];
    let fuente = original(slug);
    // Suavizar el escalonado del JPEG antes de muestrear su alfa.
    if (slug === 'rosee-m') fuente = sharp(await fuente.blur(2.4).png().toBuffer());
    const logo = await fuente.resize(Math.round(lado * escala)).png().toBuffer();
    const raw = { width: lado, height: lado / 2, channels: 4 };
    const mascara = await sharp({create: {...raw, background: '#0000'}})
      .composite([{input: logo}]).raw().toBuffer();
    const suave = await sharp(mascara, {raw}).blur(lado * .004).raw().toBuffer();
    const canto = Math.round(lado * .004);
    const alfa = (buf, x, y) => buf[4 * (y * lado + x) + 3] / 255;
    for (let y = 0; y < lado / 2; y++) {
      for (let x = 0; x < lado; x++) {
        const a = alfa(mascara, x, y);
        const b = alfa(suave, x, y);
        if (!a && !b) continue;
        const arriba = alfa(suave, x - canto, y - 2 * canto);
        const abajo = alfa(suave, x + canto, y + 2 * canto);
        const sombra = limitar(1.1 * (1 - arriba));
        const luz = limitar(1.6 * (arriba - abajo));
        const fondo = 203 + 28 * Math.cos((y + x * .32) * 23 / lado);
        const valor = (fondo * (1 - sombra) + 14 * sombra) * (1 - luz) + 255 * luz;
        // Borde exterior fino en la boca de la incisión.
        const borde = limitar(2.4 * b) * (1 - a);
        const opacidad = a * .97 + borde;
        const tono = (a * .97 * valor + borde * (abajo > arriba ? 252 : 12)) / opacidad;
        const k = 4 * (x + i * lado + width * y);
        atlas[k] = tono;
        atlas[k+1] = Math.min(255, tono + 34);
        atlas[k+2] = Math.min(255, tono + 59);
        atlas[k+3] = 255 * opacidad;
      }
    }
  }
  return sharp(atlas, {raw: {width, height, channels: 4}});
}

// El degradado de arriba abajo de las letras del título (.helada), en una tira de 1 × 128 px sin pérdida.
// Como degradado CSS tiene cinco paradas, y pintarlo por primera vez paraba la página (DESIGN.md, ronda 39).
// Paradas: posición, color y opacidad. Se mezclan con el color multiplicado por su opacidad, como hace el CSS.
async function tiraTitulo() {
  const paradas = [[.06, 0xff, 0xff, 0xff, 0xff], [.28, 0xe6, 0xf7, 0xff, 0xf5], [.59, 0xc3, 0xe3, 0xf6, 0xed],
    [.83, 0xac, 0xcf, 0xe9, 0xe8], [.95, 0xb6, 0xd6, 0xec, 0xfa]];
  const alto = 128, buf = Buffer.alloc(alto * 4);
  for (let y = 0; y < alto; y++) {
    const t = (y + .5) / alto;
    let color;
    if (t <= paradas[0][0]) color = paradas[0].slice(1);
    else if (t >= paradas.at(-1)[0]) color = paradas.at(-1).slice(1);
    else {
      let i = 0;
      while (t > paradas[i+1][0]) i++;
      const [p, q] = [paradas[i], paradas[i+1]];
      const u = (t - p[0]) / (q[0] - p[0]);
      const a0 = p[4] / 255, a1 = q[4] / 255, a = a0 + (a1 - a0) * u;
      color = [1, 2, 3].map(k => (p[k] * a0 * (1 - u) + q[k] * a1 * u) / a);
      color.push(a * 255);
    }
    color.forEach((v, k) => { buf[y*4 + k] = Math.round(v); });
  }
  const {size} = await sharp(buf, {raw: {width: 1, height: alto, channels: 4}})
    .webp({lossless: true, effort: 6}).toFile(resolve(destino, 'titulo-tira.webp'));
  console.log('titulo-tira.webp', size);
}
await tiraTitulo();

for (const movil of [true, false]) {
  const tipo = movil ? 'm' : 'g';
  async function guardar(nombre, imagen, quality) {
    const archivo = `${nombre}-${tipo}.webp`;
    const {size} = await imagen.webp({quality, alphaQuality: 40, effort: 6}).toFile(resolve(destino, archivo));
    console.log(archivo, size);
  }
  await guardar('fijos', await fijos(movil ? 460 : 600), 70);
  await guardar('grabados', await grabados(movil ? 396 : 500), 81);
  await guardar('remates', sharp(ornamentos()).resize(movil ? 300 : 480), 77);
  if (!marcos) continue;
  const capas = await Promise.all(formas.map(async (_, i) => ({
    input: await marco(i, movil), left: (i%2)*ancho, top: (i>>1)*alto,
  })));
  const atlas = await sharp({create: {width: ancho*2, height: alto*2, channels: 4, background: '#0000'}})
    .composite(capas).png().toBuffer();
  await guardar('marcos', sharp(atlas).resize(movil ? 576 : 924), 54);
  await guardar('cristal', sharp(cristal).resize(movil ? 254 : 374), 54);
}
