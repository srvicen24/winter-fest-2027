// La lona. Un solo progreso posiciona el tejido, el techo, la cabina y el mensaje.
// Los barridos y el vaivén leen la misma fase de reposo que la nieve.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { enLibre, onPage, prefersReducedMotion } from '../engine';
import { idle } from './idle';
import { calientaMuestras } from './calienta';

export const ARRIBA = 16;
export const lona: { open: number; compraHasta: number; compraVuela: { de: number; a: number } | null } = { open: 0, compraHasta: Infinity, compraVuela: null };
export function islaEnPortada() {
  const box = document.querySelector('[data-hero-isla]')?.getBoundingClientRect();
  return box ? { x: box.x, y: box.y, w: box.width, h: box.height } : null;
}

function tramo(y: number, a: number, b: number) {
  const p = Math.min(1, Math.max(0, (y - a) / (b - a)));
  return p * p * (3 - 2 * p);
}
// Ronda 17: la tela cerrada del todo (la pantalla solo tela) duraba unos 60 px de scroll en la mesa y
// 50 en el teléfono: la curva suave se demoraba al final del cierre y al principio de la apertura.
// Ahora cierra acelerando (llega de golpe, como un telón del que se tira) y abre de un tirón que se
// frena después. Solo tela queda unos 20 px.
function cierra(y: number, b: number) { const x = Math.min(1, Math.max(0, y / b)); return x * x; }
function abre(y: number, a: number, b: number) { const x = Math.min(1, Math.max(0, (y - a) / (b - a))); return 1 - (1 - x) * (1 - x); }
// El progreso p en que abre(p, a, b) vale v (la curva es monótona: bisección).
function cuando(v: number, a: number, b: number) {
  let lo = a, hi = b;
  for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2; if (abre(m, a, b) < v) lo = m; else hi = m; }
  return hi;
}
// Tramos del progreso. La tela cierra del todo en CIERRA: la portada sigue entera hasta ese
// fotograma y la sala aparece en él, bajo tela opaca. Abre de ABRE a ABIERTA.
// Ronda 15: el tramo es más corto (185 svh en la mesa, 175 en el teléfono) y la tela abre antes,
// para que no haya más de unos 0,4 pantallas de scroll con solo tela. En el teléfono «19:30» ocupa
// casi todo el ancho y solo cabe con la tela abierta del todo: allí abre en menos recorrido.
// Ronda 18: el tramo es de media pantalla (150 svh: 0,5 H de recorrido) y no tiene trozos muertos.
// Cada tramo de scroll trae algo: la tela cierra (0 a 0,18), abre (0,2 a 0,68; 0,4 en el teléfono)
// y con ella entran el día y la hora; el lugar y la frase llegan después (0,46 y 0,6, o cuando
// caben) y las bombillas se encienden hasta el 0,92. Antes la escena estaba completa en el 0,45 y
// no cambiaba hasta el 1: unos 410 px quietos en la mesa y 280 en el teléfono.
// Ronda 27: la tela cierra en 0,1 (45 px a 1440 × 900; antes 0,18, ~81 px) y abre desde 0,12. Entre los 45 y
// los 105 px la portada convivía con media tela: los paños tapaban JAVI BOSS y ROSEE M y «Y con» salía cortado
// (lona-d-y0060). El tramo de solo tela sigue siendo de 0,02.
const CIERRA = .1, ABRE = .12, ABIERTA = .68, ABIERTA_MOVIL = .4, LUCES = .92;
const BASE = [.24, .27, .46, .6]; // lo antes que entra cada rótulo: día, hora, lugar, frase
// Ronda 17: lo que tarda cada rótulo en aparecer, en píxeles de scroll. Corto, para que un scroll
// que se para no deje un rótulo a medias. La salida, igual.
const ENTRA_PX = 70, SALE_PX = 70;
// Ronda 19: lo que la portada sigue subiendo en el teléfono una vez que los créditos han salido
// enteros de detrás de la barra, antes de que empiece a cerrarse la tela.
const LEE = 80;
// Ronda 24: cuándo se precalienta la lona (s). Al cargar la página, enseguida (0,2 s tras arrancar) y sin
// esperar un momento libre: con los haces, las bombillas y el filo en imágenes ya no hay degradados caros que
// compilar, y lo que queda (15-54 ms por programa, todos en paralelo) se paga junto a la entrada de la
// portada, que aún compila los suyos. Con 1,2 s y un momento libre llegaba a los ~1,65-2,2 s de cargar en el
// teléfono (CPU 4x), y un dedo a los 0,8 s pagaba esos programas en plena bajada (59-94 ms). Al llegar desde
// otra página (el 404) se mantiene lo de antes, para no caer en mitad de la transición.
const CALOR_CARGA = .2, CALOR_PASO = 1.2;
let cargaInicial = true;
// Solo donde los créditos empiezan tapados de verdad (más de 40 px bajo la barra: 320 × 568, 375 × 667).
// A 390 × 844 asoman enteros en reposo (les faltan 3 px) y el tramo no cambia.
const TAPADOS = 40;

