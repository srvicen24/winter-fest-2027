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
export const deshielo = { open: 0, crack: 0 };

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
//   raja    la cifra («11 DJs») cruje: golpe seco por tiempo, y desde ahí su trozo se va soltando
//           con el scroll hasta que el escenario se suelta.
// En escritorio el pin dura 1,15 pantallas; en el teléfono, 0,85 (site.css). En los dos la isla
// cruje nada más llegar al centro: no hay una pantalla de isla sola antes del primer dato. Y no hay
// un tramo en el que el scroll no cambie nada: mientras la frase está entera, las esquirlas de
// abajo caen, la cifra se raja y el line-up sube por abajo (ronda 9: antes el pin duraba 1,45
// pantallas y, con la frase ya puesta, pasaba media pantalla de scroll sin que se moviera nada).
type Tiempos = { crack: number; open: number; salida: number; raja: number };
const ESCRITORIO: Tiempos = { crack: 0.08, open: 0.6, salida: 0.26, raja: 0.64 };
const MOVIL: Tiempos = { crack: 0.06, open: 0.58, salida: 0.26, raja: 0.6 };
// LA FRASE entra en tres golpes, cifra, lema y fecha, cada uno al cruzar su umbral de apertura
// (`deshielo.open`, el mismo valor que mueve las esquirlas) y cada uno por tiempo: sube 24 px y
// aparece en ENTRA segundos; si la página vuelve atrás por debajo del umbral, se va en SALE. No va
// atado al scroll fotograma a fotograma: quien se para a mitad no se encuentra una fecha al 30 %.
// El umbral de cada parte es su valor de FRASE o, si es más tarde, el momento en que ninguna
// esquirla pisa su zona segura (se mide: ver `despeja`).
const FRASE = [0.5, 0.62, 0.72];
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
// EL RELEVO, en progreso de la salida de la portada (0 arriba del todo, 1 cuando la portada ha
// salido entera y empieza el pin). La isla de la portada y la del escenario son el mismo dibujo:
// en cuanto la grande está descargada se pone encima de la pequeña, en su sitio, a su tamaño y con
// su mismo vaivén, y la pequeña deja de pintarse. Desde ahí hay una sola isla:
//   R_VIAJE  el cartel sube con la página y la isla no: se queda en la pantalla y viaja al centro
//            del escenario creciendo hasta su tamaño (power2.out: crece desde el primer píxel de
//            scroll y llega parada justo cuando la portada ha terminado de subir; con inOut, a un
//            tercio del camino seguía pequeña en mitad de una pantalla vacía).
//   R_CARTEL las fotos y sus cuatro nombres se van juntos: se apagan mientras suben, entre el 14 %
//            y el 55 % del alto del cartel. Cuando la cabecera corta las caras ya no hay ni foto
//            ni nombre (antes los nombres quedaban sobre una franja de retratos sin cabeza).
//   R_SALE   el rótulo sube por detrás de la isla, que viene hacia delante, y se apaga mientras
//            ella lo cruza: es letra grande y está pegado a la isla desde el reposo, así que el
//            cruce se ve, como profundidad. La ficha y los créditos, que son letra pequeña, no
//            van por tiempo sino por distancia: cada uno se ha apagado del todo antes de que el
//            borde de abajo de la isla lo toque (SALE_MARGEN px antes) y empieza a hacerlo
//            SALE_TRAMO de pantalla antes. No queda una línea a medio tapar. La compra no se apaga.
const R_VIAJE = [0, 1];
const R_SALE = [0.02, 0.15];
const R_CARTEL = [0.14, 0.55];
const SALE_MARGEN = 10;
const SALE_TRAMO = 0.11;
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
    let rajada: boolean | null = null, sueltaVista = -1;

    const sigue = root.nextElementSibling as HTMLElement | null; // el line-up
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const chica = hero?.querySelector<HTMLElement>('[data-hero-isla]') ?? null; // la isla de la portada
    const seVan = hero ? gsap.utils.toArray<HTMLElement>('.hero__titulo, .hero__ficha, .hero__elenco', hero) : [];
    // Las fotos del cartel y sus nombres (la isla pequeña no: es la que viaja).
    const cartel = hero ? gsap.utils.toArray<HTMLElement>('.cartel__foto, .cartel__reparto, .cartel__edicion', hero) : [];
    let cartelAlto = 0, cartelVisto = -1;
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
    const saleVisto = seVan.map(() => -1);
    // Dónde empieza cada uno en la página y dónde está el centro de la isla en el escenario.
    let saleTop: number[] = [], islaCY = 0, islaAlto = 0, tramo = 80;
    let luzVista = -1; // lo último pintado: no se reescribe si no cambia
    let heroAlto = 0; // alto de la portada: lo que dura el relevo, en px de scroll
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
      document.documentElement.style.setProperty('--hero-alto', `${heroAlto}px`);
      const A = W * 0.36; // cuánto se abren en horizontal y en vertical, en px
      const B = H * (m ? 0.29 : 0.31);
      // En el móvil las esquirlas de los lados salen de la pantalla para dejar sitio al texto.
      const lateral = m ? 2.2 : 1;
      const ix = isla.offsetLeft, iy = isla.offsetTop, iw = isla.offsetWidth, ih = isla.offsetHeight;
      // La isla de la portada, en px de página (que arriba del todo son los de la pantalla): su
      // caja de maquetación, sin transformaciones. El escenario está fijo desde el primer píxel
      // de scroll, así que comparten coordenadas.
      islaCY = iy + ih / 2; islaAlto = ih; tramo = H * SALE_TRAMO;
      saleTop = seVan.map((el) => { let y = 0; for (let e: HTMLElement | null = el; e; e = e.offsetParent as HTMLElement | null) y += e.offsetTop; return y; });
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
      const aire = Math.max(0, H - (fecha.offsetTop + fecha.offsetHeight));
      document.documentElement.style.setProperty('--deshielo-aire', `${Math.round(aire)}px`);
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
      const pin = Math.max(1, root.offsetHeight - heroAlto - H);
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
        while (f < 3 && (cajas.some((r) => pisa(s, 1, f, r)) || pisa(s, O_DESPEJA, f, cajas[0]))) f += 0.05;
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
      const q = state.p > 0 ? 1 : state.llegada;
      const v = viaja(clamp01((q - R_VIAJE[0]) / (R_VIAJE[1] - R_VIAJE[0])));
      const vaiven = (VAIVEN_CHICA + (1 - VAIVEN_CHICA) * v) * (1 - open);
      const fx = -idle.x * 14 * vaiven, fy = Math.sin(t * 0.7) * VAIVEN * vaiven;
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
        chicaX?.(fx - desde.x * v);
        chicaY?.(fy - desde.y * v + state.llegada * heroAlto);
        chicaS?.(talla / desde.s);
      } else {
        islaX(desde.x * (1 - v) + fx);
        islaY(desde.y * (1 - v) + fy);
        islaS(talla);
      }
      // El borde de abajo de la isla en la pantalla y cuánto ha subido la página.
      const bajo = islaCY + desde.y * (1 - v) + islaAlto * talla / 2;
      const subida = state.llegada * heroAlto;
      // Las fotos y sus nombres se apagan juntos mientras suben.
      const sinCartel = state.p > 0 ? 1 : cartelAlto ? suave(clamp01((subida / cartelAlto - R_CARTEL[0]) / (R_CARTEL[1] - R_CARTEL[0]))) : 0;
      if (sinCartel !== cartelVisto) { cartelVisto = sinCartel; for (const el of cartel) el.style.opacity = String(1 - sinCartel); }
      seVan.forEach((el, i) => {
        let apaga = 0;
        if (puesta && state.p > 0) apaga = 1;
        else if (puesta && i === 0) apaga = suave(clamp01((q - R_SALE[0]) / (R_SALE[1] - R_SALE[0])));
        else if (puesta && q > 0) apaga = 1 - suave(clamp01((saleTop[i] - subida - bajo - SALE_MARGEN) / tramo));
        if (apaga !== saleVisto[i]) { saleVisto[i] = apaga; el.style.opacity = String(1 - apaga); }
      });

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
      // La cifra cruje (el golpe y la suelta lenta son de site.css, .rota) y su trozo sigue
      // soltándose con el scroll hasta que el escenario se suelta.
      if (cifra) {
        const raja = rajada ? state.p >= T.raja - 0.03 : state.p >= T.raja;
        if (raja !== rajada) { rajada = raja; cifra.classList.toggle('is-rota', raja); }
        const sl = Math.round(clamp01((state.p - T.raja) / (1 - T.raja)) * 40) / 40;
        if (sl !== sueltaVista) { sueltaVista = sl; cifra.style.setProperty('--suelta', String(sl)); }
      }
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
      start: () => `top+=${heroAlto} top`,
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => { state.p = self.progress; checkCrack(); },
    });
    // El relevo: de arriba del todo a que la portada ha salido entera.
    const llega = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: () => `top+=${heroAlto} top`,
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
      cartel.forEach((el) => el.style.removeProperty('opacity'));
      cifra?.classList.remove('is-rota');
      cifra?.style.removeProperty('--suelta');
      if (chica) { chica.style.removeProperty('visibility'); gsap.set(chica, { clearProps: 'transform' }); }
      seVan.forEach((el) => el.style.removeProperty('opacity'));
      deshielo.open = 0;
      deshielo.crack = 0;
      shards.forEach((s) => s.el.style.removeProperty('visibility'));
      st.kill();
      llega.kill();
      live.kill();
    };
  });
}
