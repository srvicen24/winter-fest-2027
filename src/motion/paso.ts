// EL CAMBIO DE PÁGINA (404 ↔ inicio), en el verbo del concepto: crujir y soltarse.
// La página que se va cruje por una grieta que cruza la pantalla (golpe seco de 0,14 s y la luz
// de la fiesta en la grieta), se parte en dos placas que se sueltan y, por el hueco, se ve la
// página nueva, que ya está en su sitio. A la vez, un trozo de la isla cruza de una página a la
// otra: la esquirla del 404 se completa hasta ser la isla de la portada; al volver, la isla se
// queda en esquirla.
//
//   (Ronda 18: los tiempos de abajo son los de la ronda 9; los de ahora están en las constantes:
//    salida de 0,14 s, lo que llevan las placas se apaga de 0,06 a 0,30, las placas se sueltan de
//    0,20 a 0,60 y la isla cruza de 0 a 0,30. Una junta de noche tapa el hueco de 10 px de la grieta.)
//   SALIDA (mientras se pide la página; 0,18 s)
//     0,00  las placas llevan una copia de la página, cada una su mitad: no cambia nada a la vista
//     0,00–0,14  crujido: las placas se separan 5 px y se enciende la luz de la grieta
//     0,14–0,18  quietas, con la grieta encendida
//   (cambio de DOM, por debajo de las placas; el scroll vuelve aquí, sin esperar a la entrada)
//   (la entrada espera, con las placas cerradas, al primer fotograma ligero de la página nueva:
//    su primer fotograma carga con la maquetación y las medidas, en frío hasta medio segundo, y
//    la apertura empezada antes se saltaba entera; como mucho ESPERA)
//   ENTRADA (0,78 s)
//     0,00–0,16  lo que llevan las placas (fotos, titular, párrafo, botones) se apaga: quedan de
//                noche lisa, con la grieta encendida
//     0,00–0,40  el trozo de isla cruza, sobre las placas cerradas, de su sitio en una página a
//                su sitio en la otra (power2.inOut). Encoge mientras cruza (hasta un 30 % a mitad
//                de camino) y su recorte cambia de esquirla a isla entera, o al revés. No pasa por
//                encima de caras, nombres ni titulares: la página vieja ya está apagada y la nueva
//                no se ve todavía
//     0,38–0,78  con la isla ya en su sitio, las placas se sueltan, una hacia arriba y otra hacia
//                abajo (power3.inOut; la de abajo, 50 ms después), y descubren la página nueva:
//                los nombres del cartel, o el titular del 404, aparecen con la isla ya puesta
//     0,40–0,70  la luz se apaga: la grieta ya no es una línea
//     (en cuanto la placa de abajo deja entera a la vista la compra de la página nueva, la de la
//      cabecera se va: siempre hay una compra entera. Ronda 41: se retira hacia arriba en 0,29 s,
//      src/motion/ui.ts; no cruza el cartel)
//     0,78  el recorte persistente cede el sitio al original en el mismo fotograma
// (Ronda 9. Antes la entrada duraba de 1,2 a 1,6 s, las placas se abrían primero y la isla cruzaba
// a su tamaño por encima de la página nueva: tapaba caras, nombres y titulares a mitad de camino.)
//
// No se mueven: la cabecera (pasa por encima, es la misma en las dos páginas), la nieve (sigue
// cayendo por delante de todo) y la página nueva, que no repite su entrada.
// Si quien mira mueve la página a mitad de la entrada (el scroll ya es suyo), el trozo que cruza
// se apaga, la isla de la página aparece en su sitio y las placas terminan de irse al triple de
// velocidad: nada se queda esperando a un destino que ya se ha movido.
// Si la página que se va es la portada con scroll (atrás desde mitad de página), las placas no
// llevan copia: son noche lisa que se cierra sobre la grieta, y al abrirse está la otra página.
// Con movimiento reducido no hay nada de esto (src/engine/transition.ts): el cambio es inmediato.
import { gsap } from 'gsap';
import { CRACK, ease, onPage, setTransition } from '../engine';
import { islaEnPortada } from './lona';

