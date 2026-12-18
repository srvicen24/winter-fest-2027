// EL DRIVER DEL CONCEPTO (awwwards patterns.md 1 y 2): una sola variable, el progreso del
// scroll dentro del escenario fijo, mueve todo lo que cuenta el deshielo:
//   el relevo de la portada (la isla que flota entre los cuatro retratos del cartel se queda en la
//   pantalla cuando el cartel sube, y viaja al centro creciendo), las 7 esquirlas (se separan en capas), la luz cian que recorre las grietas en el crujido, el titular y la fecha que suben por
//   el hueco mientras se abre, el final (las esquirlas de abajo caen y dejan el sitio al line-up;
//   las de arriba se quedan enmarcando la frase) y la nieve (que lee `deshielo.open`).
// El progreso se publica en `deshielo`, no en una variable CSS de <html>: nadie la leía y
// escribirla en cada fotograma obligaba a recalcular los estilos de todo el documento.
// El verbo es "crujir y soltarse": al cruzar el umbral hay un golpe seco de 0,14 s (por tiempo)
// y después cada trozo se desliza despacio (por scroll).
// En reposo: la isla entera flota y, ya rota, cada esquirla deriva unos píxeles.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRACK, ease, isMobile, isTouch, onPage, prefersReducedMotion } from '../engine';
import { idle } from './idle';

gsap.registerPlugin(ScrollTrigger);

/** Estado público del deshielo: 0 isla entera, 1 abierta del todo. */
export const deshielo = { open: 0, crack: 0, compraHasta: Infinity };

// El marco de la isla de la portada (el del recorte entero), en px de pantalla con la página
// arriba del todo. Lo mide el driver; lo usa también el cambio de página (paso.ts).
let enPortada: { x: number; y: number; w: number; h: number } | null = null;
export const islaEnPortada = () => enPortada;

