// Comportamiento de la página fuera del escenario de la lona: cuenta atrás, cabecera, barra
// del móvil, la foto activa del line-up, el estirado de los nombres, el crujido de grietas y
// cifras, la pausa ambiental y la respuesta al toque corto.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARRIBA, lona } from './lona';
import { idle } from './idle';
import { countdown, site } from '../data/site';
import { crestas } from '../data/grieta';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

function cuentaAtras() {
  const els = document.querySelectorAll<HTMLElement>('[data-cuenta]');
  if (!els.length) return;
  let siguiente: gsap.core.Tween | undefined;
  const paint = () => {
    siguiente?.kill();
    if (document.hidden) return;
    const text = countdown();
    // «a las» va en su propio span: en un teléfono muy estrecho se esconde (site.css) y la barra
    // dice «Mañana 19:30» en una línea. Sin cuenta, el elemento queda vacío (:empty).
    const corte = text.indexOf(' a las ');
    els.forEach((el) => {
      if (el.textContent === text) return;
      if (corte < 0) return void (el.textContent = text);
      const larga = document.createElement('span');
      larga.className = 'cuenta__larga';
      larga.textContent = ' a las';
      el.replaceChildren(text.slice(0, corte), larga, text.slice(corte + 6));
    });
    if (text) siguiente = gsap.delayedCall((60_000 - Date.now() % 60_000) / 1000, paint);
  };
  paint();
  document.addEventListener('visibilitychange', paint);
  return () => {
    siguiente?.kill();
    document.removeEventListener('visibilitychange', paint);
  };
}

// ScrollTrigger considera abiertos sus dos extremos. Contamos como entero
// el primer y el último píxel completos, redondeando una sola vez (incluida
// la banda, que a 1280 mide una fracción de píxel).
const fondoBanda = (banda: HTMLElement | null) => banda?.getBoundingClientRect().bottom ?? 0;
function intervaloCompra(el: HTMLElement, banda: HTMLElement | null) {
  return {
    trigger: el,
    // Ronda 28: en el teléfono apaisado la taquilla del cartel no se pinta (la compra vive en la cabecera): su tramo
    // queda fuera de la página. Medido sobre una caja vacía, un refresco a media página podía activarlo.
    start: () => (el.offsetWidth ? Math.round(el.getBoundingClientRect().bottom + scrollY - innerHeight) - 1 : 1e7),
    end: () => {
      if (!el.offsetWidth) return 1e7 + 1;
      const limite = Math.round(el.getBoundingClientRect().top + scrollY - fondoBanda(banda)) + 1;
      return el.closest('[data-hero]') ? Math.min(limite, lona.compraHasta) : limite;
    },
  };
}

// La píldora gigante de Entradas manda solo mientras está entera: desde que su último píxel sube
// por encima del borde de abajo (en el teléfono, de la caja de la barra fija, que la tapa hasta
// ahí) hasta que el primero pasa bajo la banda de la cabecera. Mientras entra o sale, la cabecera
// (o la barra) sigue llevando la suya: se ven dos, pero siempre hay una entera (ronda 13; en la
// 12 el umbral era el 50 % y quedaban tramos con la gigante a medias y ninguna entera).
const suelo = () => {
  const barra = document.querySelector<HTMLElement>('.barra-movil__caja');
  return barra && barra.offsetParent ? barra.getBoundingClientRect().top : innerHeight;
};
function intervaloEntera(el: HTMLElement, banda: HTMLElement | null) {
  return {
    trigger: el,
    start: () => Math.round(el.getBoundingClientRect().bottom + scrollY - suelo()) - 1,
    end: () => Math.round(el.getBoundingClientRect().top + scrollY - fondoBanda(banda)) + 1,
  };
}

// El final de la página. Con el scroll al tope, la gigante queda entera o fuera del todo, nunca
// cortada por la banda de la cabecera. Se mide en cada refresh, antes que los triggers, con el
// pie a su medida, y se elige el cambio más pequeño de los dos posibles:
//   - que se vea entera: el pie se aprieta (--pie-menos) quitando aire entre la grieta y los
//     enlaces y sobre la fecha, hasta un mínimo de 24 px cada hueco;
//   - que salga entera por arriba: el pie gana aire entre Instagram y la fecha.
//   - ronda 15: si apretar no basta, antes de añadir aire la gigante y la fecha bajan de cuerpo
//     lo justo (--fin-k): la página acaba en la fecha, no en un hueco negro.
// En la mayoría de pantallas no hace falta ninguno de los dos.
const AIRE_FIN = 24;
function finDePagina(giga: HTMLElement, banda: HTMLElement | null) {
  const html = document.documentElement;
  // Ronda 19: se escribe solo lo que cambia. Cada escritura en <html> invalida el estilo de toda la
  // página y la medida siguiente lo recalcula entero (en el cambio de página, 4-8 ms cada vez).
  const pon = (n: string, v: string) => { if (html.style.getPropertyValue(n) !== v) html.style.setProperty(n, v); };
  pon('--pie-extra', '0px');
  pon('--pie-menos', '0px');
  if (html.style.getPropertyValue('--fin-k')) html.style.removeProperty('--fin-k');
  if (html.classList.contains('fin-justo')) html.classList.remove('fin-justo');
  if (html.classList.contains('fin-con-barra')) html.classList.remove('fin-con-barra');
  const pie = document.querySelector<HTMLElement>('.pie--inicio');
  if (!pie) return;
  const grieta = pie.querySelector<HTMLElement>(':scope > .grieta');
  const fecha = pie.querySelector<HTMLElement>('.pie__fecha');
  const pildora = giga.querySelector<HTMLElement>('.pill--giga') ?? giga;
  const holgura = (e: HTMLElement | null, lado: 'marginBottom' | 'marginTop') => (e ? Math.max(0, parseFloat(getComputedStyle(e)[lado]) - 24) : 0);
  // Hasta tres vueltas: si apretar el aire del pie no basta, en la mesa se aprieta también lo que rodea a la gigante
  // (fin-justo, site.css), después baja su letra (--fin-k: 1280 × 720, 1366 × 768) y se vuelve a medir.
  // Ronda 28: entera es entera y con 24 px de aire bajo la cabecera (quedaba a 1-2 px).
  for (let vuelta = 0; vuelta < 3; vuelta++) {
    const r = giga.getBoundingClientRect();
    const tope = html.scrollHeight - innerHeight; // el scroll al final
    const arriba = r.top + scrollY - tope, abajo = r.bottom + scrollY - tope; // la gigante, en pantalla
    const techo = fondoBanda(banda), piso = suelo();
    // Fuera: la barra fija del teléfono está a la vista y el pie le deja su hueco. Ronda 28: con los puntos de venta
    // debajo de la compra, es lo que pasa en casi todas las pantallas.
    if (abajo <= techo) { if (piso < innerHeight) html.classList.add('fin-con-barra'); return; }
    if (arriba >= techo + AIRE_FIN && abajo <= piso) return; // entera
    const sale = Math.ceil(abajo - techo) + 1; // aire que la saca por arriba
    const entra = Math.ceil(techo + AIRE_FIN - arriba) + 1; // lo que hay que apretar para que entre
    const cabe = holgura(grieta, 'marginBottom') + holgura(fecha, 'marginTop');
    if (entra <= cabe && abajo + entra <= piso) { html.style.setProperty('--pie-menos', `${entra}px`); return; }
    if (vuelta === 0 && innerWidth >= 768) { html.classList.add('fin-justo'); continue; }
    if (vuelta === 1 && innerWidth >= 768) {
      // Lo que falta sale de la gigante (su alto va con su letra). Ronda 27: la fecha ya no baja: va de margen a
      // margen en todos los anchos (pie-ancho a 1280 dejaba 434 px a la derecha).
      const grandes = pildora.offsetHeight;
      const k = 1 - (entra - cabe + 4) / grandes;
      if (k >= 0.4) { html.style.setProperty('--fin-k', k.toFixed(4)); continue; }
    }
    html.style.removeProperty('--fin-k');
    html.classList.remove('fin-justo');
    // Ronda 25: la gigante sale por arriba y al final de la página la barra fija sigue a la vista (en-entradas
    // no está): el pie guarda debajo el alto de la barra, como cada sección, y la barra no tapa la línea
    // legal (fin-de-pagina a 320 × 568). Ese pie ya sube la gigante: el aire que falta se mide después.
    if (piso < innerHeight) html.classList.add('fin-con-barra');
    const falta = Math.ceil(giga.getBoundingClientRect().bottom + scrollY - (html.scrollHeight - innerHeight) - techo) + 1;
    html.style.setProperty('--pie-extra', `${Math.max(0, vuelta || piso < innerHeight ? falta : sale)}px`);
    return;
  }
}

