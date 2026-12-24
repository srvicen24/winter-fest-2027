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
  let origen: DOMRect;
  let x = 0, arriba = 0, ancho = 0, alto = 0;
  let movil = false, margenSalida = 0;
  // Ronda 41: el vuelo no pasa por encima de ningún texto ni logo. Antes salía a los 44 px de scroll y cruzaba el cartel
  // entero por el margen derecho (unos 740 px a 1440 × 900): pisaba «DJ Llamas» y el logo de Rosée M en todos los anchos
  // de mesa, y a 1024 no hay margen por el que pasar (el logo llega a 18 px del borde). Ahora la compra del cartel sube
  // con la página y la de la cabecera la releva cuando todo lo que hay escrito entre las dos (el rótulo, los siete, los
  // logos: `tope` es el pie del más bajo) ya ha pasado bajo la banda: el vuelo es el último tramo (80 px a 1440, unos
  // 380 a 2560), por encima de la banda y sin nada debajo. Al subir la página, lo mismo al revés, y el pie de ese texto
  // empuja a la compra (`empuja`): por rápido que se suba, sale de la banda siempre por debajo de él, con AIRE de por medio.
  const AIRE = 12;
  let empuja = false;
  // Y al volver de la 404 arriba del todo, donde ese camino cruzaría el cartel entero, la de la cabecera no vuela: se
  // retira hacia arriba (`despide`, 0,29 s), como al llegar a Entradas, mientras la placa de abajo descubre la del cartel.
  let despide = 0;
  // Ronda 40: la barra del teléfono se va en cuanto la gigante de Entradas entra entera en pantalla, y vuelve cuando la
  // gigante se acerca al corte por el que va a salir. Antes las dos convivían enteras 150 px de scroll a cada lado,
  // entrara o saliera. La retirada y la vuelta van en el reloj de la página (0,29 s). Hacia un corte, la vuelta se adelanta
  // lo que la gigante recorre en ANTICIPA (ADELANTO_MIN como poco: la velocidad del dedo se estima con retraso), y la
  // barra ya está puesta cuando la gigante empieza a cortarse: sigue habiendo siempre una compra entera, sin saltos.
  // En la mesa no cambia nada: la convivencia de la píldora de la cabecera y la gigante la decidió Vicente.
  const MARGEN_BARRA = 24, ENTRA = 4, ANTICIPA = 0.45, ADELANTO_MIN = 110;
  let vel = 0, rumbo = 0, tAnterior = 0, yAnterior = scrollY, margenBarra = 0, altoBarra = 0;
  let reposo: gsap.core.Tween | undefined;
  const pinta = () => {
    const enPortada = vuelo === 0;
    const fuera = retiro === 1;
    root.toggle('compra-fija', !enPortada && !fuera);
    root.toggle('en-entradas', fuera);
    root.toggle('compra-relevo', enPortada && despide > 0);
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
    if (enPortada && despide > 0) {
      const p = curva(1 - despide);
      fija.style.transform = `translateY(${p * -145}%)`;
      fija.style.opacity = String(1 - p);
      return;
    }
    fija.style.removeProperty('opacity');
    if (enPortada || vuelo === 1) {
      fija.style.removeProperty('transform');
      return;
    }
    // El origen sigue al cartel: los dos cantos derechos se acercan y la caja toma el tamaño de su destino.
    const p = curva(vuelo);
    // Los últimos 80 ms ya transcurren dentro de la banda.
    const vertical = curva(limita(vuelo / .85));
    const sy = 1 + (origen.height / alto - 1) * (1 - p);
    const centro = origen.y - y + origen.height / 2; // el de la compra del cartel, en pantalla
    let cy = arriba + Math.max(0, centro - arriba) * (1 - vertical);
    // El pie del texto de encima, con su aire, es un tope que baja con la página: la compra nunca queda por encima de él
    // fuera de su sitio en la cabecera, y tampoco más abajo que la del cartel.
    if (empuja) cy = Math.max(arriba, Math.min(centro, Math.max(cy, arriba - alto / 2 + umbral - y + alto * sy / 2)));
    const w = ancho + (origen.width - ancho) * (1 - p);
    const derecha = x + ancho / 2 + (origen.right - x - ancho / 2) * (1 - p);
    fija.style.transform = `translate3d(${derecha - w / 2 - x}px,${cy - arriba}px,0) scale(${w / ancho},${sy})`;
  };
  function tick(_: number, ms: number) {
    const paso = (v: number, fin: number, duracion: number) =>
      limita(v + (fin ? 1 : -1) * ms / duracion);
    vuelo = paso(vuelo, destino, 540);
    retiro = paso(retiro, guardar, 290);
    despide = paso(despide, 0, 290);
    pinta();
    if (vuelo === destino && retiro === guardar && !despide) gsap.ticker.remove(tick);
  }
  function sync(pos: number, inmediato = false) {
    y = pos;
    const cubierta = root.contains('placas-cerradas');
    const fijo = Number(cubierta || y > umbral);
    // Un margen de salida permite recuperar la barra antes de que el botón
    // de Entradas se corte. Si un salto lo rebasa, la compra ya está entera.
    const distancia = Math.min(y - desde, hasta - y);
    let ocultar = Number(!cubierta && distancia >= margenSalida);
    let limite = margenSalida ? limita(distancia / margenSalida) : 0;
    if (movil && margenSalida > MARGEN_BARRA) {
      const ahora = performance.now(), dt = ahora - tAnterior;
      vel = dt > 0 && dt < 150 ? vel * 0.5 + Math.abs(y - yAnterior) / dt * 500 : 0; // px/s, suavizada
      // El rumbo es el último sentido del scroll y se recuerda parado: entre dos arrastres del dedo no cambia nada.
      if (y > yAnterior) rumbo = 1; else if (y < yAnterior) rumbo = -1;
      tAnterior = ahora; yAnterior = y;
      const adelanto = Math.min(margenBarra, Math.max(ADELANTO_MIN, vel * ANTICIPA));
      // Dos cortes. Por arriba, la cabecera. Por abajo, la línea de la barra (y, con la barra retirada, el borde de la
      // pantalla, un alto de barra más abajo). Hacia el corte al que va, la barra espera con todo el adelanto; del que se
      // aleja, se va enseguida: en cuanto la gigante asoma entera sobre la barra (ENTRA) o deja atrás la cabecera.
      const arribaLibre = hasta - y, sobreLaBarra = y - desde, hastaElBorde = sobreLaBarra + altoBarra;
      const mArriba = rumbo > 0 ? Math.max(MARGEN_BARRA, adelanto) : MARGEN_BARRA;
      const mAbajo = rumbo < 0 ? adelanto : ENTRA;
      ocultar = Number(!cubierta && arribaLibre >= mArriba && sobreLaBarra >= mAbajo);
      // La red de seguridad: el último tramo antes de cada corte va atado al dedo (24 px, o lo que se recorre en 80 ms), por
      // si el reloj no ha acabado. Subiendo, el corte de abajo es la línea de la barra; bajando, el borde de la pantalla.
      limite = limita(Math.min(arribaLibre, rumbo < 0 ? sobreLaBarra : hastaElBorde) / Math.max(MARGEN_BARRA, Math.min(margenBarra, vel * 0.08)));
      // Parado un rato, el adelanto por velocidad se recoge: queda el mínimo.
      reposo?.kill();
      if (vel > ADELANTO_MIN / ANTICIPA && distancia > -altoBarra) reposo = gsap.delayedCall(0.6, () => sync(scrollY));
    }
    // Ronda 41: si la compra del cartel sale por arriba con el vuelo a medias (ahora empieza a 150 px de ahí), el vuelo
    // no se corta: la caja ya está en su sitio de la cabecera (el origen no baja de ahí) y termina de tomar su tamaño.
    const salto = retiro > limite;
    if (!inmediato && !salto && fijo === destino && ocultar === guardar) return;
    // La despedida solo vale con la compra en el cartel: si la página ya pide la de la cabecera, se corta.
    if (fijo || inmediato) despide = 0;
    destino = fijo;
    guardar = ocultar;
    if (inmediato || cubierta || prefersReducedMotion()) {
      vuelo = destino;
      retiro = guardar;
    } else {
      retiro = Math.min(retiro, limite);
      if (guardar) vuelo = 1;
    }
    pinta();
    if (vuelo !== destino || retiro !== guardar || despide) gsap.ticker.add(tick);
    else gsap.ticker.remove(tick);
  }
  const mide = () => {
    movil = !!barra.offsetHeight;
    origen = cartel.getBoundingClientRect();
    origen.y += scrollY;
    ancho = fija.offsetWidth;
    alto = fija.offsetHeight;
    x = fija.offsetLeft + ancho / 2;
    arriba = fija.offsetTop + alto / 2;
    umbral = ancho && origen.width && origen.bottom <= innerHeight + 1 ? 44 : -1;
    // Lo escrito entre la compra del cartel y la de la cabecera: lo que cae en la franja que barre el vuelo (de un
    // canto al otro de las dos cajas, con su aire) y por encima de la del cartel. El relevo espera a que el pie del más
    // bajo, con su aire, llegue al canto de arriba de la compra de la cabecera; y nunca a que la del cartel se corte.
    empuja = false;
    if (umbral > 0) {
      const izq = Math.min(origen.left, x - ancho / 2) - AIRE, der = Math.max(origen.right, x + ancho / 2) + AIRE;
      let tope = -Infinity;
      const letras = document.createRange(); // un párrafo mide lo que su caja; sus letras, lo que se ve
      for (const el of document.querySelectorAll('.hero__palabra, .hero__navares, .hero__mas li, .cartel__nombre > span')) {
        if (el.matches('.hero__navares, li')) letras.selectNodeContents(el);
        const r = (el.matches('.hero__navares, li') ? letras : el).getBoundingClientRect();
        if (r.width && r.right > izq && r.left < der && r.bottom + scrollY <= origen.top) tope = Math.max(tope, r.bottom + scrollY);
      }
      if (tope > 0) {
        umbral = Math.max(umbral, Math.min(tope + AIRE - fija.offsetTop, origen.top - fondoBanda(banda) - 4));
        empuja = true;
      }
    }
    const r = entradas?.getBoundingClientRect();
    desde = r?.width ? r.bottom + scrollY - suelo() : Infinity;
    hasta = r?.width ? r.top + scrollY - fondoBanda(banda) : -Infinity;
    margenSalida = Math.max(0, Math.min(150, (hasta - desde) * .28));
    // Ronda 36: si la página acaba con la gigante entera pero dentro de ese margen (1024 × 1366), el margen se ciñe
    // para que ahí la barra ya se haya ido y no queden dos compras a la vez.
    const tope = document.documentElement.scrollHeight - innerHeight, alFinal = Math.min(tope - desde, hasta - tope);
    if (alFinal > 0) margenSalida = Math.min(margenSalida, Math.floor(alFinal));
    // Hasta dónde puede adelantarse la vuelta de la barra del teléfono: casi media zona, para que a velocidad media la
    // haga entera el reloj y no el último tramo atado al dedo.
    margenBarra = Math.max(margenSalida, Math.min(300, (hasta - desde) * .45));
    if (alFinal > 0) margenBarra = Math.min(margenBarra, Math.floor(alFinal));
    altoBarra = movil ? Math.max(0, innerHeight - suelo()) : 0;
    sync(scrollY, true);
  };
  // Ronda 40: al abrirse las placas del cambio de página, la compra de la cabecera no cambia de sitio en un fotograma
  // (entonces volvía a la portada volando). Con las placas cerradas, el cambio sigue siendo inmediato.
  // Ronda 41: arriba del todo ese vuelo cruzaba el cartel entero (los logos, los siete) y, a medio camino, la compra se
  // quedaba suelta junto a la T. La del cartel la descubre la placa de abajo, como al resto de la página; la de la
  // cabecera se retira hacia arriba en 0,29 s, como hace al llegar a Entradas. Si la página está más abajo del umbral,
  // la compra ya está donde debe y no se mueve.
  const placas = () => {
    const cerradas = root.contains('placas-cerradas');
    if (!cerradas && vuelo === 1 && !retiro && umbral >= 0 && scrollY <= umbral && !prefersReducedMotion()) {
      vuelo = destino = 0;
      despide = 1;
      pinta();
      gsap.ticker.add(tick);
      return;
    }
    sync(scrollY, cerradas);
  };
  const offFin = onRefresh(mideFin, 'antes');
  const offMide = onRefresh(mide);
  window.addEventListener('placas', placas);
  mide();
  const offCompra = onScroll(s => sync(s.y));
  return () => {
    off();
    offCompra();
    reposo?.kill();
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
    root.remove('cabecera-fondo', 'compra-fija', 'en-entradas', 'compra-relevo');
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
