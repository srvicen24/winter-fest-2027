import { gsap } from 'gsap';
import { ARRIBA } from './lona';
import { idle } from './idle';
import { countdown } from '../data/cuenta';
import { alPasar, isTouch, onPage, onRefresh, onScroll, prefersReducedMotion } from '../engine';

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

const fondoBanda = (banda: HTMLElement | null) => banda?.getBoundingClientRect().bottom ?? 0;
// La barra se mueve. Medimos su sitio en reposo, incluso durante una inversión.
const suelo = () => {
  const caja = document.querySelector<HTMLElement>('.barra-movil__caja');
  const barra = caja?.offsetParent;
  return caja && barra instanceof HTMLElement ? barra.offsetTop + caja.offsetTop : innerHeight;
};

// El final de la página. Con el scroll al tope, la gigante queda entera o fuera del todo, nunca
// cortada por la banda de la cabecera. Se mide en cada refresh, antes que los disparos, con el
// pie a su medida:
//   - que se vea entera: en la mesa se aprieta lo que la rodea (fin-justo) y, si no basta, baja su letra
//     lo justo (--fin-k);
//   - si no, que salga entera por arriba: el pie gana aire encima de la sierra (--pie-extra).
// Con los puntos de venta y el mapa debajo, solo hace falta en pantallas muy altas.
const AIRE_FIN = 24;
function finDePagina(giga: HTMLElement, banda: HTMLElement | null) {
  const html = document.documentElement;
  // Ronda 19: se escribe solo lo que cambia. Cada escritura en <html> invalida el estilo de toda la
  // página y la medida siguiente lo recalcula entero (en el cambio de página, 4-8 ms cada vez).
  const pon = (n: string, v: string) => { if (html.style.getPropertyValue(n) !== v) html.style.setProperty(n, v); };
  pon('--pie-extra', '0px');
  if (html.style.getPropertyValue('--fin-k')) html.style.removeProperty('--fin-k');
  if (html.classList.contains('fin-justo')) html.classList.remove('fin-justo');
  if (html.classList.contains('fin-con-barra')) html.classList.remove('fin-con-barra');
  if (!document.querySelector('.pie--inicio')) return;
  const pildora = giga.querySelector<HTMLElement>('.pill--giga') ?? giga;
  // Hasta tres vueltas: en la mesa se aprieta lo que rodea a la gigante (fin-justo, site.css), después baja su letra (--fin-k: 1280 × 720, 1366 × 768) y se vuelve a medir.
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
    if (vuelta === 0 && innerWidth >= 768) { html.classList.add('fin-justo'); continue; }
    if (vuelta === 1 && innerWidth >= 768) {
      // Lo que falta sale de la gigante (su alto va con su letra).
      const grandes = pildora.offsetHeight;
      const k = 1 - (entra + 4) / grandes;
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
// sacarla por arriba, siempre que la pieza siga entera; si no, se devuelve aire del que haya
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
  const fija = document.querySelector<HTMLElement>('.cabecera--inicio .cabecera__der');
  const banda = document.querySelector<HTMLElement>('.cabecera__izq');
  const barra = document.querySelector<HTMLElement>('[data-barra-movil]');
  const cartel = document.querySelector<HTMLElement>('.hero__compra .pill');
  const rotulo = document.querySelector('.hero__rotulo');
  const entradas = document.querySelector<HTMLElement>('[data-compra-en-pagina]:not(.hero__compra)');
  if (!fija || !cartel || !barra) return () => { off(); root.remove('cabecera-fondo'); };
  const giga = entradas?.matches('.pill--giga') ? entradas : null;
  // Al final de la página se mide la pieza entera (la píldora y las dos líneas que cuelgan de
  // ella): o se ve entera o no se ve, nunca la franja sola bajo la cabecera.
  const mideFin = () => {
    if (!giga) return;
    const pieza = giga.closest<HTMLElement>('[data-fin-compra]') ?? giga;
    finDePagina(pieza, banda);
    const seccion = pieza.closest('section');
    if (seccion) finSinCortes([...seccion.querySelectorAll<HTMLElement>('.entradas__titulo, .entradas__venta')], pieza, banda);
  };
  // Dos recorridos reversibles. El scroll elige el destino y el reloj de la página
  // recorre la distancia pendiente, también cuando se suelta la rueda entre medias.
  const curva = (t: number) => t * t * (3 - 2 * t);
  const limita = (t: number) => Math.max(0, Math.min(1, t));
  let desde = Infinity, hasta = -Infinity, umbral = -1;
  let vuelo = 1, retiro = 0, destino = 1, guardar = 0;
  let y = scrollY;
  let origen: DOMRect, titulo: DOMRect;
  let x = 0, arriba = 0, ancho = 0, alto = 0;
  let movil = false, borde = 0, margenSalida = 0;
  const pinta = () => {
    const enPortada = vuelo === 0;
    const fuera = retiro === 1;
    root.toggle('compra-fija', !enPortada && !fuera);
    root.toggle('en-entradas', fuera);
    fija.inert = enPortada || fuera;
    barra.inert = fuera;
    if (retiro > 0) {
      const el = movil ? barra : fija;
      const p = curva(retiro);
      el.style.transform = `translateY(${p * (movil ? 100 : -145)}%)`;
      el.style.opacity = String(1 - p);
      return;
    }
    barra.style.removeProperty('transform');
    barra.style.removeProperty('opacity');
    fija.style.removeProperty('opacity');
    if (enPortada || vuelo === 1) {
      fija.style.removeProperty('transform');
      return;
    }
    // El origen sigue al cartel. Apartamos el canto antes de alcanzar la T,
    // dejando también espacio para la cara que hay encima del rótulo.
    const p = curva(vuelo);
    // Los últimos 80 ms ya transcurren dentro de la banda. Incluso con la T
    // justo debajo, el botón puede recuperar todo su ancho sin pisarla.
    const vertical = curva(limita(vuelo / .85));
    const cy = arriba + Math.max(0, origen.y - y + origen.height / 2 - arriba) * (1 - vertical);
    const debajo = curva(limita((cy - (titulo.bottom - y) - origen.height / 2) / 54));
    const margen = (1 - debajo) * curva(limita((1 - vuelo) / .2));
    const cara = curva(limita((titulo.top - y - cy + 40) / 120));
    const hueco = Math.max(ancho * .65, borde - titulo.right - 12 - cara * titulo.width * .095);
    const w = ancho + (origen.width - ancho) * (1 - p);
    const dx = (origen.right - x - ancho / 2) * (1 - p);
    const derecha = x + ancho / 2 + dx;
    const anchoActual = w + (Math.min(w, hueco) - w) * margen;
    const cx = derecha + (borde - derecha) * margen - anchoActual / 2;
    const sy = (1 + (origen.height / alto - 1) * (1 - p)) * anchoActual / w;
    fija.style.transform = `translate3d(${cx - x}px,${cy - arriba}px,0) scale(${anchoActual / ancho},${sy})`;
  };
  function tick(_: number, ms: number) {
    const paso = (v: number, fin: number, duracion: number) =>
      limita(v + (fin ? 1 : -1) * ms / duracion);
    vuelo = paso(vuelo, destino, 540);
    retiro = paso(retiro, guardar, 290);
    pinta();
    if (vuelo === destino && retiro === guardar) gsap.ticker.remove(tick);
  }
  function sync(pos: number, inmediato = false) {
    y = pos;
    const cubierta = root.contains('placas-cerradas');
    const fijo = Number(cubierta || y > umbral);
    // Un margen de salida permite recuperar la barra antes de que el botón
    // de Entradas se corte. Si un salto lo rebasa, la compra ya está entera.
    const distancia = Math.min(y - desde, hasta - y);
    const ocultar = Number(!cubierta && distancia >= margenSalida);
    const limite = margenSalida ? limita(distancia / margenSalida) : 0;
    const salto = retiro > limite || (vuelo < 1 && y >= origen.bottom);
    if (!inmediato && !salto && fijo === destino && ocultar === guardar) return;
    destino = fijo;
    guardar = ocultar;
    if (inmediato || cubierta || prefersReducedMotion()) {
      vuelo = destino;
      retiro = guardar;
    } else {
      retiro = Math.min(retiro, limite);
      if (y >= origen.bottom || guardar) vuelo = 1;
    }
    pinta();
    if (vuelo !== destino || retiro !== guardar) gsap.ticker.add(tick);
    else gsap.ticker.remove(tick);
  }
  const mide = () => {
    movil = !!barra.offsetHeight;
    borde = document.documentElement.clientWidth - 8;
    origen = cartel.getBoundingClientRect();
    origen.y += scrollY;
    titulo = rotulo?.getBoundingClientRect() ?? new DOMRect();
    titulo.y += scrollY;
    ancho = fija.offsetWidth;
    alto = fija.offsetHeight;
    x = fija.offsetLeft + ancho / 2;
    arriba = fija.offsetTop + alto / 2;
    umbral = ancho && origen.width && origen.bottom <= innerHeight + 1 ? 44 : -1;
    const r = entradas?.getBoundingClientRect();
    desde = r?.width ? r.bottom + scrollY - suelo() : Infinity;
    hasta = r?.width ? r.top + scrollY - fondoBanda(banda) : -Infinity;
    margenSalida = Math.max(0, Math.min(150, (hasta - desde) * .28));
    // Ronda 36: si la página acaba con la gigante entera pero dentro de ese margen (1024 × 1366), el margen se ciñe
    // para que ahí la barra ya se haya ido y no queden dos compras a la vez.
    const tope = document.documentElement.scrollHeight - innerHeight, alFinal = Math.min(tope - desde, hasta - tope);
    if (alFinal > 0) margenSalida = Math.min(margenSalida, Math.floor(alFinal));
    sync(scrollY, true);
  };
  const placas = () => sync(scrollY, true);
  const offFin = onRefresh(mideFin, 'antes');
  const offMide = onRefresh(mide);
  window.addEventListener('placas', placas);
  mide();
  const offCompra = onScroll(s => sync(s.y));
  return () => {
    off();
    offCompra();
    gsap.ticker.remove(tick);
    offMide();
    offFin();
    document.documentElement.style.removeProperty('--pie-extra');
    document.documentElement.style.removeProperty('--fin-k');
    document.documentElement.classList.remove('fin-justo', 'fin-con-barra');
    window.removeEventListener('placas', placas);
    for (const el of [fija, barra]) {
      el.inert = false;
      el.style.removeProperty('transform');
      el.style.removeProperty('opacity');
    }
    root.remove('cabecera-fondo', 'compra-fija', 'en-entradas');
  };
}

// Las grietas entre secciones y las cifras rotas crujen una vez, al entrar en pantalla: aquí solo
// se pone la clase; el golpe seco y la suelta lenta son transiciones de site.css. Con movimiento
// reducido no hay nada que poner: ya están rotas. Una cifra dentro de un texto partido en líneas
// (el titular del 404) se rehace cada vez que el titular se vuelve a partir (al cargar la fuente, al
// cambiar el ancho): la clase va entonces en el texto partido, que no se rehace, y site.css la
// lee desde ahí (.is-rota .rota).
function crujidos() {
  if (prefersReducedMotion()) return;
  const els = [...new Set(gsap.utils.toArray<HTMLElement>('[data-cruje]').map((el) => el.closest<HTMLElement>('[data-split]') ?? el))];
  if (!els.length) return;
  // Con tope: si la página acaba antes de que la pieza llegue al 82 % (la grieta del pie en una pantalla alta), el
  // disparo se pone al final del scroll y cruje igual.
  // data-cruje="62" (el mapa) o "72" (la noche de El día) cambia la línea: su luz espera a que se vea la pieza.
  const quita = els.map((el) => alPasar(el, Number(el.dataset.cruje) || 82, () => el.classList.add('is-rota'), { tope: true }));
  return () => { quita.forEach((fn) => fn()); els.forEach((el) => el.classList.remove('is-rota')); };
}

// La preferencia vive con el reloj de reposo y persiste al cambiar de página. Los dos textos del botón vienen en su
// marcado (Cabecera.astro), no de site.ts.
const ayuda = (boton: HTMLElement) => (idle.paused ? boton.dataset.ayudaSigue : boton.dataset.ayudaPausa) ?? '';
function pausaAmbiente() {
  const boton = document.querySelector<HTMLButtonElement>('[data-ambiente]');
  if (!boton || prefersReducedMotion()) return;
  const pinta = () => {
    boton.setAttribute('aria-pressed', String(idle.paused));
    boton.dataset.ayuda = ayuda(boton);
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
  const QUE = '.pill, .enlace, .marca, .kigumi, .mapa__todo, .tecla, .menu__boton';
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
    boton.dataset.ayuda = ayuda(boton);
  });
  onPage(() => {
    const cleanups = [cuentaAtras(), cabecera(), crujidos(), pausaAmbiente(), toqueCorto()];
    return () => cleanups.forEach((fn) => fn?.());
  });
}