// Ronda 16: lo que va encima de la pieza (el título «Entradas promocionales» y «Ya a la venta…»)
// tampoco se queda cortado bajo la banda al final de la página (a 1920 × 1200 el título asomaba
// partido). Línea a línea, de arriba abajo: si asoma a medias, el pie gana el aire justo para
// sacarla por arriba, siempre que la pieza siga entera; si no, se aprieta lo que quede de aire
// para que entre. Se mide con la pieza ya colocada por finDePagina.
function finSinCortes(lineas: HTMLElement[], pieza: HTMLElement, banda: HTMLElement | null) {
  const html = document.documentElement;
  const px = (n: string) => parseFloat(html.style.getPropertyValue(n)) || 0;
  for (const el of lineas) {
    const tope = html.scrollHeight - innerHeight;
    const r = el.getBoundingClientRect();
    const arriba = r.top + scrollY - tope, abajo = r.bottom + scrollY - tope;
    const techo = fondoBanda(banda);
    if (abajo <= techo || arriba >= techo) continue; // fuera o entera
    const p = pieza.getBoundingClientRect();
    const sale = Math.ceil(abajo - techo) + 1;
    if (p.top + scrollY - tope - sale >= techo) { html.style.setProperty('--pie-extra', `${px('--pie-extra') + sale}px`); continue; }
    const entra = Math.ceil(techo - arriba) + 1;
    if (px('--pie-extra') >= entra) html.style.setProperty('--pie-extra', `${px('--pie-extra') - entra}px`);
    else html.style.setProperty('--pie-menos', `${px('--pie-menos') + entra}px`);
  }
}