// LA LÍNEA DE TIEMPO DEL ESCENARIO, en progreso del pin (0 queda fijo, 1 se suelta).
//   crack   el crujido: golpe seco por tiempo y se enciende la luz de las grietas
//   open    las esquirlas han llegado a su sitio (de crack a open, power2.inOut)
//   salida  cuánto dura la caída de las esquirlas de abajo: siguen su camino y dejan el encuadre.
//           No tiene hora fija: termina cuando el rótulo del line-up asoma por abajo (se mide,
//           ver measure). Las de arriba no se van: se quedan abiertas alrededor de la frase hasta
//           que el escenario se suelta, y suben con él.
//   raja    golpe corto en la cifra; se cierra antes de la salida.
type Tiempos = { crack: number; open: number; salida: number; raja: number };
const ESCRITORIO: Tiempos = { crack: 0.08, open: 0.52, salida: 0.24, raja: 0.54 };
const MOVIL: Tiempos = { crack: 0.06, open: 0.53, salida: 0.22, raja: 0.52 };
// LA FRASE entra en tres golpes, cifra, lema y fecha, cada uno al cruzar su umbral de apertura
// (`deshielo.open`, el mismo valor que mueve las esquirlas) y cada uno por tiempo: sube 24 px y
// aparece en ENTRA segundos; si la página vuelve atrás por debajo del umbral, se va en SALE. No va
// atado al scroll fotograma a fotograma: quien se para a mitad no se encuentra una fecha al 30 %.
// El umbral de cada parte es su valor de FRASE o, si es más tarde, el momento en que ninguna
// esquirla pisa su zona segura (se mide: ver `despeja`).
const FRASE = [0.62, 0.78, 0.9];
const FRASE_PASO = 0.07; // lo mínimo que separa un golpe del siguiente, en apertura
const FRASE_VUELTA = 0.05; // histéresis: no parpadea si el scroll se para en el umbral
const ENTRA = 0.5;
const SALE = 0.2;
// La zona segura: ninguna esquirla entra en la caja de la cifra, el lema o la fecha más ZONA px
// (16 de aire y lo que la esquirla deriva en reposo; con ratón, además, lo que la mueve el puntero).
const ZONA = 16;
const ZONA_DERIVA = 12;
const ZONA_PUNTERO = 20;
// A esta apertura la cifra tiene que estar ya despejada: si hace falta, la esquirla anda más.
const O_DESPEJA = 0.62;
// En el teléfono la frase y la isla comparten el centro y la cifra ocupa casi todo el ancho: con el
// umbral de la mesa, las esquirlas que tenían que apartarse a 0,62 acababan bajo la cabecera, y
// quedaba cielo vacío entre ellas y la cifra. Allí la cifra espera a 0,75 de apertura y las
// esquirlas de arriba se quedan más cerca, enmarcándola (ronda 13; con 0,85 el hueco era el mismo
// y el centro se quedaba vacío más rato antes de la cifra).
const O_DESPEJA_MOVIL = 0.75;
// EL RELEVO DEL CARTEL (ronda 11). Toda la letra del cartel (rótulo, los cuatro nombres, «Primera
// edición», la ficha y los créditos con la compra) se apaga en un solo tramo: empieza cuando la
// página ha bajado ARRIBA px (el mismo píxel en que la cabecera se hace barra y recibe la compra) y
// termina en SOLTAR, cuando la isla se suelta del papel y empieza a crecer. Ningún fotograma
// enseña medio cartel (un nombre sin rótulo, la fecha sin título). Las fotos, que son la imagen
// grande, tardan más: se apagan mientras suben, hasta R_FOTOS del alto del cartel.
// La isla sube con la hoja hasta SOLTAR; después se suelta y en TRAMO_ISLA de scroll (un tercio
// de la pantalla) llega al centro con su tamaño del escenario. Ahí acaba el relevo y empieza el
// tramo fijo: ningún fotograma enseña la isla a medio camino con media pantalla vacía (ronda 12;
// antes viajaba durante toda la portada y a y=120 aún estaba arriba y pequeña). La trayectoria
// vale tanto para la imagen del cartel como para la del escenario, incluso si se interrumpe la
// entrada.
// En una pantalla baja (320 × 568, 375 × 667) los créditos del cartel («Y con» y los siete) quedan
// bajo la barra de compra: antes del relevo la hoja sube entera, como papel, lo justo para que se
// lean (como mucho LECTURA px), y desde ahí empieza el relevo de siempre (ronda 13; antes a 60 px
// ya se había apagado todo sin que los créditos llegaran a verse).
export const ARRIBA = 16; // px: también lo usa la cabecera (src/motion/ui.ts)
const LECTURA = 140;
// La isla no se suelta del papel con el primer píxel del apagado de la letra, sino cuando la letra
// ya está a menos de un tercio (al 70 % del tramo): hasta ahí sube con la hoja, en su sitio entre
// las fotos, y nunca crece por encima de un rótulo que aún se lee (ronda 13).
const SUELTA_ISLA = 0.7;
// (La letra: al 25 % cuando la isla se suelta; apagada del todo 1,1 tramos después, con la isla ya abajo.)
const SOLTAR = 0.065;
const TRAMO_ISLA = 1 / 3; // en el teléfono, tres cuartos de eso: la isla parte más pequeña y crece antes
const R_FOTOS = 0.53;
// El vaivén de reposo de la isla, en px. En la portada (pequeña) es menos de la mitad.
const VAIVEN = 6;
const VAIVEN_CHICA = 0.4;
const DERIVA = 0.14; // lo que las esquirlas que se quedan siguen abriéndose hasta que el escenario se suelta
// El dibujo de la isla dentro de su marco (medido en el canal alfa de isla-recortada.png), en %:
// fuera de ahí la caja de una esquirla es aire transparente y no cuenta para salir del encuadre.
const DIBUJO = [3.8, 4.9, 95.7, 94.5];
// La luz es un trazo sobre las grietas: se enciende con el crujido y se ha apagado cuando la
// grieta deja de ser una línea. Nunca coincide con el texto.
const O_LUZ = 0.14;

type Shard = {
  dx: number; dy: number; z: number; rot: number; ph: number;
  caja: number[]; // la caja del trozo en reposo, en % del marco de la isla: x0, y0, x1, y1
  vx: number; vy: number; // hasta dónde llega al abrirse, en px
  pts: number[][]; // su polígono (solo donde hay dibujo), en % del marco de la isla
  ox: number; oy: number; // el punto sobre el que gira y crece, en % del marco
  k: number; // cuántas veces más tiene que andar para salir del encuadre
  cae: boolean; // las de abajo caen para dejar sitio al line-up; las demás se quedan
  vista: boolean | null; // lo último puesto en visibility
  el: HTMLElement;
  x: (v: number) => void; y: (v: number) => void; r: (v: number) => void; s: (v: number) => void;
};

const clamp01 = gsap.utils.clamp(0, 1);

