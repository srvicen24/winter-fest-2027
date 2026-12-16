// EL CAMBIO DE PÁGINA (404 ↔ inicio), en el verbo del concepto: crujir y soltarse.
// La página que se va cruje por una grieta que cruza la pantalla (golpe seco de 0,14 s y la luz
// de la fiesta en la grieta), se parte en dos placas que se sueltan y, por el hueco, se ve la
// página nueva, que ya está en su sitio. A la vez, un trozo de la isla cruza de una página a la
// otra: la esquirla del 404 se completa hasta ser la isla de la portada; al volver, la isla se
// queda en esquirla.
//
//   SALIDA (mientras se pide la página; 0,30 s)
//     0,00  las placas llevan una copia de la página, cada una su mitad: no cambia nada a la vista
//     0,00–0,14  crujido: las placas se separan 5 px y se enciende la luz de la grieta
//     0,14–0,30  quietas, con la grieta encendida
//   (cambio de DOM, por debajo de las placas)
//   ENTRADA (1,22 s; 1,57 hacia la portada)
//     0,00–0,22  el texto de la página que se va (titular, párrafo, botones) se deshace en sus
//                placas: cuando el hueco se abre, el titular viejo ya no está y no se pisa con
//                el nuevo, que ocupa el mismo sitio de la pantalla
//     0,00–0,85  las placas se sueltan, una hacia arriba y otra hacia abajo, power3.inOut;
//                la de abajo sale 60 ms después
//     0,05–0,40  la luz se apaga: la grieta ya no es una línea
//     0,12–1,22  el trozo de isla viaja de su sitio en una página a su sitio en la otra
//                (power2.inOut) y su recorte cambia de esquirla a isla entera, o al revés:
//                sale después que las placas y llega cuando ya se han ido
//     1,22–1,57  en la portada, el trozo se funde sobre la isla del vídeo, que está debajo
//
// No se mueven: la cabecera (pasa por encima, es la misma en las dos páginas), la nieve (sigue
// cayendo por delante de todo) y la página nueva, que no repite su entrada.
// Si la página que se va es la portada con scroll (atrás desde mitad de página), las placas no
// llevan copia: son noche lisa que se cierra sobre la grieta, y al abrirse está la otra página.
// Con movimiento reducido no hay nada de esto (src/engine/transition.ts): el cambio es inmediato.
import { gsap } from 'gsap';
import { CRACK, ease, onPage, setTransition } from '../engine';
import { islaEnPortada } from './deshielo';

const SALIDA = 0.3;
const PLACAS = 0.85; // lo que tardan las placas en salir
const VIAJE = 1.1; // lo que tarda el trozo de isla en cruzar
const ESPERA = 0.12; // el trozo sale después que las placas
const TEXTO = 0.22; // lo que tarda en deshacerse el texto de la página que se va
// El texto de la página que se va, dentro de sus copias.
const TEXTOS = '.hero__bloque, .cartel__reparto, .cartel__edicion, .derretida__titulo, .derretida__texto, .derretida__acciones';
const GOLPE = 5; // px que se separa cada placa en el crujido
const ARRIBA = 8; // px de scroll hasta los que la portada cuenta como "arriba del todo"

// El marco de la isla (el de isla-recortada.png) en la pantalla: centro, ancho, giro, y cuánto
// de la isla se ve (0 solo la esquirla del 404, 1 la isla entera).
type Marco = { cx: number; cy: number; w: number; giro: number; entera: number };
type Origen = { tipo: '404' | 'inicio'; marco: Marco; poligono: number[][] };

// La isla entera como polígono, con los mismos seis puntos y en el mismo sentido que el trozo
// del 404: cada punto del trozo tiene uno al que ir.
const ENTERA = [[0, 100], [0, 0], [58, 0], [100, 0], [100, 100], [60, 100]];

let tl: gsap.core.Timeline | null = null;
let origen: Origen | null = null;
let trozoOculto: HTMLElement | null = null;
let vigia: gsap.core.Tween | null = null;
let soltar: (() => void) | null = null;