function flota() {
  if (prefersReducedMotion()) return;
  const off = gsap.utils.toArray<HTMLElement>('[data-flota]').map(el => {
    const tick = () => {
      if (!idle.paused) el.style.transform = `translate3d(${-idle.x * 18}px,${Math.sin(idle.t * .7) * 7 - idle.y * 12}px,0)`;
    };
    const st = ScrollTrigger.create({
      trigger: el.closest('section, footer') ?? el, start: 'top bottom', end: 'bottom top',
      onToggle: self => self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)
    });
    if (st.isActive) gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); el.style.removeProperty('transform'); };
  });
  return () => off.forEach(f => f());
}

// La máscara se solicita después de pintar el reparto. Hasta tenerla, ningún haz.
function luzCartel(img: HTMLImageElement) {
  let cancelada = false;
  const el = document.querySelector<HTMLElement>('.haces--cielo')!;
  const mq = matchMedia('(min-width:768px) and (min-aspect-ratio:1/1),(orientation:landscape) and (max-height:500px)');
  let encendido: gsap.core.Tween | undefined;
  const encender = () => {
    const mask = new Image();
    mask.src = (mq.matches ? el.dataset.ancho : el.dataset.alto)!;
    mask.decode().then(() => {
      if (cancelada) return;
      document.documentElement.classList.add('luces');
      encendido = gsap.to(el, {opacity:1, duration:.75, ease:'power2.out',overwrite:true});
    }).catch(() => {});
  };
  // Ronda 20: los haces se encienden en el primer momento libre tras pintar el reparto (con un tope
  // de 1 s), no en mitad de la entrada: su primer pintado coincidía con ella en frío.
  let suelta: (() => void) | undefined;
  const espera = gsap.delayedCall(.42, () => { suelta = enLibre(encender); }).pause();
  img.decode().then(() => { if (!cancelada) espera.restart(true); }).catch(() => {});
  mq.addEventListener('change', encender);
  return () => {
    cancelada = true;
    mq.removeEventListener('change', encender);
    espera.kill();
    suelta?.();
    encendido?.kill();
    document.documentElement.classList.remove('luces');
  };
}