export function startDeshielo() {
  const slide = gsap.parseEase(ease.inOut);
  const suelta = gsap.parseEase('power1.in'); // la salida coge velocidad: lo que se suelta, cae
  const viaja = gsap.parseEase('power2.out'); // la isla crece desde el primer píxel y llega parada
  const suave = (x: number) => x * x * (3 - 2 * x);

  // La isla de la portada y la esquirla del 404 flotan con la misma entrada de reposo.
  onPage(() => {
    if (prefersReducedMotion()) return;
    const flotas = gsap.utils.toArray<HTMLElement>('[data-flota]');
    if (!flotas.length) return;
    const setters = flotas.map((el) => ({ x: gsap.quickSetter(el, 'x', 'px'), y: gsap.quickSetter(el, 'y', 'px') }));
    const tick = () => {
      if (idle.paused) return;
      setters.forEach((set, i) => {
        set.x(-idle.x * 18);
        set.y(Math.sin(idle.t * 0.7 + i) * 7 - idle.y * 12);
      });
    };
    const st = ScrollTrigger.create({
      trigger: flotas[0].closest('section') ?? flotas[0],
      start: 'top bottom',
      end: 'bottom top',
      onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
    });
    if (st.isActive) gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); st.kill(); };
  });

  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-deshielo]');
    if (!root || prefersReducedMotion()) return;
    const stage = root.querySelector<HTMLElement>('[data-escenario]')!;
    const isla = root.querySelector<HTMLElement>('[data-isla]')!;
    const entera = root.querySelector<HTMLElement>('[data-isla-entera]')!;
    const luz = root.querySelector<HTMLElement>('[data-luz]')!;
    const texto = root.querySelector<HTMLElement>('[data-grieta]')!;
    const fecha = texto.querySelector<HTMLElement>('.deshielo__fecha')!;
    // Primero la cifra, luego el lema y la fecha: `desde` es el umbral de apertura (se mide), `a`
    // lo que lleva de entrada (0 fuera, 1 puesta; lo anima un tween por tiempo) y `meta` adónde va.
    const total = texto.querySelector<HTMLElement>('.deshielo__total')!;
    const cifra = total.querySelector<HTMLElement>('.rota'); // la cifra, que se raja
    const partes = [total, texto.querySelector<HTMLElement>('.deshielo__lema')!, fecha]
      .map((el, i) => ({ el, desde: FRASE[i], a: 0, meta: -1, y: gsap.quickSetter(el, 'y', 'px'), visto: -1 }));
    let rajada = false;

    const sigue = root.nextElementSibling as HTMLElement | null; // el line-up
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const chica = hero?.querySelector<HTMLElement>('[data-hero-isla]') ?? null; // la isla de la portada
    // Toda la letra del cartel, junta (ver ARRIBA y SOLTAR), y las fotos aparte. La isla pequeña
    // no: es la que viaja.
    const letras = hero ? gsap.utils.toArray<HTMLElement>('.hero__titulo, .hero__ficha, .hero__creditos, .cartel__reparto, .cartel__edicion', hero) : [];
    const fotos = hero ? gsap.utils.toArray<HTMLElement>('.cartel__foto', hero) : [];
    let cartelAlto = 0, fotosVisto = -1, letrasVisto = -1;
    const els = gsap.utils.toArray<HTMLElement>('[data-esquirla]', root);

    const escala = (el: HTMLElement) => {
      const x = gsap.quickSetter(el, 'scaleX');
      const y = gsap.quickSetter(el, 'scaleY');
      return (v: number) => { x(v); y(v); };
    };
    // El polígono de cada trozo sale de su clip-path (Deshielo.astro lo escribe en %), recortado
    // a donde hay dibujo: fuera de ahí la caja de la isla es aire.
    const numeros = (t: string) => (t.match(/-?[\d.]+/g) ?? []).map(Number);
    const recorta = (pts: number[][]) => {
      // Sutherland-Hodgman contra el rectángulo del dibujo.
      const lados: [number, number, number][] = [[0, DIBUJO[0], 1], [0, DIBUJO[2], -1], [1, DIBUJO[1], 1], [1, DIBUJO[3], -1]];
      let out = pts;
      for (const [eje, lim, sg] of lados) {
        const dentro = (q: number[]) => (q[eje] - lim) * sg >= 0;
        const sal: number[][] = [];
        out.forEach((b, i) => {
          const a = out[(i + out.length - 1) % out.length];
          if (dentro(a) !== dentro(b)) { const u = (lim - a[eje]) / (b[eje] - a[eje]); sal.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); }
          if (dentro(b)) sal.push(b);
        });
        out = sal;
      }
      return out;
    };
    const shards: Shard[] = els.map((el, i) => {
      const c = numeros(el.style.clipPath), o = numeros(el.style.transformOrigin);
      const pts: number[][] = [];
      for (let j = 0; j + 1 < c.length; j += 2) pts.push([c[j], c[j + 1]]);
      return {
      dx: +el.dataset.dx!, dy: +el.dataset.dy!, z: +el.dataset.z!, rot: +el.dataset.rot!, ph: i * 1.7,
      pts: recorta(pts), ox: o[0] ?? 50, oy: o[1] ?? 50,
      caja: el.dataset.caja!.split(',').map(Number), vx: 0, vy: 0, k: 1, cae: false, vista: null, el,
      x: gsap.quickSetter(el, 'x', 'px') as (v: number) => void,
      y: gsap.quickSetter(el, 'y', 'px') as (v: number) => void,
      r: gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void,
      s: escala(el),
      };
    });
    const islaY = gsap.quickSetter(isla, 'y', 'px') as (v: number) => void;
    const islaX = gsap.quickSetter(isla, 'x', 'px') as (v: number) => void;
    // quickSetter no entiende 'scale' (es un atajo de los tweens): van los dos ejes.
    const islaS = escala(isla);
    const chicaX = chica ? gsap.quickSetter(chica, 'x', 'px') as (v: number) => void : null;
    const chicaY = chica ? gsap.quickSetter(chica, 'y', 'px') as (v: number) => void : null;
    const chicaS = chica ? escala(chica) : null;
    const state = { p: 0, crack: 0, llegada: 0 };
    let cracked = false;
    // El relevo espera a que la isla del escenario esté descargada: hasta entonces la portada se
    // queda como está (con su isla pequeña, que sube con el cartel), aunque la página se mueva.
    let lista = entera instanceof HTMLImageElement ? entera.complete && entera.naturalWidth > 0 : true;
    let rota: boolean | null = null; // la isla es una imagen entera hasta que cruje
    let relevada: boolean | null = null;
    let luzVista = -1; // lo último pintado: no se reescribe si no cambia
    let heroAlto = 0; // alto de la portada
    let soltada = 0; // px de scroll en que la letra del cartel ya se ha apagado (SOLTAR de la portada)
    let relevo = 0; // px de scroll que dura el relevo: la isla ya está en el centro
    let inicio = ARRIBA; // px de scroll en que empieza el relevo: ARRIBA más la lectura de los créditos
    // De dónde sale la isla: lo que hay que moverla (x, y) y encogerla (s) desde su sitio en el
    // centro del escenario para que caiga encima de la isla de la portada.
    const desde = { x: 0, y: 0, s: 1 };
    let T = ESCRITORIO;
    let sale = 0.6, fin = 0.9; // la salida de las esquirlas, en progreso (se mide)

    // Lo que depende del tamaño: cuánto se abren las esquirlas, cuánto les falta para salir del
    // encuadre, y el aire que queda bajo la fecha. Lee solo geometría de maquetación (offset*),
    // nunca cajas transformadas: da lo mismo a mitad de scroll que arriba del todo.
    const measure = () => {
      const m = isMobile();
      T = m ? MOVIL : ESCRITORIO;
      const W = stage.offsetWidth, H = stage.offsetHeight;
      // La sección sube el alto de la portada (site.css): tiene que estar puesto antes de medir.
      heroAlto = hero ? hero.offsetHeight : 0;
      // La lectura: lo que los créditos quedan por debajo del suelo (la barra del teléfono o el
      // borde de la pantalla), con 12 px de aire. Medidas de maquetación: valen a mitad de scroll.
      const creditos = hero?.querySelector<HTMLElement>('.hero__creditos');
      let lectura = 0;
      if (creditos && creditos.offsetParent) {
        let cy = 0;
        for (let e: HTMLElement | null = creditos; e; e = e.offsetParent as HTMLElement | null) cy += e.offsetTop;
        const barra = document.querySelector<HTMLElement>('.barra-movil__caja');
        const tapaBarra = barra && barra.offsetParent ? barra.offsetHeight + (parseFloat(getComputedStyle(barra.parentElement!).paddingBottom) || 0) : 0;
        lectura = gsap.utils.clamp(0, LECTURA, Math.ceil(cy + creditos.offsetHeight + 12 - (H - tapaBarra)));
      }
      inicio = ARRIBA + lectura;
      soltada = lectura + SOLTAR * heroAlto;
      relevo = Math.min(heroAlto, Math.round(soltada + H * TRAMO_ISLA * (m ? 0.75 : 1)));
      document.documentElement.style.setProperty('--hero-alto', `${heroAlto}px`);
      document.documentElement.style.setProperty('--relevo-alto', `${relevo}px`);
      const A = W * 0.36; // cuánto se abren en horizontal y en vertical, en px
      const B = H * (m ? 0.2 : 0.31);
      // En el móvil se abren menos en vertical (la zona segura las aparta lo que haga falta), y
      // las de los lados también menos (1,5 en vez de 2,2): asoman por los bordes junto a la frase.
      const lateral = m ? 1.5 : 1;
      const ix = isla.offsetLeft, iy = isla.offsetTop, iw = isla.offsetWidth, ih = isla.offsetHeight;
      // La isla de la portada, en px de página (que arriba del todo son los de la pantalla): su
      // caja de maquetación, sin transformaciones. El escenario está fijo desde el primer píxel
      // de scroll, así que comparten coordenadas.
      if (chica && chica.offsetWidth) {
        let hx = 0, hy = 0;
        for (let e: HTMLElement | null = chica; e; e = e.offsetParent as HTMLElement | null) { hx += e.offsetLeft; hy += e.offsetTop; }
        const w = chica.offsetWidth, h = w * ih / iw;
        desde.s = w / iw;
        desde.x = hx + w / 2 - (ix + iw / 2);
        desde.y = hy + h / 2 - (iy + ih / 2);
        enPortada = { x: hx, y: hy, w, h };
      } else {
        desde.x = 0; desde.y = 0; desde.s = 1;
        enPortada = null;
      }
      // El aire bajo la fecha. El line-up sube exactamente eso (site.css lee --deshielo-aire):
      // cuando el escenario se suelta, su rótulo va pegado a la fecha, a un padding de distancia.
      // (La frase va en una caja que en el teléfono no empieza arriba del escenario: se suma.)
      let fy0 = 0;
      for (let e: HTMLElement | null = fecha; e && e !== stage; e = e.offsetParent as HTMLElement | null) fy0 += e.offsetTop;
      const aire = Math.max(0, H - (fy0 + fecha.offsetHeight));
      document.documentElement.style.setProperty('--deshielo-aire', `${Math.round(aire)}px`);
      // La compra de la portada pasa a la cabecera en el píxel en que empieza a apagarse la letra
      // (la misma cuenta que en `apply`): nunca se ve a medio apagar. En el teléfono y la tableta
      // de pie la compra es la barra fija y no cambia.
      const vertical = m || H > W;
      deshielo.compraHasta = vertical ? Infinity : inicio + 1;
      cartelAlto = hero?.querySelector<HTMLElement>('[data-cartel]')?.offsetHeight ?? 0;
      for (const s of shards) {
        const reach = 0.75 + s.z * 0.5; // las de delante viajan más: capas
        s.vx = s.dx * (Math.abs(s.dx) > 0.9 ? A * lateral : A) * reach;
        s.vy = s.dy * B * reach;
      }
      despeja(ix, iy, iw, ih);
      for (const s of shards) {
        // La caja del trozo (solo donde hay dibujo), con holgura para su giro, su escala y la
        // deriva de reposo.
        const cx0 = Math.max(s.caja[0], DIBUJO[0]), cy0 = Math.max(s.caja[1], DIBUJO[1]);
        const cx1 = Math.min(s.caja[2], DIBUJO[2]), cy1 = Math.min(s.caja[3], DIBUJO[3]);
        // Cae la esquirla que, abierta, llega por debajo de la fecha: ahí es donde entra el
        // line-up. Las que quedan por encima no estorban a nadie y se quedan.
        s.cae = iy + ih * cy1 / 100 + s.vy * (1 + DERIVA) + 16 > H - aire;
        s.vista = null;
        const holgura = 0.1 * Math.max(cx1 - cx0, cy1 - cy0) / 100 * iw + 16;
        const x0 = ix + iw * cx0 / 100 - holgura, x1 = ix + iw * cx1 / 100 + holgura;
        const y0 = iy + ih * cy0 / 100 - holgura, y1 = iy + ih * cy1 / 100 + holgura;
        // Cuántas veces su recorrido hace falta para que la caja entera cruce un borde del escenario.
        const mx = s.vx > 0 ? (W - x0) / s.vx : s.vx < 0 ? x1 / -s.vx : Infinity;
        const my = s.vy > 0 ? (H - y0) / s.vy : s.vy < 0 ? y1 / -s.vy : Infinity;
        s.k = Math.max(0.3, Math.min(mx, my) - 1);
      }
      // La caída termina cuando el rótulo del line-up asoma por el borde de abajo, todavía con el
      // escenario fijo: las esquirlas de abajo le dejan el sitio, no se cruzan con él.
      const pin = Math.max(1, root.offsetHeight - relevo - H);
      const entrada = sigue ? parseFloat(getComputedStyle(sigue).paddingTop) || 0 : 0;
      // En el teléfono el borde de abajo es el de la barra de compra: el rótulo no se ve hasta que
      // la pasa, y hasta entonces siguen cayendo esquirlas por ahí.
      const caja = document.querySelector<HTMLElement>('.barra-movil__caja');
      const tapa = caja && caja.offsetHeight ? caja.offsetHeight + (parseFloat(getComputedStyle(caja.parentElement!).paddingBottom) || 0) : 0;
      fin = gsap.utils.clamp(T.open + 0.1, 0.96, 1 - Math.max(0, aire - entrada - tapa) / pin);
      sale = fin - T.salida;
    };

    // LA ZONA SEGURA DE LA FRASE. Con las medidas de maquetación (nada transformado) se calcula
    // dónde queda el polígono de cada esquirla a una apertura dada (lo mismo que hace `apply`:
    // traslación, giro y escala sobre su punto) y si pisa la caja de una parte de la frase más su
    // margen. Con eso: 1) la esquirla que al abrirse del todo, o cuando la cifra ya ha entrado,
    // pisa la zona, anda más (hasta 3 veces su recorrido: en una pantalla estrecha las de los
    // lados acaban fuera del encuadre); 2) cada parte de la frase entra cuando su zona está libre.
    const despeja = (ix: number, iy: number, iw: number, ih: number) => {
      const margen = ZONA + ZONA_DERIVA + (isTouch() ? 0 : ZONA_PUNTERO);
      const oDespeja = isMobile() ? O_DESPEJA_MOVIL : O_DESPEJA;
      const cajas = partes.map(({ el }) => {
        let x = 0, y = 0;
        for (let e: HTMLElement | null = el; e && e !== stage; e = e.offsetParent as HTMLElement | null) { x += e.offsetLeft; y += e.offsetTop; }
        // La parte sube 24 px al entrar: la zona cuenta también de dónde viene.
        return [x - margen, y - margen, x + el.offsetWidth + margen, y + el.offsetHeight + margen + 24];
      });
      const poligono = (s: Shard, o: number, f: number) => {
        const ox = ix + iw * s.ox / 100, oy = iy + ih * s.oy / 100;
        const g = s.rot * o * Math.PI / 180, cs = Math.cos(g), sn = Math.sin(g), e = 1 + s.z * 0.2 * o;
        return s.pts.map(([px, py]) => {
          const x = (ix + iw * px / 100 - ox) * e, y = (iy + ih * py / 100 - oy) * e;
          return [ox + x * cs - y * sn + o * s.vx * f, oy + x * sn + y * cs + o * s.vy * f];
        });
      };
      const corta = (a: number[], b: number[], r: number[]) => {
        // Liang-Barsky: ¿el segmento a-b toca el rectángulo?
        let t0 = 0, t1 = 1;
        const dx = b[0] - a[0], dy = b[1] - a[1];
        for (const [pp, qq] of [[-dx, a[0] - r[0]], [dx, r[2] - a[0]], [-dy, a[1] - r[1]], [dy, r[3] - a[1]]]) {
          if (pp === 0) { if (qq < 0) return false; continue; }
          const t = qq / pp;
          if (pp < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
        }
        return true;
      };
      const dentro = (x: number, y: number, pol: number[][]) => {
        let d = false;
        for (let i = 0, j = pol.length - 1; i < pol.length; j = i++) {
          const [xi, yi] = pol[i], [xj, yj] = pol[j];
          if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) d = !d;
        }
        return d;
      };
      const pisa = (s: Shard, o: number, f: number, r: number[]) => {
        const pol = poligono(s, o, f);
        if (pol.length < 3) return false;
        return pol.some((a, i) => corta(a, pol[(i + 1) % pol.length], r)) || dentro((r[0] + r[2]) / 2, (r[1] + r[3]) / 2, pol);
      };
      for (const s of shards) {
        let f = 1;
        while (f < 3 && (cajas.some((r) => pisa(s, 1, f, r)) || pisa(s, oDespeja, f, cajas[0]))) f += 0.05;
        s.vx *= f; s.vy *= f;
      }
      partes.forEach((p, i) => {
        let libre = 0;
        for (let o = 1; o >= 0; o -= 0.02) if (shards.some((s) => pisa(s, o, 1, cajas[i]))) { libre = o + 0.02; break; }
        p.desde = Math.min(0.96, Math.max(FRASE[i], libre + 0.02, i ? partes[i - 1].desde + FRASE_PASO : 0));
      });
    };

    let primera = true; // el primer pintado pone cada cosa en su estado, sin animarla
    const apply = () => {
      const open = slide(clamp01((state.p - T.crack) / (T.open - T.crack)));
      const fuera = suelta(clamp01((state.p - sale) / (fin - sale)));
      const deriva = clamp01((state.p - T.open) / (1 - T.open)) * DERIVA;
      const c = state.crack;
      deshielo.open = open;
      deshielo.crack = c;

      // Entera hasta que cruje: una sola imagen, sin costuras entre trozos. Y la esquirla que ha
      // caído fuera del encuadre no se pinta.
      const ahora = c > 0;
      if (ahora !== rota) { rota = ahora; gsap.set(entera, { visibility: ahora ? 'hidden' : 'inherit' }); }

      const t = idle.t;
      for (const s of shards) {
        const ve = ahora && !(s.cae && fuera >= 1);
        if (ve !== s.vista) { s.vista = ve; s.el.style.visibility = ve ? 'inherit' : 'hidden'; }
        if (!ve) continue;
        // Las de abajo siguen su camino hasta salir; las demás se abren un poco más, despacio.
        const lejos = open + (s.cae ? fuera * s.k : deriva);
        const jolt = c * 10 * (0.6 + s.z);
        const drift = open * (0.4 + s.z);
        s.x(s.dx * jolt + lejos * s.vx + Math.sin(t * 0.5 + s.ph) * 5 * drift - idle.x * 26 * s.z * open);
        s.y(s.dy * jolt + lejos * s.vy + Math.cos(t * 0.42 + s.ph * 1.3) * 7 * drift - idle.y * 14 * s.z * open);
        s.r(s.rot * (c * 0.18 + open + (s.cae ? fuera * 0.6 : deriva)) + Math.sin(t * 0.3 + s.ph) * 0.8 * drift);
        s.s(1 + s.z * 0.2 * open);
      }
      // El relevo. Mientras la isla grande no está, flota la pequeña en la portada; en cuanto
      // está, se pone encima (mismo sitio, mismo tamaño, mismo vaivén) y la pequeña no se pinta.
      // Cuánto ha subido la página dentro del relevo, en px (con el escenario ya fijo, todo).
      const subida = state.p > 0 ? relevo : state.llegada * relevo;
      // Dos tramos del mismo gesto, con la misma curva: la isla se suelta del papel cuando la letra
      // ya casi no se ve (SUELTA_ISLA del apagado) y en lo que dura el apagado llega a la altura
      // del centro de la pantalla (vy), y crece hasta su tamaño del escenario a lo largo del resto
      // del relevo (v). Así ningún fotograma la deja arriba con media pantalla vacía debajo
      // (ronda 12) ni la hace crecer sobre el rótulo encendido (ronda 13).
      const tramo = Math.max(1, soltada - inicio);
      const sale0 = inicio + SUELTA_ISLA * tramo;
      const vy = viaja(clamp01((subida - sale0) / tramo));
      const v = viaja(clamp01((subida - sale0) / Math.max(1, relevo - sale0)));
      const vaiven = (VAIVEN_CHICA + (1 - VAIVEN_CHICA) * v) * (1 - open);
      const fx = -idle.x * 14 * vaiven, fy = Math.sin(t * 0.7) * VAIVEN * vaiven - Math.min(subida, sale0) * (1 - vy);
      // La pequeña entra con su propia animación (CSS): el relevo espera a que termine.
      const puesta = lista && !(relevada !== true && chica?.getAnimations?.({ subtree: true }).some((a) => a.playState === 'running'));
      if (puesta !== relevada) {
        relevada = puesta;
        isla.style.visibility = puesta ? 'visible' : 'hidden';
        if (chica) chica.style.visibility = puesta ? 'hidden' : 'visible';
      }
      const talla = desde.s + (1 - desde.s) * v;
      // Si alguien baja antes de que la grande esté (aún se descarga, o la entrada no ha acabado),
      // la pequeña hace el mismo viaje: se queda en la pantalla y crece. Así el relevo, cuando
      // llega, sigue siendo en el mismo sitio y al mismo tamaño, sin salto.
      if (!puesta) {
        chicaX?.(fx - desde.x * vy);
        chicaY?.(fy - desde.y * vy + subida);
        chicaS?.(talla / desde.s);
      } else {
        islaX(desde.x * (1 - vy) + fx);
        islaY(desde.y * (1 - vy) + fy);
        islaS(talla);
      }
      // Toda la letra del cartel, en un solo tramo que empieza en ARRIBA (más la lectura): hasta
      // que la isla se suelta baja al 25 %, y el último cuarto se va mientras la isla baja (1,1
      // tramos: lo que tarda en llegar al centro). La isla nunca pasa por encima de letra a más
      // de un 25 %, y la letra no se ha ido del todo mientras la isla sigue arriba (ningún
      // encuadre vacío).
      const u = (subida - inicio) / tramo;
      const sinLetra = u <= SUELTA_ISLA ? 0.75 * suave(clamp01(u / SUELTA_ISLA)) : 0.75 + 0.25 * clamp01((u - SUELTA_ISLA) / 1.1);
      if (sinLetra !== letrasVisto) {
        letrasVisto = sinLetra;
        // !important: la entrada CSS de la ficha y la edición no puede volver a encenderlas.
        for (const el of letras) {
          if (sinLetra === 0) el.style.removeProperty('opacity');
          else el.style.setProperty('opacity', String(1 - sinLetra), 'important');
        }
      }
      // Las fotos, desde el mismo píxel y más despacio: son la imagen grande.
      const sinFotos = cartelAlto ? suave(clamp01((subida - inicio) / Math.max(1, Math.min(inicio - ARRIBA + R_FOTOS * cartelAlto, relevo) - inicio))) : 0;
      if (sinFotos !== fotosVisto) { fotosVisto = sinFotos; for (const el of fotos) el.style.opacity = String(1 - sinFotos); }

      // La luz de la fiesta recorre las grietas con el crujido y se apaga en cuanto se abren.
      const l = c * (1 - clamp01(open / O_LUZ));
      if (l !== luzVista) { luzVista = l; luz.style.opacity = String(l); }
      // Los tres golpes de la frase: el umbral lo pone la apertura; la entrada, el tiempo.
      for (const p of partes) {
        const meta = open >= p.desde ? 1 : open < p.desde - FRASE_VUELTA ? 0 : p.meta < 0 ? 0 : p.meta;
        if (meta !== p.meta) {
          p.meta = meta;
          if (primera) { gsap.killTweensOf(p); p.a = meta; }
          else gsap.to(p, { a: meta, duration: meta ? ENTRA : SALE, ease: meta ? ease.out : ease.soft, overwrite: 'auto' });
        }
        if (p.a === p.visto) continue;
        p.visto = p.a;
        p.el.style.opacity = String(p.a);
        p.y((1 - p.a) * 24);
        if (p === partes[0]) texto.style.visibility = p.a ? 'visible' : 'hidden';
      }
      // Un único golpe. A partir del 90 % la palabra se lee intacta.
      const raja = state.p >= T.raja && state.p < 0.9;
      if (raja !== rajada) { rajada = raja; cifra?.classList.toggle('is-rota', raja); }
      primera = false;
    };

    const checkCrack = () => {
      if (!cracked && state.p >= T.crack) {
        cracked = true;
        gsap.to(state, { crack: 1, duration: CRACK, ease: ease.crack, overwrite: 'auto' });
      } else if (cracked && state.p < T.crack - 0.03) {
        cracked = false;
        gsap.to(state, { crack: 0, duration: 0.3, ease: ease.soft, overwrite: 'auto' });
      }
    };

    // Se mide antes de que ScrollTrigger mida: el aire bajo la fecha mueve el line-up y todo lo
    // que viene detrás, así que tiene que estar puesto cuando se calculan las posiciones.
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    // La sección empieza arriba del todo: primero la portada sale (el relevo) y luego el pin.
    const st = ScrollTrigger.create({
      trigger: root,
      start: () => `top+=${relevo} top`,
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => { state.p = self.progress; checkCrack(); },
    });
    // El relevo: de arriba del todo a que la portada ha salido entera.
    const llega = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: () => `top+=${relevo} top`,
      invalidateOnRefresh: true,
      onUpdate: (self) => { state.llegada = self.progress; },
    });
    // El escenario se repinta en el reloj común solo mientras está en pantalla (reposo incluido).
    const live = ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      // Al salir se pinta una vez más con el estado final: si la página salta de golpe (un ancla,
      // la tecla Fin), nada se queda a medio camino.
      onToggle: (self) => {
        if (self.isActive) gsap.ticker.add(apply);
        else { gsap.ticker.remove(apply); apply(); }
      },
    });
    state.p = st.progress;
    state.llegada = llega.progress;
    if (state.p >= T.crack) { cracked = true; state.crack = 1; }
    // Descargada y decodificada: al ponerla no puede haber un fotograma sin isla.
    const yaEsta = () => { lista = true; };
    const cargada = () => { (entera as HTMLImageElement).decode?.().then(yaEsta, yaEsta); };
    if (!lista) entera.addEventListener('load', cargada, { once: true });
    apply();
    if (live.isActive) gsap.ticker.add(apply);

    return () => {
      gsap.ticker.remove(apply);
      gsap.killTweensOf(state);
      ScrollTrigger.removeEventListener('refreshInit', measure);
      document.documentElement.style.removeProperty('--deshielo-aire');
      document.documentElement.style.removeProperty('--hero-alto');
      entera.removeEventListener('load', cargada);
      enPortada = null;
      isla.style.removeProperty('visibility');
      texto.style.removeProperty('visibility');
      gsap.killTweensOf(partes);
      partes.forEach(({ el }) => gsap.set(el, { clearProps: 'transform,opacity' }));
      fotos.forEach((el) => el.style.removeProperty('opacity'));
      letras.forEach((el) => el.style.removeProperty('opacity'));
      cifra?.classList.remove('is-rota');
      deshielo.compraHasta = Infinity;
      if (chica) { chica.style.removeProperty('visibility'); gsap.set(chica, { clearProps: 'transform' }); }
      deshielo.open = 0;
      deshielo.crack = 0;
      shards.forEach((s) => s.el.style.removeProperty('visibility'));
      st.kill();
      llega.kill();
      live.kill();
    };
  });
}