// La cabecera tiene dos estados (estilos en site.css): transparente arriba del todo y, en cuanto
// la página se mueve, una barra con su banda de ground que ya no se va, ni al bajar ni al subir.
// Va con el scroll del motor (Lenis, o el nativo con movimiento reducido), sin listener propio.
const CABECERA_ARRIBA = ARRIBA; // px: la franja que la portada deja libre bajo la cabecera
function cabecera() {
  if (!document.querySelector('[data-cabecera]')) return;
  const root = document.documentElement.classList;
  let fondo = window.scrollY > CABECERA_ARRIBA;
  root.toggle('cabecera-fondo', fondo); // al cargar a media página (recarga, ancla): ya es la barra
  const off = onScroll(({ y }) => {
    const lejos = y > CABECERA_ARRIBA;
    if (lejos !== fondo) { fondo = lejos; root.toggle('cabecera-fondo', fondo); }
  });
  // La compra de la portada pasa a la cabecera en el píxel en que el cartel empieza a apagarse
  // (lo mide el escenario: lona.compraHasta); sin escenario, cuando la banda la tapa. La
  // gigante de Entradas manda mientras está entera (intervaloEntera): entonces la cabecera no
  // lleva compra y la barra fija del teléfono se aparta (en-entradas).
  const fija = document.querySelector<HTMLElement>('.cabecera--inicio .cabecera__der');
  const banda = document.querySelector<HTMLElement>('.cabecera__izq');
  const enPagina = gsap.utils.toArray<HTMLElement>('[data-compra-en-pagina]');
  if (!fija || !enPagina.length) return () => { off(); root.remove('cabecera-fondo'); };
  const sts: ScrollTrigger[] = []; // los que quitan la compra a la cabecera
  let gigante: ScrollTrigger | null = null; // la de Entradas, a la vista
  // Con las placas del cambio de página cerradas, la cabecera lleva la compra (site.css la enseña
  // con placas-cerradas) y la de la página sigue en su sitio, debajo: el cambio (src/motion/paso.ts)
  // quita las placas-cerradas en el fotograma en que la placa la deja entera a la vista.
  // Ronda 20: el relevo entre la compra del cartel y la de la cabecera ya no es un salto: la compra
  // recorre el camino entre los dos sitios (0,55 s, power2.inOut, solo transform), siempre por
  // encima de la banda de la cabecera, y sigue habiendo una sola, entera.
  //   sube: en el fotograma del cambio la de la cabecera aparece en el sitio y al tamaño de la del
  //         cartel y sube hasta el suyo.
  //   baja: la de la cabecera baja hasta el sitio de la del cartel y, al llegar, se cambian (la del
  //         cartel, que va bajo la banda, no puede salir de ella). Mientras baja la cabecera sigue
  //         llevando la compra; si a medio camino se vuelve a subir, regresa desde donde va.
  // Sin vuelo con movimiento reducido, con las placas del cambio de página o en el arranque.
  const enCartel = document.querySelector<HTMLElement>('[data-hero] [data-compra-en-pagina] .pill');
  const enCabecera = fija.querySelector<HTMLElement>('.pill') ?? fija;
  let antes: boolean | null = null;
  let vuelo: gsap.core.Tween | null = null;
  let bajando: gsap.core.Tween | null = null;
  const centro = (el: HTMLElement) => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height }; };
  const aLaVista = (r: { y: number; h: number }) => r.h > 0 && r.y + r.h / 2 > 0 && r.y - r.h / 2 < innerHeight;
  const suelta = () => gsap.set(fija, { clearProps: 'transform' });
  // Ronda 24: el camino de la compra no pasa por encima del rótulo. En línea recta, entre la cabecera y la
  // taquilla del cartel cruzaba la T de FEST (vuelo-sube a 1440 × 900). Mientras la compra está a la altura
  // del rótulo, su borde izquierdo se queda a 16 px de la T; se aparta con suavidad (en los 48 px de
  // antes y de después) y solo si a la derecha cabe entera. Se mide en cada fotograma: el rótulo sube con
  // la portada mientras dura el vuelo.
  const rotulo = document.querySelector<Element>('[data-hero] .hero__rotulo');
  // Ronda 25: y tampoco pisa los retratos. Al volver a la portada cruzaba la cabeza de Rosee M (vuelo-sube a
  // 1440 × 900). Cuando la taquilla del cartel queda a la derecha del rótulo (en la mesa ancha), en la franja
  // de los retratos (encima del rótulo, unos 0,42 de su ancho de alto) la compra va por el margen derecho,
  // más allá de la cara de Rosee M (que acaba a ~0,10 del ancho del rótulo a la derecha de este; el pelo y el
  // hombro siguen debajo), y se encoge lo justo para caber: a 1440 × 900, al 85 %; a 1280 y 1920 no se encoge.
  // Entra y sale de la franja en 48 px, y en los extremos del vuelo pesa menos (de 0 a 1 en el primer y el
  // último 12 % del recorrido, suave): sale y llega a su tamaño y sitio sin golpe de escala.
  const cabe = (v: number) => Math.min(1, Math.max(0, v));
  const esquiva = (pv?: number) => {
    if (!rotulo) return;
    const x = gsap.getProperty(fija, 'x') as number, y = gsap.getProperty(fija, 'y') as number, s = gsap.getProperty(fija, 'scale') as number;
    const c = enCabecera.getBoundingClientRect(), t = rotulo.getBoundingClientRect();
    if (!t.width || !c.width || !s) return;
    const w = c.width, cx0 = c.left + c.width / 2;
    let cx = cx0, s2 = s;
    const hueco = Math.max(t.top - c.bottom, c.top - t.bottom); // negativo: a la misma altura
    const peso = 1 - cabe(hueco / 48);
    const minimo = t.right + 16 + w / 2;
    if (peso > 0 && cx < minimo && minimo + w / 2 <= innerWidth - 8) cx += (minimo - cx) * peso;
    const destino = enCartel?.parentElement?.getBoundingClientRect();
    const p = pv ?? (bajando ?? vuelo)?.progress() ?? 0.5;
    if (destino && destino.left + destino.width / 2 > t.right) {
      const banda = { top: t.top - 0.42 * t.width, bottom: t.top, right: t.right + 0.10 * t.width };
      const e = cabe(Math.min(p, 1 - p) / 0.12);
      const pesoB = (1 - cabe(Math.max(banda.top - c.bottom, c.top - banda.bottom) / 48)) * e * e * (3 - 2 * e);
      if (pesoB > 0) {
        const w0 = w / s, libre = innerWidth - 8 - (banda.right + 8);
        const sMin = Math.max(0.6, Math.min(s, libre / w0));
        s2 = s + (sMin - s) * pesoB;
        const w2 = w0 * s2, cxB = Math.min(Math.max(cx, banda.right + 8 + w2 / 2), innerWidth - 8 - w2 / 2);
        cx += (cxB - cx) * pesoB;
      }
    }
    if (cx === cx0 && s2 === s) return;
    gsap.set(fija, { x: x + (cx - cx0), y, scale: s2, force3D: true });
  };
  // Ronda 27: en la mesa, entre la taquilla y la cabecera la compra va con el scroll (lona.compraVuela, de
  // lona.ts): en el primer píxel sale de la taquilla y llega a la cabecera antes de que el paño derecho alcance su
  // camino. Con su reloj de 0,55 s quedaba a medio vuelo sobre la tela que cierra (lona-d-y0060). Al volver,
  // el mismo camino al revés. Un salto que no pasa por el tramo (un ancla, Inicio) sigue con el vuelo de antes.
  let enTramo = -1e9; // la última vez (ms) que la compra estuvo a medio tramo
  const tramoVuela = (y: number) => {
    const v = lona.compraVuela;
    if (!v || !enCartel || root.contains('placas-cerradas') || gigante?.isActive || prefersReducedMotion()) return -1;
    return Math.min(1, Math.max(0, (y - v.de) / Math.max(1, v.a - v.de)));
  };
  let conScroll = false;
  const vuelaConScroll = (y: number) => {
    const p = tramoVuela(y);
    if (p <= 0 || p >= 1) { if (conScroll) { conScroll = false; suelta(); } return; }
    enTramo = performance.now();
    if (vuelo) { vuelo.kill(); vuelo = null; }
    if (bajando) { bajando.kill(); bajando = null; }
    conScroll = true;
    const ahora = centro(enCabecera);
    const de = { x: ahora.x - (gsap.getProperty(fija, 'x') as number), y: ahora.y - (gsap.getProperty(fija, 'y') as number), h: enCabecera.offsetHeight };
    const a = centro(enCartel!.parentElement!);
    if (!de.h) return;
    const q = p * p * (3 - 2 * p), s1 = enCartel!.offsetHeight / de.h;
    gsap.set(fija, { x: (a.x - de.x) * (1 - q), y: (a.y - de.y) * (1 - q), scale: s1 + (1 - s1) * q, force3D: true });
    esquiva(q);
  };
  const offVuela = onScroll(({ y }) => vuelaConScroll(y));
  let creados = false;
  const sync = () => {
    // Ronda 25: ScrollTrigger.create llama a onToggle en el acto si el trigger nace activo, antes de que esté
    // en sts: con la lista a medias la compra se daba por libre, subía a la cabecera y a los 0,15 s bajaba
    // volando a la taquilla (d-00 frente a d-01). Hasta que están todos creados, nada.
    if (!creados) return;
    const cubierta = root.contains('placas-cerradas');
    const libre = !sts.some((st) => st.isActive);
    root.toggle('en-entradas', !cubierta && Boolean(gigante?.isActive));
    const puede = Boolean(enCartel) && antes !== null && !cubierta && !gigante?.isActive && !prefersReducedMotion();
    if (bajando) {
      if (!libre && !cubierta) return; // sigue bajando
      bajando.kill();
      bajando = null;
      if (libre && !cubierta) {
        // Se vuelve a subir a medio camino: regresa desde donde va.
        vuelo = gsap.to(fija, { x: 0, y: 0, scale: 1, duration: 0.35, ease: ease.inOut, onComplete: () => { suelta(); vuelo = null; } });
        antes = true;
        return;
      }
      suelta();
    }
    const cambia = antes !== null && libre !== antes;
    // Solo un cambio de verdad toca el vuelo anterior: sync también corre tras cada refresh. Si la
    // compra subía y se vuelve a bajar, baja desde donde va (sin terminar la subida de golpe).
    if (cambia && vuelo) {
      vuelo.kill();
      vuelo = null;
      if (libre || !puede) suelta();
    }
    // Ronda 27: si el scroll acaba de pasar por el tramo, la compra ya está en la taquilla: sin vuelo.
    const porTramo = performance.now() - enTramo < 150 || (tramoVuela(window.scrollY) > 0 && tramoVuela(window.scrollY) < 1);
    if (cambia && !libre && puede && !porTramo) {
      // El centro de la de la cabecera sin el vuelo en curso (la escala va sobre su centro).
      const ahora = centro(enCabecera);
      const de = { x: ahora.x - (gsap.getProperty(fija, 'x') as number), y: ahora.y - (gsap.getProperty(fija, 'y') as number), h: enCabecera.offsetHeight };
      const a = centro(enCartel!.parentElement!); // la caja de la del cartel (la píldora está apartada)
      if (aLaVista(ahora) && aLaVista(a) && de.h) {
        antes = false;
        // Ronda 22: el destino sigue a la del cartel. Si la página sigue bajando durante los 0,55 s,
        // la portada sube con ella mientras dura su lectura (es sticky con top: -lectura) y la del
        // cartel con la portada; con el destino del primer fotograma la compra llegaba a donde estaba
        // el cartel y saltaba al cambiarse (74-75 px a 667 × 375). El desplazamiento sale del scroll.
        // force3D: en su capa mientras vuela, como con gsap.to (con gsap.set y transform 2D se repintaba
        // la cabecera en cada fotograma: ~100 ms a 667 × 375).
        const x0 = gsap.getProperty(fija, 'x') as number, y0 = gsap.getProperty(fija, 'y') as number;
        const s0 = gsap.getProperty(fija, 'scale') as number, s1 = enCartel!.offsetHeight / de.h;
        const lectura = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lectura')) || 0;
        const sube = (y: number) => Math.min(Math.max(y, 0), lectura);
        const desde = sube(window.scrollY);
        const k = { p: 0 };
        bajando = gsap.to(k, {
          p: 1, duration: 0.55, ease: ease.inOut,
          onUpdate: () => {
            // Ronda 23: la compra sigue al cartel con peso p (el desplazamiento · p², no · p): llega al
            // mismo sitio (sin salto) y en la primera mitad del vuelo va casi por su camino fijo. Siguiéndolo
            // desde el principio, a 667 × 375 el scroll adelanta al vuelo, la compra vuelve a la cabecera a
            // medio camino y ese giro daba fotogramas de 100-114 ms en 5 de 5 bajadas (GPU real); con p²,
            // ninguno de más de 50 ms en 5 de 5 (.shots/pasada23-vuelta/p21-loaf.mjs, p23-vuelo667.mjs).
            const dy = (sube(window.scrollY) - desde) * k.p;
            gsap.set(fija, { x: x0 + (a.x - de.x - x0) * k.p, y: y0 + (a.y - dy - de.y - y0) * k.p, scale: s0 + (s1 - s0) * k.p, force3D: true });
            esquiva();
          },
          onComplete: () => {
            bajando = null;
            root.toggle('compra-fija', false);
            fija.inert = !root.contains('placas-cerradas');
            suelta();
          },
        });
        return;
      }
      suelta();
    }
    // Con tramo, un salto que lo pasa entero (scrollTo, un ancla) no vuela: la tela ya está ahí y la compra
    // aparece en la cabecera en ese fotograma.
    const de = cambia && libre && puede && !porTramo && tramoVuela(window.scrollY) < 0 ? centro(enCartel!) : null;
    root.toggle('compra-fija', libre);
    fija.inert = !(libre || cubierta);
    antes = libre;
    if (!de || !aLaVista(de)) return;
    const a = centro(enCabecera);
    if (!aLaVista(a) || !a.h) return;
    vuelo = gsap.fromTo(fija, { x: de.x - a.x, y: de.y - a.y, scale: de.h / a.h }, {
      x: 0, y: 0, scale: 1, duration: 0.55, ease: ease.inOut,
      onUpdate: esquiva,
      onComplete: () => { suelta(); vuelo = null; },
    });
  };
  const giga = enPagina.find((el) => el.classList.contains('pill--giga'));
  // Al final de la página se mide la pieza entera (la píldora y las dos líneas que cuelgan de
  // ella): o se ve entera o no se ve, nunca la franja sola bajo la cabecera.
  const mideFin = () => {
    if (!giga) return;
    const pieza = giga.closest<HTMLElement>('[data-fin-compra]') ?? giga;
    finDePagina(pieza, banda);
    const seccion = pieza.closest('section');
    if (seccion) finSinCortes([...seccion.querySelectorAll<HTMLElement>('.entradas__titulo, .entradas__venta')], pieza, banda);
  };
  // Ronda 19: sin la medida de arranque. El motor hace siempre un refresh justo después de montar la
  // página (al cargar y en cada cambio) y su refreshInit ya mide: antes se medía dos veces.
  ScrollTrigger.addEventListener('refreshInit', mideFin);
  for (const el of enPagina) {
    const st = ScrollTrigger.create({ ...(el === giga ? intervaloEntera : intervaloCompra)(el, banda), onToggle: sync });
    if (el === giga) gigante = st;
    sts.push(st);
  }
  // Tras un refresh (cambio de tamaño, fuentes cargadas) se vuelve a mirar cuando todos los
  // triggers ya se han medido: a mitad de refresh su estado es el de la página en scroll 0.
  const trasRefresh = () => gsap.delayedCall(0.05, sync);
  ScrollTrigger.addEventListener('refresh', trasRefresh);
  window.addEventListener('placas', sync);
  creados = true;
  sync();
  return () => {
    off();
    offVuela();
    ScrollTrigger.removeEventListener('refresh', trasRefresh);
    ScrollTrigger.removeEventListener('refreshInit', mideFin);
    document.documentElement.style.removeProperty('--pie-extra');
    document.documentElement.style.removeProperty('--pie-menos');
    document.documentElement.style.removeProperty('--fin-k');
    document.documentElement.classList.remove('fin-justo', 'fin-con-barra');
    window.removeEventListener('placas', sync);
    gsap.killTweensOf(sync);
    if (vuelo) vuelo.progress(1);
    bajando?.kill();
    suelta();
    sts.forEach((st) => st.kill());
    fija.inert = false;
    root.remove('cabecera-fondo', 'compra-fija', 'en-entradas');
  };
}