// Ronda 18: sin el hueco de noche lisa a mitad del cambio (de 300 a 400 ms con solo estrellas y la
// grieta). Lo que llevan las placas se apaga de 0,06 a 0,30 (rápido al principio) y las placas se
// sueltan a los 0,20, de golpe: la página vieja, ya a menos de un tercio de luz, se va mientras la
// nueva aparece. La isla cruza de 0 a 0,30 sobre la vieja que se apaga y llega a su sitio cuando el
// hueco se abre. La salida es solo el golpe (0,14 s, antes 0,18): el scroll vuelve antes.
const SALIDA = 0.14;
const VIAJE = 0.3; // lo que tarda el trozo de isla en cruzar
const ABRE = 0.2; // cuándo empiezan a soltarse las placas
const PLACAS = 0.4; // lo que tardan las placas en salir
const APAGA = 0.06; // cuándo empieza a apagarse lo que llevan las placas
const TEXTO = 0.24; // lo que tarda en apagarse
const ENCOGE = 0.3; // cuánto encoge la isla a mitad del cruce
const ESPERA = 0.6; // s: lo más que la entrada espera al primer fotograma ligero de la página nueva
const VIGIA = 1.9; // s: si la página nueva no ha llegado, el telón se quita (el adaptador, a los 2 s, devuelve el scroll)
// Lo que llevan las placas de la página que se va: las fotos y el texto.
const TEXTOS = '.haces--cielo, .cartel__foto, .hero__bloque, .cartel__reparto, .cartel__edicion, .derretida__titulo, .derretida__texto, .derretida__acciones';
const GOLPE = 3; // px que se separa cada placa en el crujido (ronda 41: eran 5; la junta que tapa la rendija mide 9 px, site.css)
const ARRIBA = 8; // px de scroll hasta los que la portada cuenta como "arriba del todo"

// El marco de la isla (el de isla-recortada.png) en la pantalla: centro, ancho, giro, y cuánto
// de la isla se ve (0 solo la esquirla del 404, 1 la isla entera).
type Marco = { cx: number; cy: number; w: number; giro: number; entera: number };
type Origen = { tipo: '404' | 'inicio'; marco: Marco; poligono: number[][]; mella: number[][] };


let tl: gsap.core.Timeline | null = null;
let origen: Origen | null = null;
let trozoOculto: HTMLElement | null = null;
let vigia: gsap.core.Tween | null = null;
let soltar: (() => void) | null = null;
let mira: (() => void) | null = null; // vigila el scroll durante la entrada
let arranque: (() => void) | null = null; // espera a que la página nueva pinte ligera

const html = () => document.documentElement;
/** Con las placas cerradas sobre la página nueva, la compra de la página está tapada: la cabecera
 *  mantiene la suya (src/motion/ui.ts escucha `placas`; estilos en site.css). */
function tapada(si: boolean) {
  if (html().classList.contains('placas-cerradas') === si) return;
  html().classList.toggle('placas-cerradas', si);
  window.dispatchEvent(new Event('placas'));
}
/** ¿La placa tapa el punto (x, y) de la pantalla? Su forma es el polígono de su clip-path, movido
 *  como lo mueve GSAP: x, y y giro sobre el centro de la pantalla (la placa la ocupa entera). */
function tapa(pl: HTMLElement, x: number, y: number) {
  if (pl.style.visibility === 'hidden') return false;
  const W = window.innerWidth, H = window.innerHeight;
  const g = -(gsap.getProperty(pl, 'rotation') as number) * Math.PI / 180;
  const dx = x - W / 2 - (gsap.getProperty(pl, 'x') as number), dy = y - H / 2 - (gsap.getProperty(pl, 'y') as number);
  const lx = W / 2 + dx * Math.cos(g) - dy * Math.sin(g), ly = H / 2 + dx * Math.sin(g) + dy * Math.cos(g);
  const n = (pl.style.clipPath.match(/-?[\d.]+(?=%)/g) ?? []).map(Number);
  let dentro = false;
  for (let i = 0, j = n.length - 2; i < n.length; j = i, i += 2) {
    const xi = n[i] / 100 * W, yi = n[i + 1] / 100 * H, xj = n[j] / 100 * W, yj = n[j + 1] / 100 * H;
    if ((yi > ly) !== (yj > ly) && lx < (xj - xi) * (ly - yi) / (yj - yi) + xi) dentro = !dentro;
  }
  return dentro;
}
/** La compra de la página nueva que se ve en la pantalla (la del cartel), si las placas ya la han
 *  dejado entera a la vista. */
