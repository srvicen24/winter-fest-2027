import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ARRIBA } from './lona';
import { idle } from './idle';
import { countdown, site } from '../data/site';
import { isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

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
      return Math.round(el.getBoundingClientRect().top + scrollY - fondoBanda(banda)) + 1;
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

// Ronda 16: lo que va encima de la pieza (el título «Entradas» y «Ya a la venta…»)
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
  // Ronda 29: con el dedo la banda se oscurece con los primeros 24 px de scroll, no en 0,3 s desde los 16: en un gesto
  // rápido las caras de la portada pasaban por debajo del menú antes de que terminara.
  const cab = isTouch() ? document.querySelector<HTMLElement>('.cabecera__izq') : null;
  let velo = -1;
  const oscurece = (y: number) => { const v = Math.round(Math.min(1, Math.max(0, y / 24)) * 20) / 20; if (v !== velo) { velo = v; cab?.style.setProperty('--banda', String(v)); } };
  oscurece(window.scrollY);
  const off = onScroll(({ y }) => {
    oscurece(y);
    const lejos = y > CABECERA_ARRIBA;
    if (lejos !== fondo) { fondo = lejos; root.toggle('cabecera-fondo', fondo); }
  });
  // La compra de la portada sube con la fecha. La fija toma el relevo
  // cuando deja de caber entera, igual que al salir de Entradas.
  const fija = document.querySelector<HTMLElement>('.cabecera--inicio .cabecera__der');
  const banda = document.querySelector<HTMLElement>('.cabecera__izq');
  const enPagina = gsap.utils.toArray<HTMLElement>('[data-compra-en-pagina]');
  if (!fija || !enPagina.length) return () => { off(); root.remove('cabecera-fondo'); };
  const sts: ScrollTrigger[] = []; // los que quitan la compra a la cabecera
  let gigante: ScrollTrigger | null = null; // la de Entradas, a la vista
  let creados = false;
  const sync = () => {
    if (!creados) return;
    const cubierta = root.contains('placas-cerradas');
    const entera = Boolean(gigante?.isActive);
    const libre = !sts.some(st => st.isActive);
    root.toggle('en-entradas', !cubierta && entera);
    root.toggle('compra-fija', libre);
    fija.inert = !(libre || cubierta);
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
    ScrollTrigger.removeEventListener('refresh', trasRefresh);
    ScrollTrigger.removeEventListener('refreshInit', mideFin);
    document.documentElement.style.removeProperty('--pie-extra');
    document.documentElement.style.removeProperty('--pie-menos');
    document.documentElement.style.removeProperty('--fin-k');
    document.documentElement.classList.remove('fin-justo', 'fin-con-barra');
    window.removeEventListener('placas', sync);
    gsap.killTweensOf(sync);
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
  const QUE = '.pill, .enlace, .marca, .placa, .kigumi, .mapa__todo, .dia__lugar, .menu__boton';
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
    const cleanups = [cuentaAtras(), cabecera(), crujidos(), pausaAmbiente(), toqueCorto()];
    return () => cleanups.forEach((fn) => fn?.());
  });
}
