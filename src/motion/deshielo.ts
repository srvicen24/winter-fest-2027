// EL DRIVER DEL CONCEPTO (awwwards patterns.md 1 y 2): una sola variable, el progreso del
// scroll dentro del escenario fijo, mueve todo lo que cuenta el deshielo:
//   la niebla que sube por debajo de la portada y la isla que sale de ella, las 7 esquirlas (se
//   separan en capas), la luz cian que recorre las grietas en el crujido, el titular y la fecha
//   que suben por el hueco mientras se abre, el final (las esquirlas de abajo caen y dejan el
//   sitio al line-up; las de arriba se quedan enmarcando la frase) y la nieve (que lee
//   `deshielo.open`).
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

// LA LÍNEA DE TIEMPO DEL ESCENARIO, en progreso del pin (0 queda fijo, 1 se suelta).
//   crack   el crujido: golpe seco por tiempo y se enciende la luz de las grietas
//   open    las esquirlas han llegado a su sitio (de crack a open, power2.inOut)
//   salida  cuánto dura la caída de las esquirlas de abajo: siguen su camino y dejan el encuadre.
//           No tiene hora fija: termina cuando el rótulo del line-up asoma por abajo (se mide,
//           ver measure). Las de arriba no se van: se quedan abiertas alrededor de la frase hasta
//           que el escenario se suelta, y suben con él.
// En escritorio el pin dura dos pantallas. En el teléfono dura una (site.css) y todo va antes: la
// isla cruje nada más quedar fija y la frase está entera a un tercio de pantalla de scroll.
type Tiempos = { crack: number; open: number; salida: number };
const ESCRITORIO: Tiempos = { crack: 0.2, open: 0.7, salida: 0.3 };
const MOVIL: Tiempos = { crack: 0.06, open: 0.55, salida: 0.26 };
const P_NIEBLA = 0.95; // tramo de la llegada de la sección en el que la niebla sube y se deshace
// La isla del escenario sale de la niebla: no se ve hasta que la portada (y la isla de su vídeo)
// ha subido media pantalla, y está entera antes de quedar fija. Nunca hay dos islas a la vez.
const L_ISLA = 0.5;
const L_ISLA_FIN = 0.8;
const SUBE_ISLA = 0.25; // lo que la isla llega de más abajo, en pantallas: sube algo más deprisa que la página
const DERIVA = 0.1; // lo que las esquirlas que se quedan siguen abriéndose hasta que el escenario se suelta
// El dibujo de la isla dentro de su marco (medido en el canal alfa de isla-recortada.png), en %:
// fuera de ahí la caja de una esquirla es aire transparente y no cuenta para salir del encuadre.
const DIBUJO = [3.8, 4.9, 95.7, 94.5];
// La luz es un trazo sobre las grietas: se enciende con el crujido y se ha apagado cuando la
// grieta deja de ser una línea. Nunca coincide con el texto.
const O_LUZ = 0.14;
// El texto sube por el hueco mientras se van las esquirlas: empieza con el centro a medio abrir
// (la luz lleva apagada desde 0,14) y está entero antes de que lleguen a su sitio. Va por detrás
// del hielo: lo que aún no se ha apartado lo tapa, no lo corta.
const O_TEXTO = 0.45;
const O_TEXTO_FIN = 0.85;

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

  // La isla de la portada y la esquirla del 404 flotan con la misma entrada de reposo.
  onPage(() => {
    if (prefersReducedMotion()) return;
    const flotas = gsap.utils.toArray<HTMLElement>('[data-flota]');
    if (!flotas.length) return;
    const setters = flotas.map((el) => ({ x: gsap.quickSetter(el, 'x', 'px'), y: gsap.quickSetter(el, 'y', 'px') }));
    const tick = () => setters.forEach((set, i) => {
      set.x(-idle.x * 18);
      set.y(Math.sin(idle.t * 0.7 + i) * 7 - idle.y * 12);
    });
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
    const fecha = texto.lastElementChild as HTMLElement;
    const sigue = root.nextElementSibling as HTMLElement | null; // el line-up
    const els = gsap.utils.toArray<HTMLElement>('[data-esquirla]', root);
    const niebla = root.querySelector<HTMLElement>('[data-niebla]');
    const banco = root.querySelector<HTMLElement>('[data-niebla-banco]');
    const capas = gsap.utils.toArray<HTMLElement>('[data-niebla-capa]', root);

    const shards: Shard[] = els.map((el, i) => ({
      dx: +el.dataset.dx!, dy: +el.dataset.dy!, z: +el.dataset.z!, rot: +el.dataset.rot!, ph: i * 1.7,
      caja: el.dataset.caja!.split(',').map(Number), vx: 0, vy: 0, k: 1, cae: false, vista: null, el,
      x: gsap.quickSetter(el, 'x', 'px') as (v: number) => void,
      y: gsap.quickSetter(el, 'y', 'px') as (v: number) => void,
      r: gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void,
      s: gsap.quickSetter(el, 'scale') as (v: number) => void,
    }));
    const islaY = gsap.quickSetter(isla, 'y', 'px') as (v: number) => void;
    const islaX = gsap.quickSetter(isla, 'x', 'px') as (v: number) => void;
    const bancoVe = banco ? (gsap.quickSetter(banco, 'opacity') as (v: number) => void) : null;
    const textoY = gsap.quickSetter(texto, 'y', 'px') as (v: number) => void;
    const nieblaY = niebla && banco ? (gsap.quickSetter(banco, 'yPercent') as (v: number) => void) : null;
    const capaX = capas.map((el) => gsap.quickSetter(el, 'xPercent') as (v: number) => void);

    const state = { p: 0, crack: 0, llegada: 0 };
    let cracked = false;
    let nieblaOn: boolean | null = null;
    let rota: boolean | null = null; // la isla es una imagen entera hasta que cruje
    let luzVista = -1, textoVisto = -1, islaVista = -1; // lo último pintado: no se reescribe si no cambia
    let alto = 0; // alto del escenario
    let T = ESCRITORIO;
    let sale = 0.6, fin = 0.9; // la salida de las esquirlas, en progreso (se mide)

    // Lo que depende del tamaño: cuánto se abren las esquirlas, cuánto les falta para salir del
    // encuadre, y el aire que queda bajo la fecha. Lee solo geometría de maquetación (offset*),
    // nunca cajas transformadas: da lo mismo a mitad de scroll que arriba del todo.
    const measure = () => {
      const m = isMobile();
      T = m ? MOVIL : ESCRITORIO;
      const W = stage.offsetWidth, H = stage.offsetHeight;
      alto = H;
      const A = W * 0.36; // cuánto se abren en horizontal y en vertical, en px
      const B = H * (m ? 0.29 : 0.31);
      // En el móvil las esquirlas de los lados salen de la pantalla para dejar sitio al texto.
      const lateral = m ? 2.2 : 1;
      const ix = isla.offsetLeft, iy = isla.offsetTop, iw = isla.offsetWidth, ih = isla.offsetHeight;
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
      const pin = Math.max(1, root.offsetHeight - H);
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

      // La niebla vive bajo la portada: su caja es la primera pantalla de esta sección y sube con
      // la página; dentro, el banco sube algo más deprisa y se deshace contra el borde de la
      // portada (la máscara de site.css). No pasa nunca por encima del rótulo, de la fecha ni de
      // la compra. Sigue ahí cuando asoma la isla, que sale de ella, y se ha deshecho antes de
      // que el escenario quede fijo. Sus dos capas derivan de lado en sentidos opuestos, también
      // en reposo.
      if (nieblaY) {
        const f = clamp01(state.llegada / P_NIEBLA);
        const on = f > 0 && f < 1 && state.p === 0;
        if (on !== nieblaOn) { nieblaOn = on; gsap.set(niebla, { visibility: on ? 'visible' : 'hidden' }); }
        if (on) {
          nieblaY(12 - f * 62);
          bancoVe?.(1 - clamp01((f - 0.78) / 0.22));
          capaX[0]?.(Math.sin(idle.t * 0.16) * 5 - idle.x * 3);
          capaX[1]?.(Math.cos(idle.t * 0.11) * -7 + idle.x * 5);
        }
      }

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
      // La isla entera respira antes de romperse. Mientras llega la sección viene de más abajo
      // (sube algo más deprisa que la página, hasta igualarla al quedar fija) y sale de la niebla:
      // no se ve hasta que la isla del vídeo de la portada ha salido de la pantalla.
      const falta = 1 - state.llegada;
      islaY(Math.sin(t * 0.7) * 6 * (1 - open) + falta * falta * alto * SUBE_ISLA);
      islaX(-idle.x * 14 * (1 - open));
      const iv = state.p > 0 ? 1 : clamp01((state.llegada - L_ISLA) / (L_ISLA_FIN - L_ISLA));
      if (iv !== islaVista) { islaVista = iv; isla.style.opacity = String(iv); }

      // La luz de la fiesta recorre las grietas con el crujido y se apaga en cuanto se abren.
      const l = c * (1 - clamp01(open / O_LUZ));
      if (l !== luzVista) { luzVista = l; luz.style.opacity = String(l); }
      // El titular y la fecha suben por el hueco mientras las esquirlas se apartan.
      const tin = clamp01((open - O_TEXTO) / (O_TEXTO_FIN - O_TEXTO));
      if (tin !== textoVisto) {
        textoVisto = tin;
        texto.style.opacity = String(tin);
        textoY((1 - tin) * 28);
      }
    };

    const checkCrack = () => {
      if (!cracked && state.p >= T.crack) {
        cracked = true;
        gsap.to(state, { crack: 1, duration: CRACK, ease: ease.crack, overwrite: true });
      } else if (cracked && state.p < T.crack - 0.03) {
        cracked = false;
        gsap.to(state, { crack: 0, duration: 0.3, ease: ease.soft, overwrite: true });
      }
    };

    // Se mide antes de que ScrollTrigger mida: el aire bajo la fecha mueve el line-up y todo lo
    // que viene detrás, así que tiene que estar puesto cuando se calculan las posiciones.
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (self) => { state.p = self.progress; checkCrack(); },
    });
    // La llegada: de que la sección asoma por abajo a que el escenario queda fijo.
    const llega = ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'top top',
      onUpdate: (self) => { state.llegada = self.progress; },
    });
    // El escenario se repinta en el reloj común solo mientras está en pantalla (reposo incluido).
    const live = ScrollTrigger.create({
      trigger: root,
      start: 'top bottom',
      end: 'bottom top',
      // Al salir se pinta una vez más con el estado final: si la página salta de golpe (un ancla,
      // la tecla Fin), la niebla no se queda a medio cruzar encima de otra sección.
      onToggle: (self) => {
        if (self.isActive) gsap.ticker.add(apply);
        else { gsap.ticker.remove(apply); apply(); }
      },
    });
    state.p = st.progress;
    state.llegada = llega.progress;
    if (state.p >= T.crack) { cracked = true; state.crack = 1; }
    apply();
    if (live.isActive) gsap.ticker.add(apply);

    return () => {
      gsap.ticker.remove(apply);
      gsap.killTweensOf(state);
      ScrollTrigger.removeEventListener('refreshInit', measure);
      document.documentElement.style.removeProperty('--deshielo-aire');
      isla.style.removeProperty('opacity');
      shards.forEach((s) => s.el.style.removeProperty('visibility'));
      st.kill();
      llega.kill();
      live.kill();
    };
  });
}