function compraDescubierta(c: HTMLElement) {
  const placas = [...c.querySelectorAll<HTMLElement>('[data-placa]')];
  for (const caja of document.querySelectorAll<HTMLElement>('[data-compra-en-pagina]')) {
    const el = caja.querySelector<HTMLElement>('.pill') ?? caja;
    const r = el.getBoundingClientRect();
    // Ronda 40: la del cartel está oculta mientras la cabecera lleva la compra (compra-fija), que es justo lo que se espera
    // aquí: su sitio cuenta aunque aún no se pinte. Sin esto nunca se daba por descubierta y el relevo esperaba al final.
    const enRelevo = caja.matches('.hero__compra');
    if (r.width < 8 || r.top < 0 || r.bottom > window.innerHeight || (!enRelevo && getComputedStyle(el).visibility !== 'visible')) continue;
    const puntos = [[r.left + 2, r.top + 2], [r.right - 2, r.top + 2], [r.left + 2, r.bottom - 2], [r.right - 2, r.bottom - 2], [r.left + r.width / 2, r.top + r.height / 2]];
    return !puntos.some(([x, y]) => placas.some((pl) => tapa(pl, x, y)));
  }
  return false;
}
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
  const puntos = (s: string) => s.split(' ').map((p) => p.split(',').map(Number));
  const poligono = puntos(el.dataset.trozo!);
  // Ronda 40: la esquirla quieta lleva una muesca que deja fuera una punta de hoja suelta (Esquirla.astro).
  return { el, poligono, mella: el.dataset.mella ? puntos(el.dataset.mella) : poligono };
}
function marcoDe(el: HTMLElement): Marco {
  const r = el.getBoundingClientRect(); // el centro de la caja es el del marco, esté girado o no
  const giro = parseFloat(getComputedStyle(el.parentElement!).rotate) || 0;
  return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: el.offsetWidth, giro, entera: 0 };
}
/** De dónde sale (o adónde llega) el trozo de isla en la página que hay ahora. */
function sitio(): (Origen & { el?: HTMLElement }) | null {
  const t = trozo404();
  if (t) return { tipo: '404', marco: marcoDe(t.el), poligono: t.poligono, mella: t.mella, el: t.el };
  const i = window.scrollY < ARRIBA ? islaEnPortada() : null;
  if (i) return { tipo: 'inicio', marco: { cx: i.x + i.w / 2, cy: i.y + i.h / 2, w: i.w, giro: 0, entera: 1 }, poligono: [], mella: [] };
  return null;
}

/** Una copia quieta de la página, para llevarla en una placa: sin ids ni data-*, para que nada
 *  del sitio (anclas, reveals, medidas) la confunda con la página de verdad. Se quedan los dos
 *  data-* que el CSS pinta como texto (la etiqueta de la píldora y la del rótulo partido). La
 *  cabecera no va: la de verdad pasa por encima de las placas. */
const SE_QUEDAN = new Set(['data-label', 'data-t']);
function copia(id: string): HTMLElement {
  const caja = document.createElement('div');
  caja.className = 'paso__copia';
  caja.style.top = `${-window.scrollY}px`;
  // Solo la primera vista: la copia solo se hace arriba del todo (conCopia) o en el 404. Duplicar
  // el escenario de la lona y los retratos del line-up añadía maquetación y descargas al cambio.
  const plano = document.querySelector('main .hero, main .derretida');
  if (plano) caja.append(plano.cloneNode(true));
  const limpia = (el: Element) => {
    const esMain = el.id === 'main';
    for (const a of Array.from(el.attributes)) if (a.name === 'id' || (a.name.startsWith('data-') && !SE_QUEDAN.has(a.name))) el.removeAttribute(a.name);
    if (esMain) el.setAttribute('data-layer', 'content');
    el.removeAttribute('tabindex');
  };
  caja.querySelectorAll('*').forEach(limpia);
  // El SVG usa una referencia local: no puede depender del #nwf del DOM que se retira.
  const tinta = caja.querySelector('linearGradient');
  if (tinta) {
    tinta.id = 'nwf-' + id;
    caja.querySelectorAll('[fill="url(#nwf)"]').forEach(path => path.setAttribute('fill', 'url(#' + tinta.id + ')'));
  }
  caja.querySelectorAll('a, button').forEach((el) => el.setAttribute('tabindex', '-1'));
  // Ronda 20: la copia no lleva la compra del cartel. En el mismo fotograma la cabecera enseña la
  // suya (placas-cerradas): antes se veían dos, la de la copia apagándose debajo.
  caja.querySelectorAll<HTMLElement>('.hero__taquilla').forEach((el) => { el.style.visibility = 'hidden'; });
  return caja;
}