// Las grietas entre secciones y las cifras rotas crujen una vez, al entrar en pantalla: aquí solo
// se pone la clase; el golpe seco y la suelta lenta son transiciones de site.css. Con movimiento
// reducido no hay nada que poner: ya están rotas. Una cifra dentro de un texto partido en líneas
// (el titular del 404) se rehace cada vez que SplitText vuelve a partir (al cargar la fuente, al
// cambiar el ancho): la clase va entonces en el texto partido, que no se rehace, y site.css la
// lee desde ahí (.is-rota .rota).
function crujidos() {
  if (prefersReducedMotion()) return;
  const els = [...new Set(gsap.utils.toArray<HTMLElement>('[data-cruje]').map((el) => el.closest<HTMLElement>('[data-split]') ?? el))];
  if (!els.length) return;
  const sts = els.map((el) => ScrollTrigger.create({
    trigger: el,
    // clamp(): si la página acaba antes de que la cifra llegue al 82 % (2027 en el pie a 390 × 844,
    // que se queda justo en esa línea), el disparo se pone al final del scroll y la cifra se parte igual.
    // data-cruje="62" (el mapa) cambia la línea: su luz espera a que se vea el plano.
    start: `clamp(top ${el.dataset.cruje || 82}%)`,
    once: true,
    onEnter: () => el.classList.add('is-rota'),
  }));
  return () => { sts.forEach((st) => st.kill()); els.forEach((el) => el.classList.remove('is-rota')); };
}