const html = () => document.documentElement;
const partes = (c: HTMLElement) => ({
  a: c.querySelector<HTMLElement>('[data-placa="a"]')!,
  b: c.querySelector<HTMLElement>('[data-placa="b"]')!,
  luz: c.querySelector<HTMLElement>('[data-paso-luz]')!,
  isla: c.querySelector<HTMLElement>('[data-paso-isla]')!,
  img: c.querySelector<HTMLImageElement>('[data-paso-img]')!,
});

/** La esquirla del 404 de esta página, si la hay: su marco (el de la isla entera) y su polígono. */
function trozo404() {
  const el = document.querySelector<HTMLElement>('main [data-trozo]');
  if (!el) return null;
  const poligono = el.dataset.trozo!.split(' ').map((p) => p.split(',').map(Number));
  return { el, poligono };
}
function marcoDe(el: HTMLElement): Marco {
  const r = el.getBoundingClientRect(); // el centro de la caja es el del marco, esté girado o no
  const giro = parseFloat(getComputedStyle(el.parentElement!).rotate) || 0;
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: el.offsetWidth, giro, entera: 0 };
}
/** De dónde sale (o adónde llega) el trozo de isla en la página que hay ahora. */
function sitio(): (Origen & { el?: HTMLElement }) | null {
  const t = trozo404();
  if (t) return { tipo: '404', marco: marcoDe(t.el), poligono: t.poligono, el: t.el };
  const i = window.scrollY < ARRIBA ? islaEnPortada() : null;
  if (i) return { tipo: 'inicio', marco: { cx: i.x + i.w / 2, cy: i.y + i.h / 2, w: i.w, giro: 0, entera: 1 }, poligono: [] };
  return null;
}

/** Una copia quieta de la página, para llevarla en una placa: sin ids ni data-*, para que nada
 *  del sitio (anclas, reveals, medidas) la confunda con la página de verdad. Se quedan los dos
 *  data-* que el CSS pinta como texto (la etiqueta de la píldora y la del rótulo partido). La
 *  cabecera no va: la de verdad pasa por encima de las placas. */
const SE_QUEDAN = new Set(['data-label', 'data-t']);
function copia(): HTMLElement {
  const caja = document.createElement('div');
  caja.className = 'paso__copia';
  caja.style.top = `${-window.scrollY}px`;
  for (const el of Array.from(document.body.children)) {
    if (el.id === 'gl' || el.id === 'curtain' || el.tagName === 'SCRIPT' || el.matches('.skip-link, .cabecera')) continue;
    caja.append(el.cloneNode(true));
  }
  // El vídeo de la portada no se copia (volvería a cargarse): va su fotograma de ahora.
  const videos = Array.from(document.querySelectorAll<HTMLVideoElement>('main video'));
  caja.querySelectorAll<HTMLVideoElement>('video').forEach((v, i) => {
    const real = videos[i];
    let lienzo: HTMLCanvasElement | null = null;
    if (real && real.readyState >= 2 && real.videoWidth) {
      lienzo = document.createElement('canvas');
      lienzo.width = real.videoWidth;
      lienzo.height = real.videoHeight;
      lienzo.className = v.className;
      try { lienzo.getContext('2d')!.drawImage(real, 0, 0); } catch { lienzo = null; }
    }
    if (lienzo) v.replaceWith(lienzo); else v.remove();
  });
  caja.querySelectorAll('script').forEach((s) => s.remove());
  const limpia = (el: Element) => {
    const esMain = el.id === 'main';
    for (const a of Array.from(el.attributes)) if (a.name === 'id' || (a.name.startsWith('data-') && !SE_QUEDAN.has(a.name))) el.removeAttribute(a.name);
    if (esMain) el.setAttribute('data-layer', 'content');
    el.removeAttribute('tabindex');
  };
  caja.querySelectorAll('*').forEach(limpia);
  caja.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
  return caja;
}

const poligono = (a: number[][], b: number[][], u: number) =>
  `polygon(${a.map(([x, y], i) => `${(x + (b[i][0] - x) * u).toFixed(2)}% ${(y + (b[i][1] - y) * u).toFixed(2)}%`).join(', ')})`;

