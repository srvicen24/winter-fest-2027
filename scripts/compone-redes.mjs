// node scripts/compone-redes.mjs
// El mismo reparto ya compuesto para la portada, sin retoque ni recorte individual.
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { site } from '../src/data/site.ts';

const recurso = (ruta, tipo) => `data:${tipo};base64,${readFileSync(ruta, 'base64')}`;
const { hero, lineup, event } = site;
const centros = [245, 499, 941, 1195]; // referencia de 1440 de Portada.astro
const browser = await chromium.launch().catch(() => chromium.launch({ channel: 'chrome' }));
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(`<!doctype html><html lang="es"><meta charset="utf-8">
    <style>
      @font-face { font-family: Anton; src: url(${recurso('public/fonts/anton-400-normal.woff2', 'font/woff2')}); }
      @font-face { font-family: Archivo; font-weight: 100 900; src: url(${recurso('public/fonts/archivo-100_900-normal.woff2', 'font/woff2')}); }
      body { margin: 0; background: ${site.themeColor}; color: white; text-align: center; font: 38px/1 Anton; text-transform: uppercase; }
      img, span { position: absolute; transform: translateX(-50%); left: 50%; }
      .reparto { top: -25px; width: 1650px; mask-image: linear-gradient(black 74%, transparent); }
      .isla { top: 198px; width: 208px; }
      .nombre { top: 297px; text-shadow: 0 2px 12px #031127; }
      .rotulo { top: 358px; width: 736px; }
      header { padding-top: 482px; font: 800 24px/1 Archivo; letter-spacing: 10px; text-indent: 10px; }
      header::before, header::after { content: '///'; color: #62e5ff; margin: 0 22px; letter-spacing: 2px; }
      time { display: block; margin: 19px auto 13px; color: #62e5ff; transform: skewX(-9deg); }
      footer { font: 600 26px/1 Archivo; text-transform: none; }
    </style>
    <img class="reparto" src="${recurso('src/assets/cartel/reparto-ancho.webp', 'image/webp')}">
    <img class="isla" src="${recurso('src/assets/generated/isla-recortada.png', 'image/png')}">
    ${lineup.headliners.map(({ name }, i) => `<span class="nombre" style="left:${centros[i] / 14.4}%">${name}</span>`).join('')}
    <img class="rotulo" src="${recurso('src/assets/cartel/winter-fest.svg', 'image/svg+xml')}">
    <header>${hero.place}</header>
    <time>${hero.when}</time>
    <footer>${event.venue}, ${event.locality}</footer></html>`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map((img) => img.decode()));
  });
  await page.screenshot({ path: 'public/og-winter-2027.jpg', type: 'jpeg', quality: 90 });
} finally {
  await browser.close();
}