// Line-up: en escritorio la foto del marco es la del nombre que cruza el centro de la
// pantalla (o el que señala el puntero).
function lineup() {
  const rows = gsap.utils.toArray<HTMLElement>('[data-dj]');
  const caras = gsap.utils.toArray<HTMLElement>('[data-cara]');
  if (!rows.length) return;
  // La foto nueva entra con su cortinilla por encima de la anterior, que se queda quieta debajo
  // hasta quedar tapada (site.css). El orden de apilado es el de llegada: si se pasa deprisa por
  // varios nombres, cada foto tapa a la que había, nunca reaparece una más vieja.
  let z = 1;
  const botones: (HTMLButtonElement | null)[] = rows.map(() => null);
  // Ronda 23: con movimiento, el cambio de retrato pasa por la grieta del nombre que se pone. La grieta
  // de la fila cruza el retrato a su misma altura (acotada al 15-85 % del marco), con la forma y el
  // espejo de la de esa fila: el retrato que se va se parte por ella en dos mitades (copias suyas, solo
  // recortadas y desplazadas: la cara no se deforma) y el nuevo entra por la grieta como una franja que
  // se abre hasta cubrirlo todo. Un solo valor (u, lo que se ha abierto la franja) en el reloj de GSAP,
  // expo.out en 0,9 s (el --cortina de antes): el primer golpe lleva casi toda la apertura. Las mitades
  // se apartan al 35 % de u, siempre por detrás de la franja: entre ellas nunca asoma el fondo.
  // Si llega otro cambio a medio camino, el anterior se corta: se quitan las mitades y el retrato que
  // entraba queda entero, y el nuevo cambio parte de él.
  // Ronda 24: entre las dos fotos va una franja de hielo opaca. La franja nueva traía la foto nueva pegada a
  // las mitades de la vieja y, a la altura del cuello, se leía una cabeza sobre el cuerpo de otro
  // (retrato-1440x900-0042) o dos caras a la vez por la grieta (0124). Ahora la grieta se abre en hielo:
  // el hielo va siempre por delante de la foto nueva (12 puntos del marco) y la foto entra por dentro de
  // él, así que la vieja y la nueva nunca se tocan y lo que cambia de cara lo hace al paso del hielo. Es
  // el mismo tween que parte la vieja: foto, hielo y mitades se mueven juntos, como un solo golpe. El hielo lleva la esquirla de la foto nueva. Solo se recorta y se mueve
  // lo que ya había: las caras no se tocan.
  const marco = caras[0]?.parentElement ?? null;
  let corte: gsap.core.Tween | null = null;
  let mitades: HTMLElement[] = [];
  let hielo: HTMLElement | null = null;
  const cierra = () => {
    corte?.kill(); corte = null;
    mitades.forEach((m) => m.remove()); mitades = [];
    hielo?.remove(); hielo = null;
    caras.forEach((cara) => cara.style.removeProperty('clip-path'));
  };
  const QUIEBRO = [[0.38, 1.1], [0.66, -0.7], [0.27, 0.5], [0.55, -1.5], [0.72, 0.9], [0.31, -0.4]];
  const GROSOR = [0.3, 0.9, 0.4, 1.8, 0.25, 0.6, 1.3, 0.3, 0.8, 0.2, 0.5];
  // La grieta de la fila i, en el marco: a la altura de la de la fila (acotada al 15-85 %), con su espejo.
  const grietaDe = (i: number) => {
    const fila = rows[i].querySelector<HTMLElement>('.dj__grieta');
    const m = marco!.getBoundingClientRect();
    const g = fila?.getBoundingClientRect();
    const yc = g && m.height ? gsap.utils.clamp(15, 85, ((g.top + g.height / 2 - m.top) / m.height) * 100) : 50;
    const espejo = i % 3; // como .dj__grieta--a, --b (de lado) y --c (boca abajo)
    // Ronda 28: el trazo de la fila tiene los quiebros a distancias parecidas y con la misma altura; ampliado al
    // marco se leía como un serrucho. Aquí va con menos altura y con un quiebro menor entre cada dos, a un sitio
    // distinto cada vez (QUIEBRO: dónde cae y cuánto se aparta).
    const pts = crestas.filter((_, n) => n !== 2 && n !== 6 && n !== 7).map(([px, d]): [number, number] => [espejo === 1 ? 100 - px : px, yc + (espejo === 2 ? -d : d) * 13]).sort((p, q) => p[0] - q[0])
      .flatMap((p, n, t): [number, number][] => { const s = t[n + 1]; if (!s) return [p]; const [en, dy] = QUIEBRO[n % QUIEBRO.length]; return [p, [p[0] + (s[0] - p[0]) * en, p[1] + (s[1] - p[1]) * en + dy]]; });
    const linea = (dy: number) => pts.map(([px, py]) => `${px}% ${py + dy}%`);
    /** Un borde del hielo: a `dy` del trazo más un grosor distinto en cada punto (GROSOR). lado: -1 arriba, 1 abajo.
     *  Con `rama` > 0, de tres puntos sale una astilla fina de ese largo. */
    const borde = (dy: number, grueso: number, lado: 1 | -1, rama = 0) => pts.flatMap(([px, py], n) => {
      const y = py + lado * (dy + grueso * GROSOR[(n + (lado > 0 ? 3 : 0)) % GROSOR.length]);
      const punto = `${px}% ${y}%`;
      return rama && n % 9 === (lado > 0 ? 7 : 4) ? [punto, `${px + 3.2 * lado}% ${y + lado * rama}%`, `${px + 0.9}% ${y}%`] : [punto];
    });
    return { yc, linea, borde, m, g };
  };
  // Ronda 27: la grieta del nombre es la que corta el marco. Al cambiar de DJ, la grieta que ya está bajo el
  // nombre se alarga hacia la izquierda, cruza el hueco hasta el marco a su misma altura y el retrato se parte
  // por ella cuando llega (CHISPA s después). Antes el corte del marco tenía la forma de la grieta de la fila,
  // pero nada los unía a la vista y el line-up se leía como foto fija y lista (crítico de la pasada 25). Es una
  // línea de luz de 3 px dentro de la fila (se va con ella si la página sigue): solo scale y opacity.
  const CHISPA = 0.12;
  const chispa = (i: number) => {
    // Ronda 28: si aún queda la del cambio anterior, se quita: una sola a la vez.
    chispas.forEach((t) => t.progress(1));
    // La caja de la grieta aún viene de la izquierda (entra con translate): su borde es el de la fila.
    const { m, g } = grietaDe(i);
    const fila = rows[i].getBoundingClientRect();
    if (!g || fila.left - m.right < 8) return;
    const el = document.createElement('i');
    el.className = 'lineup__chispa';
    el.setAttribute('aria-hidden', 'true');
    el.style.left = `${m.right - 2 - fila.left}px`;
    el.style.width = `${fila.left - m.right + 30}px`;
    el.style.top = `${g.top + g.height / 2 - fila.top - 1}px`;
    rows[i].append(el);
    chispas = [gsap.timeline({ onComplete: () => el.remove() })
      .fromTo(el, { scaleX: 0 }, { scaleX: 1, duration: CHISPA, ease: ease.crack, force3D: true })
      .to(el, { opacity: 0, duration: 0.45, ease: ease.soft }, '+=0.18')];
  };
  let chispas: gsap.core.Timeline[] = [];
  // Las dos mitades de un retrato: copias suyas, solo recortadas y desplazadas (la cara no se deforma).
  const copias = (de: HTMLElement) => {
    const zMitad = ++z;
    return [0, 1].map(() => {
      const copia = de.cloneNode(true) as HTMLElement;
      copia.removeAttribute('data-cara');
      copia.setAttribute('aria-hidden', 'true');
      copia.style.zIndex = String(zMitad);
      de.after(copia);
      return copia;
    });
  };
  const parte = (de: HTMLElement | null, a: HTMLElement, i: number) => {
    const { yc, linea, borde } = grietaDe(i);
    // Cada mitad se recorta por la grieta y por el borde del marco: lo que se aparta se esconde tras el
    // borde, no se sale de él (el recorte va en sus coordenadas: compensa su propio desplazamiento).
    const arriba = (d: number) => `polygon(-5% ${d - 5}%, 105% ${d - 5}%, ${linea(0).reverse().join(', ')})`;
    const abajo = (d: number) => `polygon(${linea(0).join(', ')}, 105% ${105 - d}%, -5% ${105 - d}%)`;
    // Ronda 27: sin retrato anterior (vuelve Rosee M después de «Y con»), el nuevo entra igual por su grieta.
    mitades = de ? copias(de) : [];
    hielo = document.createElement('div');
    hielo.className = 'lineup__hielo';
    hielo.setAttribute('aria-hidden', 'true');
    hielo.innerHTML = '<b></b><i></i>';
    hielo.style.zIndex = String(++z);
    hielo.style.clipPath = getComputedStyle(a.querySelector('.filo') ?? a).getPropertyValue('--esquirla').trim() || 'none';
    a.before(hielo);
    const placa = hielo.lastElementChild as HTMLElement;
    const brillo = hielo.firstElementChild as HTMLElement;
    a.style.zIndex = String(++z);
    const fin = Math.max(yc, 100 - yc) + 6; // el borde de la franja pasa los dos lados del marco
    const k = { u: 0 };
    const pinta = () => {
      // La foto nueva se abre por dentro del hielo y las mitades de la vieja quedan fuera: las dos caras nunca se
      // tocan. Ronda 28: el hielo mide de 1,3 a 3,7 puntos del marco según el sitio (2 de media) y su brillo,
      // medio más, con astillas. Antes era una placa de 6 puntos, igual de punta a punta, con 2,5 de brillo: dos bandas
      // dentadas sobre los ojos (chispa-1024-0216).
      const sale = Math.min(1, k.u / 2), f = Math.max(0, k.u - 1), g = 1.5 * sale;
      placa.style.clipPath = `polygon(${[...borde(f, g, -1), ...borde(f, g, 1).reverse()].join(', ')})`;
      brillo.style.clipPath = `polygon(${[...borde(f + 0.5 * sale, g, -1, 5 * sale), ...borde(f + 0.5 * sale, g, 1, 4 * sale).reverse()].join(', ')})`;
      a.style.clipPath = `polygon(${[...linea(-f), ...linea(f).reverse()].join(', ')})`;
      if (!mitades.length) return;
      // Las mitades se apagan mientras la franja se abre: fuera de la esquirla nueva (cada DJ tiene la
      // suya) el canto de la vieja no se queda hasta el final para irse de golpe.
      const d = 0.35 * k.u, apaga = gsap.utils.clamp(0, 1, 1.6 * (1 - k.u / fin));
      mitades[0].style.clipPath = arriba(d);
      mitades[1].style.clipPath = abajo(d);
      gsap.set(mitades[0], { yPercent: -d, opacity: apaga, force3D: true });
      gsap.set(mitades[1], { yPercent: d, opacity: apaga, force3D: true });
    };
    pinta();
    // La foto nueva tiene que pasar los dos bordes del marco aunque vaya 2 puntos por detrás. Empieza cuando
    // llega la grieta de la fila (chispa).
    corte = gsap.to(k, { u: fin + 2, duration: 0.9, delay: CHISPA, ease: ease.out, onUpdate: pinta, onComplete: cierra });
  };
  const activate = (i: number) => {
    const de = caras.find((cara) => cara.classList.contains('is-activa'));
    const a = caras[i];
    cierra();
    const conMarco = Boolean(marco && document.documentElement.classList.contains('motion') && matchMedia('(min-width: 768px)').matches);
    const corta = Boolean(a && de !== a && conMarco);
    rows.forEach((row, n) => row.classList.toggle('is-activo', n === i));
    botones.forEach((boton, n) => boton?.setAttribute('aria-pressed', String(n === i)));
    if (corta) { chispa(i); parte(de ?? null, a, i); }
    caras.forEach((cara, n) => {
      const on = n === i;
      if (on && !corta && !cara.classList.contains('is-activa')) cara.style.zIndex = String(++z);
      cara.classList.toggle('is-activa', on);
      cara.setAttribute('aria-hidden', String(!on));
    });
  };
  // El nombre activo sale de la posición, no de eventos de entrada y salida: es el último cuya
  // fila ha cruzado la línea del 55 % de la pantalla. Así también acierta cuando la página salta
  // (un ancla, la tecla Fin, el scroll sin suavizado del movimiento reducido), que es cuando un
  // trigger se cruza entero sin llegar a estar activo y la foto se quedaba en la primera.
  // Ronda 28: el final del line-up se queda fijo (site.css, .lineup--fija) cuando el bloque llega al borde de abajo del
  // marco. En una pantalla alta (2560 × 1440) Rosee M se quedaría fija por debajo del 55 % y su retrato no saldría
  // nunca: la línea baja lo justo para que se ponga 40 px antes.
  const seccion = document.querySelector<HTMLElement>('.lineup');
  const bloque = document.querySelector<HTMLElement>('[data-lineup-fija]');
  const mideBloque = () => {
    if (!seccion || !bloque) return;
    seccion.style.setProperty('--bloque', `${bloque.offsetHeight}px`);
    seccion.classList.add('lineup--fija');
  };
  mideBloque();
  ScrollTrigger.addEventListener('refreshInit', mideBloque);
  const linea = () => {
    const centro = innerHeight * 0.55;
    if (!marco || !bloque || !marco.offsetHeight) return centro;
    const ultima = rows[rows.length - 1].getBoundingClientRect().top - bloque.getBoundingClientRect().top;
    return Math.max(centro, parseFloat(getComputedStyle(marco).top) + marco.offsetHeight - bloque.offsetHeight + ultima + 40);
  };
  const lineas = rows.map((row) => ScrollTrigger.create({ trigger: row, start: () => `top ${linea()}px`, invalidateOnRefresh: true }));
  // Lo que quedaría partido bajo la cabecera con el bloque fijo, y el scroll en que la toca: se apaga ahí.
  let cortadas: { el: HTMLElement; y: number }[] = [];
  const mideCortadas = () => {
    cortadas.forEach(({ el }) => el.classList.remove('is-cortada'));
    cortadas = [];
    if (!seccion || !bloque || !marco?.offsetHeight) return;
    const techo = document.querySelector('.cabecera__izq')?.getBoundingClientRect().bottom ?? 0;
    const b = bloque.getBoundingClientRect().top, quieto = parseFloat(getComputedStyle(bloque).top) || 0;
    const natural = seccion.getBoundingClientRect().top + scrollY + parseFloat(getComputedStyle(seccion).paddingTop);
    for (const el of [document.querySelector<HTMLElement>('.lineup__cab'), ...rows]) {
      const t = el?.querySelector<HTMLElement>('.lineup__titulo, .dj__nombre')?.getBoundingClientRect();
      if (!el || !t) continue;
      const arriba = t.top - b + quieto;
      if (arriba < techo && arriba + t.height > techo) cortadas.push({ el, y: natural + t.top - b - techo });
    }
  };
  let porPosicion = -1;
  let conFoco = false; // mientras el foco está en una fila, manda el foco: el scroll no cambia la foto
  const sync = (self: ScrollTrigger) => {
    const y = self.scroll();
    cortadas.forEach((c) => c.el.classList.toggle('is-cortada', y >= c.y));
    if (conFoco) return;
    let i = 0;
    lineas.forEach((linea, n) => { if (y >= linea.start) i = n; });
    if (i !== porPosicion) { porPosicion = i; activate(i); } // entre cambio y cambio manda el puntero
  };
  const lista = ScrollTrigger.create({
    trigger: rows[0].parentElement,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: sync,
    onRefresh: (self) => { mideCortadas(); sync(self); },
    onToggle: sync,
  });
  // Los retratos del marco que no están puestos tienen área cero (su cortinilla es un clip-path
  // cerrado) y la carga diferida del navegador no los ve: no se pedían hasta ponerse, y la primera
  // vez la cortinilla barría una esquirla vacía. Se piden todos cuando la lista está a una
  // pantalla de entrar, solo donde hay marco.
  const antes = ScrollTrigger.create({
    trigger: rows[0].parentElement,
    start: 'top 200%',
    once: true,
    onEnter: () => {
      if (!matchMedia('(min-width: 768px)').matches) return;
      caras.forEach((cara) => cara.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }));
    },
  });
  const triggers = [...lineas, lista, antes];
  const off: (() => void)[] = [];
  if (!isTouch()) rows.forEach((row, i) => {
    const enter = () => activate(i);
    row.addEventListener('pointerenter', enter);
    off.push(() => row.removeEventListener('pointerenter', enter));
  });
  // Donde hay marco (desde 768 px; ronda 23, antes 900), cada nombre es un botón de verdad, dentro de su h3: pone su
  // retrato y aria-pressed dice cuál está puesto. Se monta aquí y no en el HTML porque sin JS o en
  // el móvil no hay marco (la foto va junto al nombre) y sería un control que no hace nada. Con el
  // teclado, el foco ya pone el retrato, igual que señalar la fila con el puntero; pulsarlo
  // (Intro, espacio o clic) lo deja puesto.
  const conMarco = matchMedia('(min-width: 768px)');
  const monta = () => rows.forEach((row, i) => {
    const nombre = row.querySelector<HTMLElement>('.dj__nombre');
    const boton = botones[i];
    if (!nombre) return;
    if (conMarco.matches && !boton) {
      const nuevo = document.createElement('button');
      nuevo.type = 'button';
      nuevo.className = 'dj__boton';
      nuevo.setAttribute('aria-pressed', String(row.classList.contains('is-activo')));
      nuevo.append(...nombre.childNodes);
      nombre.append(nuevo);
      botones[i] = nuevo;
      nuevo.addEventListener('click', () => activate(i));
      // Solo el foco del teclado: un clic del ratón también enfoca, pero ahí ya manda el puntero.
      // La fila lleva is-foco mientras tanto: es lo que la enciende (site.css), igual que el puntero.
      nuevo.addEventListener('focus', () => { if (!nuevo.matches(':focus-visible')) return; conFoco = true; row.classList.add('is-foco'); activate(i); });
      // Al salir de la lista vuelve a mandar la posición; de un nombre a otro no hay nada que deshacer.
      nuevo.addEventListener('blur', (e) => {
        row.classList.remove('is-foco');
        if (botones.includes(e.relatedTarget as HTMLButtonElement)) return;
        conFoco = false;
        porPosicion = -1;
        sync(lista);
      });
    } else if (!conMarco.matches && boton) {
      nombre.append(...boton.childNodes);
      boton.remove();
      botones[i] = null;
    }
  });
  const desmonta = () => rows.forEach((row, i) => {
    const boton = botones[i];
    row.classList.remove('is-foco');
    if (!boton) return;
    row.querySelector('.dj__nombre')?.append(...boton.childNodes);
    boton.remove();
    botones[i] = null;
  });
  monta();
  conMarco.addEventListener('change', monta);
  off.push(() => { conMarco.removeEventListener('change', monta); desmonta(); });
  return () => { ScrollTrigger.removeEventListener('refreshInit', mideBloque); seccion?.classList.remove('lineup--fija'); cortadas.forEach(({ el }) => el.classList.remove('is-cortada')); cierra(); chispas.forEach((t) => t.progress(1)); chispas = []; triggers.forEach((t) => t.kill()); off.forEach((fn) => fn()); caras.forEach((cara) => cara.style.removeProperty('z-index')); };
}