/** Pone el trozo de isla que cruza en un marco: centro, tamaño, giro y cuánta isla se ve. */
function pinta(isla: HTMLElement, m: Marco, base: number, trozo: number[][]) {
  gsap.set(isla, { x: m.cx, y: m.cy, xPercent: -50, yPercent: -50, scale: m.w / base, rotation: m.giro });
  isla.style.clipPath = m.entera >= 1 ? 'none' : poligono(trozo, ENTERA, m.entera);
}

/** Deja el telón como si no hubiera pasado nada. */
function recoge(c: HTMLElement) {
  const p = partes(c);
  tl?.kill();
  tl = null;
  vigia?.kill();
  vigia = null;
  gsap.killTweensOf([p.a, p.b, p.luz, p.isla]);
  c.querySelectorAll('.paso__copia').forEach((el) => el.remove());
  gsap.set([p.a, p.b], { x: 0, y: 0, rotation: 0, visibility: 'hidden' });
  gsap.set(p.luz, { opacity: 0 });
  gsap.set(p.isla, { display: 'none', opacity: 1 });
  c.style.visibility = 'hidden';
  c.classList.remove('paso--trozo', 'paso--isla');
  html().classList.remove('pasando', 'isla-en-camino');
  if (trozoOculto) { trozoOculto.style.removeProperty('visibility'); trozoOculto = null; }
  origen = null;
  soltar?.();
  soltar = null;
}

// Hacia dónde se suelta cada placa: perpendicular a la grieta (que sube de izquierda a derecha),
// lo justo para salir entera de la pantalla con su giro.
function fuera() {
  const W = window.innerWidth, H = window.innerHeight;
  const dx = 1.08 * W, dy = -0.24 * H; // la grieta, de punta a punta
  const l = Math.hypot(dx, dy);
  const nx = dy / l, ny = -dx / l; // la normal, hacia arriba
  return { nx, ny, a: { x: nx * H * 0.78, y: ny * H * 0.78, rotation: -3 }, b: { x: -nx * H * 0.82, y: -ny * H * 0.82, rotation: 2.5 } };
}