export function startLona() {
  onPage(flota);
  onPage(() => {
    // Ronda 24: la primera página que arranca es la carga; las siguientes llegan por un cambio de página.
    const enCarga = cargaInicial; cargaInicial = false;
    const root = document.querySelector<HTMLElement>('[data-lona]');
    if (!root || prefersReducedMotion()) return;
    const hero = document.querySelector<HTMLElement>('[data-hero]')!;
    const isla = hero.querySelector<HTMLElement>('[data-hero-isla]')!;
    const creditos = hero.querySelector<HTMLElement>('.hero__creditos')!;
    const etapa = root.querySelector<HTMLElement>('.lona__escenario')!;
    const sala = root.querySelector<HTMLElement>('.lona__sala')!;
    const fondo = root.querySelector<HTMLElement>('.lona__fondo')!;
    const techo = root.querySelector<HTMLElement>('.lona__techo')!;
    const panos = Array.from(root.querySelectorAll<HTMLElement>('.lona__pano'));
    const fila = root.querySelectorAll<HTMLElement>('.lona__fila');
    const rotulos = Array.from(root.querySelectorAll<HTMLElement>('.lona__dia, .lona__hora, .lona__lugar, h2'));
    const grieta = root.querySelector<HTMLElement>('.lona__hora .rota');
    const luces = (host: Element) => Array.from(host.querySelectorAll<HTMLElement>('[data-angulo]'), el => ({el, base:Number(el.dataset.angulo)}));
    const cielo = luces(hero), cabina = luces(root);
    const apagar = luzCartel(hero.querySelector<HTMLImageElement>('.cartel__foto img')!);
    const html = document.documentElement;
    let inicio=0, ancho=0, alto=0, movil=false, recorrido=0, anterior=-1;
    let bombillas: HTMLElement[] = [];
    let entradas = BASE.slice(); // p en que empieza a aparecer cada rótulo
    let abierta = ABIERTA;
    let entra = .1; // ENTRA_PX en progreso del tramo
    // Ronda 18: en el teléfono la tela se recoge más (deja 7 % de cada lado, antes 10,5 %): con la
    // fecha y la hora más estrechas, entran con la apertura y no al final.
    // Ronda 24: en el teléfono la tela abierta ya no deja tiras: a 390 asomaban 20-27 px de tela y cuerda en
    // cada borde (m-02), que se leían como un fallo y no como el telón recogido. Sale entera (un 1,5 % más
    // allá del borde, para que tampoco asome su canto). En la mesa sigue recogida a los lados (23,9 %).
    const extremoDe = () => movil ? -.015 : .239;
    const sesgoDe = () => movil ? .069 : .155;
    // Cada rótulo entra cuando cabe en la abertura a su altura, con 16 px de tela a cada lado.
    // La abertura, medida desde el centro, es ancho · abrir · ((.504 − extremo) + sesgo · h) − .004 · ancho,
    // con h la altura relativa en el paño (el sesgo abre más la tela abajo, como un telón recogido).
    function caben() {
      const arriba = panos[0].getBoundingClientRect().top;
      let antes = 0;
      // Ronda 19: las cuatro cajas se ciñen a la vez y se leen después (antes, escribir y leer
      // alternados: una maquetación forzada por rótulo).
      const displays = rotulos.map((el, i) => { const d = el.style.display; el.style.display = i === 0 ? 'inline-flex' : 'inline-block'; return d; });
      const rects = rotulos.map((el) => el.getBoundingClientRect());
      rotulos.forEach((el, i) => { el.style.display = displays[i]; });
      entradas = rotulos.map((el, i) => {
        const r = rects[i];
        const h = Math.max(0, Math.min(1, (r.top + r.height / 2 - arriba) / alto));
        const pide = (r.width / 2 + 16 + .004 * ancho) / (ancho * ((.504 - extremoDe()) + sesgoDe() * h));
        const t = Math.max(BASE[i], pide >= 1 ? abierta : cuando(pide, ABRE, abierta), antes + .03);
        antes = Math.min(t, 1 - entra);
        return antes;
      });
    }
    // Ronda 19: los rótulos del cartel (la edición y los nombres) que la lectura lleva hasta la
    // cabecera se apagan antes de pasar bajo ella: ninguno queda cortado por su borde (pin-320-0).
    let lectura = 0, cab = 0;
    let rotulosCartel: { el: HTMLElement; y: number; v: number }[] = [];
    // Ronda 21: los créditos de la portada («Y con», los siete nombres y las partes del lugar) se
    // apagan cuando el canto de la tela se les acerca (de 48 a 8 px): la tela tapa un texto que ya
    // no está, en vez de cortarlo a media palabra. Solo opacidad; atrás vuelven a encenderse.
    // Ronda 25: cada uno sabe si es estrecho (se apaga antes de que llegue el canto) y, en el teléfono, si la
    // cabecera también lo apaga (rotulosCartel): se escribe la menor de las dos opacidades.
    let antesDeTela: { el: HTMLElement; l: number; r: number; v: number; estrecho: boolean; cab?: { v: number }; coma?: HTMLElement | null }[] = [];
    const telaDe = new WeakMap<HTMLElement, { v: number }>();
    const pon = (el: HTMLElement, v: number) => { if (v >= 1) el.style.removeProperty('opacity'); else el.style.opacity = String(v); };
    function bajoCabecera(scroll: number) {
      if (!lectura) return;
      const sube = Math.min(Math.max(0, scroll), lectura);
      for (const r of rotulosCartel) {
        // Ronda 28: en reposo, entero: si nace a menos de 26 px de la cabecera, el tramo es esa distancia (la edición en
        // apaisado, a 21 px, arrancaba al 80 % y algún píxel bajaba a 4,15:1).
        const v = Math.round(tramo(r.y - sube - cab, 2, Math.min(26, Math.max(8, r.y - cab))) * 100) / 100;
        if (v !== r.v) { r.v = v; const t = telaDe.get(r.el)?.v ?? 1; r.el.style.opacity = String(Math.min(v, t < 0 ? 1 : t)); }
      }
    }
    function mide() {
      // Primero todas las lecturas; las escrituras (--lectura, la altura de la lona) van al final.
      ancho = etapa.offsetWidth;
      movil = matchMedia('(orientation:portrait),(max-width:767px) and (min-height:501px)').matches;
      alto = Math.max(1,panos[0].offsetHeight);
      const caja = document.querySelector<HTMLElement>('.barra-movil__caja');
      // Ronda 19: el límite es donde empieza el velo de la barra, no su caja: la última fila de los
      // créditos se metía en el degradado (pin-375-0).
      const limite = caja?.offsetHeight ? caja.closest<HTMLElement>('.barra-movil')!.getBoundingClientRect().top : etapa.offsetHeight;
      const heroTop = hero.getBoundingClientRect().top;
      const necesita = Math.ceil(creditos.getBoundingClientRect().bottom - heroTop + 12 - limite);
      // Ronda 19: donde los créditos empiezan tapados por la barra (los teléfonos), la portada sigue
      // subiendo LEE px más una vez que han salido enteros: se leían 30 px antes de que llegara la
      // tela. Siguen subiendo, no se quedan quietos.
      // Ronda 20: en el teléfono apaisado (500 px de alto o menos) la fila de créditos asoma por debajo
      // en reposo aunque le falte poco: también ahí se le da el tramo de lectura entero.
      const corto = innerHeight <= 500 && innerWidth > innerHeight;
      lectura = necesita > TAPADOS || (corto && necesita > 0) ? Math.min(260, necesita + LEE) : Math.max(0, necesita);
      cab = document.querySelector<HTMLElement>('.cabecera__izq')?.getBoundingClientRect().bottom ?? 0;
      const viejos = rotulosCartel;
      rotulosCartel = lectura ? Array.from(hero.querySelectorAll<HTMLElement>('.cartel__edicion, .cartel__nombre'), (el) => ({ el, y: el.getBoundingClientRect().top - heroTop, v: -1 })) : [];
      inicio = lectura + ARRIBA;
      // Ronda 19: en la mesa la compra de la portada pasa a la cabecera cuando el paño de la derecha
      // llega a su caja (antes, a los 20 px, con el cartel aún entero y la cuenta atrás a la vista).
      // El paño entra desde el borde derecho: su canto está a .504 · cerrar · ancho del borde.
      const taquilla = hero.querySelector<HTMLElement>('.hero__taquilla');
      const hueco = !movil && taquilla?.offsetWidth ? Math.max(0, etapa.getBoundingClientRect().right - taquilla.getBoundingClientRect().right) : 0;
      const antes = parseFloat(html.style.getPropertyValue('--lectura')) || 0;
      recorrido = root!.offsetHeight - antes + lectura - etapa.offsetHeight - inicio;
      // Ronda 21: sale 96 px antes de que llegue el canto, para no volar por encima de la cuerda.
      lona.compraHasta = movil ? Infinity : inicio + Math.max(1, Math.floor(recorrido * CIERRA * Math.sqrt(Math.min(1, Math.max(0, hueco - 96) / (.504 * ancho)))));
      // Ronda 27: en la mesa la compra ya no vuela con su reloj (0,55 s) por encima de la tela que cierra
      // (lona-d-y0060: a medio vuelo sobre las cuerdas). Sube con el scroll (ui.ts): sale de la taquilla en el
      // primer píxel y llega a la cabecera antes de que el canto del paño derecho entre en la pantalla: por el
      // camino se aparta al margen derecho para no pisar la cara de Rosee M (ronda 25), hasta 8 px del borde. El
      // canto que se ve está a .504 · c · ancho − 48 · (1 − c) del borde: llega a esos 8 px con c = 56 / (.504 ·
      // ancho + 48), y c = (p / CIERRA)². A 1440 × 900 son ~12 px de scroll. Va siempre por delante de la tela, y en
      // cualquier fotograma está donde le toca.
      lona.compraVuela = null;
      if (!movil && taquilla?.offsetWidth && !prefersReducedMotion()) {
        const c = Math.min(1, 56 / (.504 * ancho + 48));
        lona.compraVuela = { de: inicio, a: inicio + Math.max(8, Math.floor(recorrido * CIERRA * Math.sqrt(c))) };
        lona.compraHasta = inicio + 1;
      }
      bombillas = Array.from(fila[movil?1:0].querySelectorAll('i'));
      abierta = movil ? ABIERTA_MOVIL : ABIERTA;
      entra = Math.min(.25, ENTRA_PX / Math.max(1, recorrido));
      const izq = etapa.getBoundingClientRect().left;
      // Ronda 22: también el rótulo, NAVARES, la fecha, la edición y los nombres del cartel: por la
      // rendija se veían «ER», «AVARE», «IE 2027» (relevo-d-y0090). Los que ya apaga la cabecera
      // (rotulosCartel, en el teléfono) se quedan con ella.
      const delCartel = new Map(rotulosCartel.map((r) => [r.el, r] as const));
      const nuevos = Array.from(hero.querySelectorAll<HTMLElement>('.hero__ycon, .hero__mas li, .hero__donde > span:not(.hero__punto, .hero__coma), .hero__rotulo, .hero__navares, .hero__cuando, .cartel__edicion, .cartel__nombre'), (el) => { const rg = document.createRange(); rg.selectNodeContents(el); const r = rg.getBoundingClientRect(); const l = r.left - izq, d = r.right - izq; return { el, l, r: d, v: 1, cab: delCartel.get(el), estrecho: !el.matches('.hero__rotulo, .hero__cuando, .hero__navares') && Math.min(l, ancho - d) > 4, coma: el.matches('.hero__carpa') ? hero.querySelector<HTMLElement>('.hero__coma') : el.previousElementSibling?.matches('.hero__punto') ? el.previousElementSibling as HTMLElement : null }; }).filter((c) => c.r > c.l);
      nuevos.forEach((c) => telaDe.set(c.el, c));
      caben();
      // Las escrituras, después de todas las medidas.
      antesDeTela.forEach((c) => { c.el.style.removeProperty('opacity'); c.coma?.style.removeProperty('opacity'); });
      antesDeTela = nuevos;
      if (antes !== lectura) html.style.setProperty('--lectura', lectura+'px');
      viejos.forEach((r) => { if (!rotulosCartel.some((n) => n.el === r.el)) r.el.style.removeProperty('opacity'); });
      anterior = -1;
    }
    function aplica(scroll: number) {
      const p = Math.max(0,Math.min(1,(scroll-inicio)/recorrido));
      if (p === anterior) return;
      anterior=p;
      const cerrar = cierra(p,CIERRA);
      const abrir = abre(p,ABRE,abierta);
      lona.open = abrir;
      // La portada sigue entera mientras la tela la va tapando: no se apaga a medias detrás de
      // la rendija. El intercambio ocurre en el fotograma en que la tela cierra, bajo tela opaca.
      const cerrada = p >= CIERRA;
      hero.style.opacity = cerrada ? '0' : '1';
      sala.style.opacity = cerrada ? '1' : '0';
      // Ronda 28: sin el filo ámbar entre los paños. Iba por delante de la tela y, en cuanto se separaban, quedaba una
      // mancha suelta en el centro de la sala (pin-1440-0.18). La luz que asoma por la rendija es la de la sala.
      // El canto de cada paño está a .504 · cerrar · ancho de su lado mientras la tela cierra.
      if (!cerrada) {
        const canto = .504 * cerrar * ancho;
        const rendija = tramo(1 - 1.008 * cerrar, .14, .3);
        for (const c of antesDeTela) {
          // Ronda 24: cada rótulo sigue entero hasta que el canto de la tela llega a él, y la tela lo tapa al
          // pasar. Antes se apagaba de 48 a 8 px antes de que llegara el canto: el rótulo WINTER FEST, que va
          // de borde a borde, desaparecía con la tela a 10 px y quedaban los retratos y los créditos sueltos
          // (relevo-m-y0045). Ahora solo se apaga lo que la tela ya ha tapado en buena parte: cuando de su
          // ancho queda a la vista menos de la mitad (del 55 % al 25 %), para que por la rendija no quede
          // una sílaba suelta («AVARE», relevo-d-y0090). Y cuando la rendija ya es estrecha (menos del 30 % del
          // ancho), lo que queda en ella se apaga con ella: por el centro quedaba un nombre entero y solo
          // («Saydun», «Jota») o «Primera edición» sobre la isla.
          // Ronda 25: con esa regla, un nombre corto seguía entero con la tela ya encima de su primera letra
          // («AVI BOSS», «ergio Sánchez» en pin-1440-0.1; «JAVI BOSS», «DI CARLO» a 390). Los rótulos sueltos (los
          // nombres del cartel, la edición, los créditos, cada parte del lugar) se apagan en los 40 px antes de que
          // llegue el canto (de 48 a 8 px de él; si en reposo está más cerca del borde, desde ese hueco) y la tela
          // pasa sobre un hueco. Los de lado a lado (el rótulo, NAVARES, la fecha) siguen con la regla de la ronda 24.
          const g0 = Math.min(c.l, ancho - c.r), estrecho = c.estrecho;
          // El canto que se ve: mientras cierra, el paño recupera los 48 px que esperaba fuera (ver más abajo).
          const visto = Math.max(0, canto - 48 * (1 - cerrar));
          const vista = estrecho ? tramo(Math.min(c.l - visto, ancho - visto - c.r), Math.min(8, g0 * .2), Math.min(48, g0)) : Math.max(0, Math.min(c.r, ancho - canto) - Math.max(c.l, canto)) / Math.max(1, c.r - c.l);
          const v = Math.round(Math.min(estrecho ? vista : tramo(vista, .25, .55), rendija) * 100) / 100;
          if (v === c.v) continue;
          c.v = v;
          pon(c.el, c.cab && c.cab.v >= 0 ? Math.min(v, c.cab.v) : v);
          if (c.coma) pon(c.coma, v); // la coma tras «Carpa Festera de Navares» se va con ella, y el punto con lo que le sigue
        }
      }
      const extremo = extremoDe();
      const sesgo = abrir * sesgoDe() * ancho / alto;
      panos.forEach((el,i) => {
        const lado = i ? -1 : 1;
        // Ronda 24: antes de cerrar, cada paño espera 48 px más allá del borde (y los recupera mientras cierra).
        // Pegado al borde dejaba asomar 1 px de su canto con la cuerda en la portada del teléfono, una línea
        // naranja, y su sombra (36 px de desenfoque) oscurecía los ~30 px del borde. Las dos se apagaban durante
        // el precalentado, con los paños al 0,4 %: el borde se aclaraba medio segundo (141 niveles en x = 0 con
        // el canto; 32 con la sombra sola, a 8 px). Con 48 px no llega nada de los dos a la pantalla.
        const x = lado * (ancho * (.504 * cerrar - (.504-extremo)*abrir) - 48 * (1 - cerrar) * (1 - abrir));
        el.style.transform = `matrix(1,0,${-lado*sesgo},1,${x},0)`;
      });
      fondo.style.transform = `scale(${1.09+.085*(1-abrir)},${1+.11*(1-abrir)})`;
      techo.style.transform = `scale(${1.09+.23*(1-abrir)},${1+.21*(1-abrir)})`;
      techo.style.opacity = String(.20+.80*tramo(p,ABRE+.04,abierta));
      // Las bombillas se encienden por pares, del centro a los lados, mientras la tela abre.
      const pares = Math.ceil(bombillas.length/2), paso = (LUCES-(ABRE+.02))/pares;
      bombillas.forEach((bulb,i) => {
        const t = ABRE+.02 + Math.floor(i/2)*paso + i%2*paso*.26;
        bulb.style.opacity=String(tramo(p,t,t+paso));
      });
      rotulos.forEach((el,i) => {
        const t = entradas[i];
        let visible = tramo(p,t,t+entra);
        // Un rótulo que el scroll dejó a medias y asienta() completó se queda entero hasta que el
        // scroll vuelve a dejarlo fuera.
        if (p <= t) llenos.delete(i); else if (llenos.has(i)) visible = 1;
        // Ronda 25: el scroll que no viene de la mano (el que el navegador restaura al recargar a media sala,
        // o el del cambio de página) deja cada rótulo ya asentado, en su sitio y entero: al recargar a 240 px a
        // 390 «Carpa Festera de Navares» aparecía 6 px más abajo y a media luz y subía después (calor24b).
        else if (!tocado && visible > 0) { llenos.add(i); visible = 1; }
        el.style.opacity=String(visible);
        el.style.transform=`translateY(${(1-visible)*(i===1?24:13)}px)`;
      });
      // La hora se parte (como la de El día) cuando ya se lee entera, y se queda partida.
      if (rotulos[1].style.opacity === '1') grieta?.classList.add('is-rota');
    }
    // Ronda 17: si el scroll se para con un rótulo a medias (dentro de sus 70 px), se completa solo:
    // 0,3 s hasta entero, en su sitio. Así ningún rótulo se queda a media luz en reposo.
    const llenos = new Set<number>();
    // El primer gesto (rueda, dedo, puntero o tecla) marca el scroll como de la mano.
    let tocado = false;
    const toca = () => { tocado = true; quitaToca(); };
    const gestos = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const;
    const quitaToca = () => gestos.forEach((g) => window.removeEventListener(g, toca, true));
    gestos.forEach((g) => window.addEventListener(g, toca, { capture: true, passive: true }));
    const asienta = () => {
      rotulos.forEach((el, i) => {
        const v = Number(el.style.opacity);
        if (!(v > 0 && v < 1)) return;
        llenos.add(i);
        const sube = i === 1 ? 24 : 13, prox = { v };
        gsap.to(prox, { v: 1, duration: .3, ease: 'power2.out', overwrite: true, onUpdate: () => {
          if (!llenos.has(i)) return;
          el.style.opacity = String(prox.v);
          el.style.transform = `translateY(${(1 - prox.v) * sube}px)`;
          if (i === 1 && prox.v === 1) grieta?.classList.add('is-rota');
        } });
      });
    };
    mide();
    ScrollTrigger.addEventListener('refreshInit',mide);
    ScrollTrigger.addEventListener('scrollEnd',asienta);
    // Ronda 21: la primera bajada daba un fotograma de 220 a 250 ms (con GPU y sin ella) en pleno
    // vuelo de la compra. La traza lo pone en la GPU, no en el hilo: la primera vez que se dibujan
    // las bombillas del techo (degradado radial en modo screen) y el filo de luz entre los paños (el
    // mismo tipo de degradado, con opacidad parcial) se compilan sus programas: ~220 y ~125 ms. Con la
    // portada quieta y en el primer momento libre, la sala, los paños y el filo se pintan una vez con un
    // 0,4 % de opacidad (lona.css, .is-calienta) y se quitan: los programas quedan compilados antes
    // de que haga falta. Si llega el scroll antes, se quita en ese mismo fotograma.
    // Ronda 22: antes del ScrollTrigger: al cargar a media página (atrás desde el 404) su onUpdate corre al crearse.
    let calentando = false, sueltaCalor: (() => void) | undefined;
    const enfria = () => { if (calentando) { calentando = false; root.classList.remove('is-calienta'); } };
    const st = ScrollTrigger.create({
      trigger:root, start:'top top', end:'bottom bottom', invalidateOnRefresh:true,
      onUpdate:self => { enfria(); bajoCabecera(self.progress * (self.end-self.start)); aplica(self.progress * (self.end-self.start)); },
      onRefresh:self => { bajoCabecera(self.progress * (self.end-self.start)); aplica(self.progress * (self.end-self.start)); },
    });
    bajoCabecera(window.scrollY);
    aplica(window.scrollY);
    // Ronda 23: también con la página algo bajada (recargar a 120 px en el teléfono), mientras la lona no
    // haya empezado (anterior = 0): al 0,4 % la sala no se ve. Antes no corría con scrollY > 0 y esa
    // primera bajada pagaba los programas (84-253 ms a 360 × 640).
    // Ronda 23: si la sala ya se ve (0 < anterior < 1), no se toca: se pintan las muestras sueltas de
    // calienta.ts. Pasada la lona (anterior = 1, recargar en el line-up o más abajo) no se pinta nada: las
    // muestras costaban un fotograma de ~250 ms a 1,1 s de la carga y la lona ya no se va a abrir bajando.
    let quitaMuestras: (() => void) | undefined;
    // Ronda 24: con la sala quieta también se pintan las muestras (lo que la primera bajada compila fuera de
    // la lona: la foto en blanco y negro del line-up, la placa y la sombra de los rótulos).
    const calienta = () => { if (anterior > 0) { if (anterior < 1) quitaMuestras = calientaMuestras(); return; } calentando = true; root.classList.add('is-calienta'); quitaMuestras = calientaMuestras(); gsap.delayedCall(.5, enfria); };
    const esperaCalor = enCarga ? gsap.delayedCall(CALOR_CARGA, calienta) : gsap.delayedCall(CALOR_PASO, () => { sueltaCalor = enLibre(calienta); });
    // Ronda 16: la salida. Pasado el tramo, el escenario sube con la página y los créditos de la
    // sala («11 DJs / Para romper el hielo») se quedaban sueltos en la franja de suelo que aún se
    // ve. Se apagan con el scroll al empezar la subida (solo opacidad, en el mismo gesto: atrás
    // vuelven a encenderse), antes de que el line-up entre por abajo. Ronda 17: en SALE_PX, no en
    // el 30 % de la subida (270 px), para que ningún rótulo se quede a media luz si el scroll para.
    // Ronda 18: los rótulos ya no se apagan al subir (m-02 quedaba con 535 px de foto sin texto): suben
    // con la sala y salen por arriba, como cualquier texto de la página. Lo que se enciende en esos
    // SALE_PX es el borde de abajo (el fundido con la noche y la grieta), que cose la sala con el
    // line-up.
    const borde = root.querySelector<HTMLElement>('.lona__borde')!;
    const apaga = (self: ScrollTrigger) => { borde.style.opacity = String(tramo(self.progress * (self.end - self.start), 0, SALE_PX)); };
    const sale = ScrollTrigger.create({
      trigger:root, start:'bottom bottom', end:'bottom top', invalidateOnRefresh:true,
      onUpdate:self => apaga(self),
      onRefresh:self => apaga(self),
    });
    const tick = () => {
      if (idle.paused || document.hidden || !st.isActive && st.progress === 1 && window.scrollY > st.end+alto) return;
      const portada = anterior < CIERRA;
      if (portada) isla.style.transform = `translate3d(${-idle.x*5}px,${Math.sin(idle.t*.75)*2.5}px,0)`;
      if (portada && !html.classList.contains('luces')) return;
      (portada ? cielo : cabina).forEach(({el,base},i) => {
        const onda = Math.sin(idle.t*(portada ? .42:.66)+i*1.7);
        const giro = base + onda*(portada?11:19) + idle.x*6;
        el.style.transform=`rotate(${giro}deg)`;
        el.style.opacity=String((portada ? .83:.68)+.14*onda);
      });
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      quitaToca();
      esperaCalor.kill(); sueltaCalor?.(); quitaMuestras?.(); enfria();
      ScrollTrigger.removeEventListener('refreshInit',mide);
      ScrollTrigger.removeEventListener('scrollEnd',asienta);
      st.kill(); sale.kill(); apagar();
      borde.style.removeProperty('opacity');
      rotulosCartel.forEach((r) => r.el.style.removeProperty('opacity'));
      antesDeTela.forEach((c) => { c.el.style.removeProperty('opacity'); c.coma?.style.removeProperty('opacity'); });
      html.style.removeProperty('--lectura');
      hero.style.removeProperty('opacity');
      isla.style.removeProperty('transform');
      lona.open=0; lona.compraHasta=Infinity; lona.compraVuela=null;
      grieta?.classList.remove('is-rota');
    };
  });
}