// La preferencia vive con el reloj de reposo y persiste al cambiar de página.
function pausaAmbiente() {
  const boton = document.querySelector<HTMLButtonElement>('[data-ambiente]');
  if (!boton || prefersReducedMotion()) return;
  const pinta = () => {
    boton.setAttribute('aria-pressed', String(idle.paused));
    boton.dataset.ayuda = idle.paused ? site.ambient.resume : site.ambient.pause;
  };
  const alterna = () => { idle.paused = !idle.paused; pinta(); };
  pinta();
  boton.hidden = false;
  boton.addEventListener('click', alterna);
  return () => boton.removeEventListener('click', alterna);
}

// El toque corto. Con el dedo, el pulsado (:active) espera 90 ms antes de verse (site.css, --toque)
// para que empezar un scroll sobre un botón no lo encienda; un toque rápido se levanta antes y no
// se veía nada. Al levantar el dedo se pone .is-pulsada 150 ms: el mismo relleno y el mismo
// crujido, sin espera. pointerup solo llega si el gesto fue un toque: si acabó en scroll, el
// navegador manda pointercancel. No retrasa nada: el clic y la navegación siguen su curso.
function toqueCorto() {
  const QUE = '.pill, .enlace, .marca, .placa, .kigumi, .mapa__todo, .dia__lugar';
  let x = 0, y = 0;
  const pendientes = new Map<Element, gsap.core.Tween>();
  const baja = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
  const sube = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    if (Math.hypot(e.clientX - x, e.clientY - y) > 10) return;
    const el = (e.target as Element | null)?.closest?.(QUE);
    if (!el) return;
    pendientes.get(el)?.kill();
    el.classList.add('is-pulsada');
    pendientes.set(el, gsap.delayedCall(0.15, () => { el.classList.remove('is-pulsada'); pendientes.delete(el); }));
  };
  document.addEventListener('pointerdown', baja, { passive: true });
  document.addEventListener('pointerup', sube, { passive: true });
  return () => {
    document.removeEventListener('pointerdown', baja);
    document.removeEventListener('pointerup', sube);
    pendientes.forEach((tween, el) => { tween.kill(); el.classList.remove('is-pulsada'); });
    pendientes.clear();
  };
}

export function startUI() {
  // Ronda 28: la página nueva llega con el botón de pausa escondido (sin JS no hace nada) y se enseñaba al arrancar:
  // en el cambio de página desaparecía y, en el teléfono, «Line-up» y «El día» se iban 52 px y volvían. Pasa ya puesto.
  document.addEventListener('astro:before-swap', (e) => {
    const boton = e.newDocument.querySelector<HTMLButtonElement>('[data-ambiente]');
    if (!boton || document.querySelector<HTMLElement>('[data-ambiente]')?.hidden !== false) return;
    boton.hidden = false;
    boton.setAttribute('aria-pressed', String(idle.paused));
    boton.dataset.ayuda = idle.paused ? site.ambient.resume : site.ambient.pause;
  });
  onPage(() => {
    const cleanups = [cuentaAtras(), cabecera(), lineup(), crujidos(), pausaAmbiente(), toqueCorto()];
    return () => cleanups.forEach((fn) => fn?.());
  });
}