export function startPaso() {
  // En el 404 la isla entera no está en caché (la página solo pinta su esquirla): se pide con el
  // hilo libre, para que el trozo que cruza la tenga lista cuando haga falta.
  onPage(() => {
    const img = document.querySelector<HTMLImageElement>('[data-paso-img]');
    if (!img || img.complete) return;
    const pide = () => { img.loading = 'eager'; };
    let id = 0;
    const alCargar = () => { id = window.setTimeout(pide, 1200); };
    if (document.readyState === 'complete') alCargar();
    else window.addEventListener('load', alCargar, { once: true });
    return () => { window.clearTimeout(id); window.removeEventListener('load', alCargar); };
  });

  setTransition({
    leave: (c) => new Promise<void>((resolve) => {
      recoge(c);
      soltar = resolve;
      const p = partes(c);
      const f = fuera();
      const esInicio = Boolean(document.querySelector('[data-hero]'));
      const conCopia = !esInicio || window.scrollY < ARRIBA;
      const lista = p.img.complete && p.img.naturalWidth > 0;
      const s = lista ? sitio() : null;
      if (!lista) p.img.loading = 'eager';
      origen = s && { tipo: s.tipo, marco: s.marco, poligono: s.poligono };

      html().classList.add('pasando');
      c.style.visibility = 'visible';
      gsap.set([p.a, p.b], { visibility: 'visible' });
      if (conCopia) {
        p.a.append(copia());
        p.b.append(copia());
      } else {
        gsap.set(p.a, f.a);
        gsap.set(p.b, f.b);
      }
      if (origen) {
        // El trozo que cruza sale encima del de la página, que es el mismo dibujo en el mismo sitio.
        const base = Math.max(origen.marco.w, 1);
        p.isla.style.width = `${base}px`;
        p.isla.dataset.base = String(base);
        gsap.set(p.isla, { display: 'block', opacity: 1 });
        pinta(p.isla, origen.marco, base, origen.poligono);
        // El trozo es el mismo dibujo que hay en la página, en el mismo sitio: el de la copia no se pinta.
        c.classList.add(origen.tipo === '404' ? 'paso--trozo' : 'paso--isla');
      }

      tl = gsap.timeline({ onComplete: () => { soltar = null; resolve(); } });
      if (conCopia) {
        tl.to(p.luz, { opacity: 1, duration: CRACK, ease: ease.crack }, 0)
          .to(p.a, { x: f.nx * GOLPE, y: f.ny * GOLPE, duration: CRACK, ease: ease.crack }, 0)
          .to(p.b, { x: -f.nx * GOLPE, y: -f.ny * GOLPE, duration: CRACK, ease: ease.crack }, 0)
          .to({}, { duration: SALIDA - CRACK });
      } else {
        tl.to([p.a, p.b], { x: 0, y: 0, rotation: 0, duration: 0.45, ease: 'power2.in' }, 0)
          .to(p.luz, { opacity: 1, duration: CRACK, ease: ease.crack }, 0.45)
          .to({}, { duration: 0.06 });
      }
      // En la portada el recorte nítido aparece encima de la isla del vídeo, en un golpe.
      // Si la página nueva no llega (la navegación se cancela), el telón no se queda puesto.
      vigia = gsap.delayedCall(6, () => recoge(c));
    }),

    enter: (c) => new Promise<void>((resolve) => {
      if (!html().classList.contains('pasando')) return resolve();
      const p = partes(c);
      const f = fuera();
      vigia?.kill();
      vigia = null;
      tl?.kill();
      soltar = resolve;

      // El trozo cruza solo entre la esquirla del 404 y la isla de la portada.
      const de = origen;
      const a = de ? sitio() : null;
      const cruza = de && a && a.tipo !== de.tipo ? a : null;
      const base = parseFloat(p.isla.dataset.base || '1');
      const trozo = de?.tipo === '404' ? de.poligono : cruza?.poligono ?? [];
      if (de && !cruza) gsap.set(p.isla, { display: 'none' });
      if (cruza?.el) { trozoOculto = cruza.el; cruza.el.style.visibility = 'hidden'; }
      if (!cruza) c.classList.remove('paso--trozo', 'paso--isla');
      // En la portada espera la isla de verdad: no se pinta hasta que el trozo llega a su sitio.
      if (cruza?.tipo === 'inicio') html().classList.add('isla-en-camino');

      tl = gsap.timeline({ onComplete: () => recoge(c) });
      tl.to(p.luz, { opacity: 0, duration: 0.35, ease: ease.soft }, 0.05)
        .to(p.a, { ...f.a, duration: PLACAS, ease: 'power3.inOut' }, 0)
        .to(p.b, { ...f.b, duration: PLACAS - 0.06, ease: 'power3.inOut' }, 0.06);
      const textos = c.querySelectorAll(`.paso__copia :is(${TEXTOS})`);
      if (textos.length) tl.to(textos, { opacity: 0, duration: TEXTO, ease: 'power1.out' }, 0);
      if (de && cruza) {
        const viaje = { u: 0 };
        tl.to(viaje, {
          u: 1,
          duration: VIAJE,
          ease: 'power2.inOut',
          onUpdate: () => {
            // El destino se lee en cada fotograma: la esquirla del 404 flota.
            const fin = cruza.el ? marcoDe(cruza.el) : cruza.marco;
            const u = viaje.u, m = de.marco;
            pinta(p.isla, {
              cx: m.cx + (fin.cx - m.cx) * u,
              cy: m.cy + (fin.cy - m.cy) * u,
              w: m.w + (fin.w - m.w) * u,
              giro: m.giro + (fin.giro - m.giro) * u,
              entera: m.entera + (fin.entera - m.entera) * u,
            }, base, trozo);
          },
        }, ESPERA);
        // En la portada el trozo aterriza sobre la isla de verdad, que aparece debajo en ese
        // fotograma (mismo dibujo, mismo sitio), y se funde encima.
        if (cruza.tipo === 'inicio') tl.call(() => html().classList.remove('isla-en-camino'), [], ESPERA + VIAJE).to(p.isla, { opacity: 0, duration: 0.25, ease: ease.soft }, ESPERA + VIAJE);
      }
    }),
  });
}