// Una sola imagen ya decodificada en el telón persistente. El contorno de
// la esquirla se dilata desde un punto interior hasta rebasar el alfa.
let corte: number[][] = [];
// Ronda 40: y el contorno de la esquirla quieta, con su muesca. Vale mientras el trozo no ha empezado a crecer (k = 1): en
// ese tramo es el mismo dibujo que la esquirla de la página, y el relevo entre los dos no cambia ni un píxel.
let corteQuieto: number[][] = [];
/** Pone el trozo de isla que cruza en un marco: centro, tamaño, giro y cuánta isla se ve. */
function pinta(isla: HTMLElement, m: Marco, base: number) {
  gsap.set(isla, { x: m.cx, y: m.cy, xPercent: -50, yPercent: -50, scale: m.w / base, rotation: m.giro });
  const k = 1 + 6 * gsap.utils.clamp(0, 1, (m.entera - .28) / .48);
  const contorno = m.entera <= .28 && corteQuieto.length ? corteQuieto : corte;
  isla.style.clipPath = !corte.length || m.entera >= .76 ? 'none' :
    'polygon(' + contorno.map(([x, y]) => (72 + (x-72)*k) + '% ' + (18 + (y-18)*k) + '%').join(',') + ')';
}

/** Deja el telón como si no hubiera pasado nada. */
function recoge(c: HTMLElement) {
  const p = partes(c);
  tl?.kill();
  tl = null;
  vigia?.kill();
  vigia = null;
  if (mira) { gsap.ticker.remove(mira); mira = null; }
  if (arranque) { gsap.ticker.remove(arranque); arranque = null; }
  gsap.killTweensOf([p.a, p.b, p.luz, p.isla]);
  c.querySelectorAll('.paso__copia').forEach((el) => el.remove());
  gsap.set([p.a, p.b], { x: 0, y: 0, rotation: 0, visibility: 'hidden' });
  gsap.set(p.luz, { opacity: 0 });
  gsap.set(p.isla, { display: 'none', opacity: 1 });
  corte = [];
  corteQuieto = [];
  p.isla.style.removeProperty('clip-path');
  c.style.visibility = 'hidden';
  c.classList.remove('paso--trozo', 'paso--isla');
  html().classList.remove('pasando', 'isla-en-camino', 'entrando');
  tapada(false);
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
  return { a: { x: nx * H * 0.78, y: ny * H * 0.78, rotation: -3 }, b: { x: -nx * H * 0.82, y: -ny * H * 0.82, rotation: 2.5 } };
}

