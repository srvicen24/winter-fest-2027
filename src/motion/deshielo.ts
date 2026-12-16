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
import { CRACK, ease, isMobile, onPage, prefersReducedMotion } from '../engine';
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
// En escritorio el pin dura algo menos de pantalla y media; en el teléfono, una (site.css). En los
// dos la isla cruje nada más llegar al centro: no hay una pantalla de isla sola antes del primer dato.
type Tiempos = { crack: number; open: number; salida: number };
const ESCRITORIO: Tiempos = { crack: 0.08, open: 0.58, salida: 0.26 };
const MOVIL: Tiempos = { crack: 0.06, open: 0.55, salida: 0.26 };
// EL RELEVO, en progreso de la salida de la portada (0 arriba del todo, 1 cuando la portada ha
// salido entera y empieza el pin). La isla de la portada y la del escenario son el mismo dibujo:
// en cuanto la grande está descargada se pone encima de la pequeña, en su sitio, a su tamaño y con
// su mismo vaivén, y la pequeña deja de pintarse. Desde ahí hay una sola isla:
//   R_VIAJE  el cartel sube con la página y la isla no: se queda en la pantalla y viaja al centro
//            del escenario creciendo hasta su tamaño (power2.inOut: sale despacio, cruza y llega
//            parada justo cuando la portada ha terminado de subir).
//   R_SALE   el rótulo sube por detrás de la isla, que viene hacia delante, y se apaga mientras
//            ella lo cruza: es letra grande y está pegado a la isla desde el reposo, así que el
//            cruce se ve, como profundidad. La ficha y los créditos, que son letra pequeña, no
//            van por tiempo sino por distancia: cada uno se ha apagado del todo antes de que el
//            borde de abajo de la isla lo toque (SALE_MARGEN px antes) y empieza a hacerlo
//            SALE_TRAMO de pantalla antes. No queda una línea a medio tapar. La compra no se apaga.
const R_VIAJE = [0, 1];
const R_SALE = [0.03, 0.2];
const SALE_MARGEN = 10;
const SALE_TRAMO = 0.11;
// El vaivén de reposo de la isla, en px. En la portada (pequeña) es menos de la mitad.
const VAIVEN = 6;
const VAIVEN_CHICA = 0.4;
const DERIVA = 0.1; // lo que las esquirlas que se quedan siguen abriéndose hasta que el escenario se suelta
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
  const viaja = gsap.parseEase('power2.inOut'); // la isla sale despacio y llega parada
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
    // Intervalos de apertura, no segundos. Primero la cifra, luego el lema y la fecha.
    const partes = [
      { el: texto.querySelector<HTMLElement>('.deshielo__total')!, desde: 0.42, hasta: 0.69 },
      { el: texto.querySelector<HTMLElement>('.deshielo__lema')!, desde: 0.56, hasta: 0.82 },
      { el: fecha, desde: 0.68, hasta: 0.94 },
    ].map((p) => ({ ...p, y: gsap.quickSetter(p.el, 'y', 'px'), visto: -1 }));
    const sigue = root.nextElementSibling as HTMLElement | null; // el line-up
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    const chica = hero?.querySelector<HTMLElement>('[data-hero-isla]') ?? null; // la isla de la portada
    const seVan = hero ? gsap.utils.toArray<HTMLElement>('.hero__titulo, .hero__ficha, .hero__elenco', hero) : [];
    const els = gsap.utils.toArray<HTMLElement>('[data-esquirla]', root);

    const escala = (el: HTMLElement) => {
      const x = gsap.quickSetter(el, 'scaleX');
      const y = gsap.quickSetter(el, 'scaleY');
      return (v: number) => { x(v); y(v); };
    };
    const shards: Shard[] = els.map((el, i) => ({
      dx: +el.dataset.dx!, dy: +el.dataset.dy!, z: +el.dataset.z!, rot: +el.dataset.rot!, ph: i * 1.7,
      caja: el.dataset.caja!.split(',').map(Number), vx: 0, vy: 0, k: 1, cae: false, vista: null, el,
      x: gsap.quickSetter(el, 'x', 'px') as (v: number) => void,
      y: gsap.quickSetter(el, 'y', 'px') as (v: number) => void,
      r: gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void,
      s: escala(el),
    }));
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
      for (const s of shards) {
        const reach = 0.75 + s.z * 0.5; // las de delante viajan más: capas
        s.vx = s.dx * (Math.abs(s.dx) > 0.9 ? A * lateral : A) * reach;
        s.vy = s.dy * B * reach;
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
      // Tres entradas reversibles gobernadas por la misma apertura que las esquirlas.
      for (const p of partes) {
        const avance = suave(clamp01((open - p.desde) / (p.hasta - p.desde)));
        if (avance === p.visto) continue;
        if (p === partes[0]) texto.style.visibility = avance ? 'visible' : 'hidden';
        p.visto = avance;
        p.el.style.opacity = String(avance);
        p.y((1 - avance) * 24);
      }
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
      partes.forEach(({ el }) => gsap.set(el, { clearProps: 'transform,opacity' }));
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