export function startPaso() {
  // En el 404 la isla entera no está en caché (la página solo pinta su esquirla): se pide con el
  // hilo libre, para que el trozo que cruza la tenga lista cuando haga falta.
  onPage(() => {
    const img = document.querySelector<HTMLImageElement>('[data-paso-img]');
    if (!img) return;
    // Ronda 18: en la portada solo hace falta si se llegó desde el 404 (atrás vuelve a él). Al entrar
    // directamente en la portada no se pide: eran 139 KB que nadie veía.
    if (!document.querySelector('main [data-trozo]') && !document.documentElement.classList.contains('de-paso')) return;
    const pide = () => { img.loading = 'eager'; void img.decode().catch(() => {}); };
    if (document.readyState === 'complete') pide();
    else window.addEventListener('load', pide, { once: true });
    return () => window.removeEventListener('load', pide);
  });

  // La página nueva nace ya con las dos marcas de la entrada (`placas-cerradas`, `entrando`): la
  // compra de la cabecera, o la barra del teléfono, está a la vista desde su primer pintado, sin
  // esperar a que el motor arranque la entrada (unos 100 ms). Las quita `recoge`.
  document.addEventListener('astro:before-swap', (e) => {
    if (html().classList.contains('pasando')) e.newDocument.documentElement.classList.add('placas-cerradas', 'entrando');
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
      origen = s && { tipo: s.tipo, marco: s.marco, poligono: s.poligono, mella: s.mella };

      html().classList.add('pasando', 'entrando');
      tapada(true);
      c.style.visibility = 'visible';
      gsap.set([p.a, p.b], { visibility: 'visible' });
      if (conCopia) {
        p.a.append(copia("arriba"));
        p.b.append(copia("abajo"));
      } else {
        gsap.set(p.a, f.a);
        gsap.set(p.b, f.b);
      }
      if (origen) {
        // El trozo que cruza sale encima del de la página, que es el mismo dibujo en el mismo sitio.
        const base = Math.max(origen.marco.w, 1);
        p.isla.style.width = `${base}px`;
        p.isla.dataset.base = String(base);
        // Ronda 18: la imagen se pinta en el mismo fotograma en que aparece (decodificada a la vez,
        // no en segundo plano): sin esto, el primer fotograma del trozo salía vacío y la isla
        // desaparecía un momento al pulsar (paso-*-ida-cont-0100ms).
        p.img.decoding = 'sync';
        gsap.set(p.isla, { display: 'block', opacity: 1 });
        corte = origen.poligono;
        corteQuieto = origen.mella;
        pinta(p.isla, origen.marco, base);
        // El trozo es el mismo dibujo que hay en la página, en el mismo sitio: el de la copia no se
        // pinta. Se oculta dos fotogramas después, cuando el que cruza ya se ha pintado encima.
        const clase = origen.tipo === '404' ? 'paso--trozo' : 'paso--isla';
        let vueltas = 0;
        const oculta = () => { if (++vueltas < 2) return; gsap.ticker.remove(oculta); if (c.style.visibility === 'visible') c.classList.add(clase); };
        gsap.ticker.add(oculta);
      }

      tl = gsap.timeline({ onComplete: () => { soltar = null; resolve(); } });
      if (conCopia) {
        // El golpe es vertical: un desplazamiento lateral dejaría ver el borde de la página nueva.
        tl.to(p.luz, { opacity: 1, duration: CRACK, ease: ease.crack }, 0)
          .to(p.a, { y: -GOLPE, duration: CRACK, ease: ease.crack }, 0)
          .to(p.b, { y: GOLPE, duration: CRACK, ease: ease.crack }, 0)
          .to({}, { duration: SALIDA - CRACK });
      } else {
        tl.to([p.a, p.b], { x: 0, y: 0, rotation: 0, duration: 0.32, ease: 'power2.in' }, 0)
          .to(p.luz, { opacity: 1, duration: CRACK, ease: ease.crack }, 0.32)
          .to({}, { duration: 0.06 });
      }
      // Si la página nueva no llega (la navegación se cancela), el telón no se queda puesto.
      vigia = gsap.delayedCall(VIGIA, () => recoge(c));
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
      if (cruza?.tipo === '404') { corte = cruza.poligono; corteQuieto = cruza.mella; }
      if (de && !cruza) gsap.set(p.isla, { display: 'none' });
      if (cruza?.el) { trozoOculto = cruza.el; cruza.el.style.visibility = 'hidden'; }
      if (!cruza) c.classList.remove('paso--trozo', 'paso--isla');
      // En la portada espera la isla de verdad: no se pinta hasta que el trozo llega a su sitio.
      if (cruza?.tipo === 'inicio') html().classList.add('isla-en-camino');

      // Sin trozo que cruce no hay nada que esperar: las placas se sueltan ya.
      const abre = cruza ? ABRE : 0;
      html().classList.add('entrando');
      tapada(true);
      // La compra de la cabecera se va en el fotograma en que la placa de abajo deja entera a la
      // vista la de la página (la del cartel, que está debajo desde el cambio de DOM): siempre
      // hay una compra entera, y nunca dos. Sin compra en la pantalla (el 404, o un ancla), la
      // cabecera la lleva hasta recoge().
      const libera = () => { if (html().classList.contains('placas-cerradas') && compraDescubierta(c)) tapada(false); };
      tl = gsap.timeline({ paused: true, onComplete: () => recoge(c), onUpdate: libera });
      tl.to(p.luz, { opacity: 0, duration: 0.3, ease: ease.soft }, abre + 0.02)
        // Ronda 18: se sueltan de golpe y frenan (power3.out; antes inOut). Con el arranque lento, el
        // hueco pasaba varios fotogramas en unos pocos píxeles y por él asomaban astillas de letras.
        // Ronda 26: la de abajo sale a la vez que la de arriba y en el 60 % de su tiempo. Lleva menos página
        // (la fila «Y con» y la compra del cartel) y, a los 600 ms del clic, aún cortaba «Francis A…» y tapaba
        // la taquilla (paso-d-ida-cont-0600ms). Ahora lo de abajo entra entero mientras se abre el cartel.
        .to(p.a, { ...f.a, duration: PLACAS, ease: 'power3.out' }, abre)
        .to(p.b, { ...f.b, duration: PLACAS * 0.6, ease: 'power3.out' }, abre);
      const textos = c.querySelectorAll(`.paso__copia :is(${TEXTOS})`);
      if (textos.length) tl.to(textos, { opacity: 0, duration: TEXTO, ease: 'power1.out' }, APAGA);
      let viajeTween: gsap.core.Tween | null = null;
      if (de && cruza) {
        const viaje = { u: 0 };
        const coloca = () => {
          // El destino se lee en cada fotograma: la esquirla del 404 flota.
          const fin = cruza.el ? marcoDe(cruza.el) : sitio()?.marco ?? cruza.marco;
          const u = viaje.u, m = de.marco;
          pinta(p.isla, {
            cx: m.cx + (fin.cx - m.cx) * u,
            cy: m.cy + (fin.cy - m.cy) * u,
            // La posición y el tamaño no van a la par: a mitad de camino la isla es más pequeña.
            w: (m.w + (fin.w - m.w) * u) * (1 - ENCOGE * Math.sin(Math.PI * u)),
            giro: m.giro + (fin.giro - m.giro) * u,
            entera: m.entera + (fin.entera - m.entera) * u,
          }, base);
        };
        viajeTween = gsap.to(viaje, { u: 1, duration: VIAJE, ease: 'power2.inOut', onUpdate: coloca });
        tl.add(viajeTween, 0);
        // La entrega es atómica en recoge(). El trozo sigue el vaivén del destino.
        tl.to({}, { duration: abre + PLACAS - VIAJE, onUpdate: coloca }, VIAJE);
      }
      // La entrada no arranca hasta que la página nueva pinta un fotograma ligero (dos seguidos de
      // menos de 50 ms): el primero carga con su maquetación y sus medidas, y un salto de medio
      // segundo se comía la apertura entera. Mientras, todo sigue tapado y la compra, a la vista.
      const destino = Array.from(document.querySelectorAll<HTMLImageElement>(
        'main .cartel__foto img, main .cartel__isla img, main .derretida__trozo img'));
      let listas = false;
      void Promise.allSettled(destino.map(img => img.decode())).then(() => { listas = true; });
      const desde = performance.now();
      let antes = desde, ligeros = 0;
      const arranca = () => {
        const ahora = performance.now();
        ligeros = ahora - antes < 50 ? ligeros + 1 : 0;
        antes = ahora;
        if ((!listas || ligeros < 2) && ahora - desde < ESPERA * 1000) return;
        gsap.ticker.remove(arranca);
        if (arranque === arranca) arranque = null;
        tl?.play();
      };
      arranque = arranca;
      gsap.ticker.add(arranca);
      // El scroll ya es de quien mira (el motor lo devuelve al llegar el DOM, sin esperar a esta
      // entrada). Si mueve la página, el destino de la isla ya no está donde se midió: el trozo
      // se apaga, la isla de la página aparece y las placas acaban al triple de velocidad.
      const y0 = window.scrollY;
      const esta = tl;
      mira = () => {
        if (Math.abs(window.scrollY - y0) < 3) return;
        if (mira) { gsap.ticker.remove(mira); mira = null; }
        if (tl !== esta) return;
        viajeTween?.kill();
        html().classList.remove('isla-en-camino');
        if (trozoOculto) { trozoOculto.style.removeProperty('visibility'); trozoOculto = null; }
        gsap.to(p.isla, { opacity: 0, duration: 0.12, ease: ease.soft, overwrite: true });
        esta.timeScale(3);
      };
      gsap.ticker.add(mira);
    }),
  });
}
