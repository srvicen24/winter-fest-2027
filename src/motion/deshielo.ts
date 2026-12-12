// EL DRIVER DEL CONCEPTO (awwwards patterns.md 1 y 2): una sola variable, el progreso del
// scroll dentro del escenario fijo, mueve todo lo que cuenta el deshielo:
//   la niebla que cruza la pantalla al dejar la portada, las 7 esquirlas (se separan en capas),
//   la luz cian que asoma por las grietas, el titular y la fecha que aparecen en el hueco, y la
//   nieve (que lee `deshielo.open`).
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

const P_NIEBLA = 0.9; // tramo de la llegada de la sección en el que la niebla cruza la pantalla
const P_CRACK = 0.2; // progreso del escenario donde cruje
// Progreso donde las esquirlas llegan a su sitio. El resto es la pausa para leer: 0,4 pantallas.
// (Con 0,7 eran 0,6 pantallas en las que el scroll solo movía la nieve.)
const P_OPEN = 0.8;

type Shard = {
  dx: number; dy: number; z: number; rot: number; ph: number;
  x: (v: number) => void; y: (v: number) => void; r: (v: number) => void; s: (v: number) => void;
};

const clamp01 = gsap.utils.clamp(0, 1);

export function startDeshielo() {
  const slide = gsap.parseEase(ease.inOut);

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
    const els = gsap.utils.toArray<HTMLElement>('[data-esquirla]', root);
    const niebla = root.querySelector<HTMLElement>('[data-niebla]');
    const capas = gsap.utils.toArray<HTMLElement>('[data-niebla-capa]', root);

    const shards: Shard[] = els.map((el, i) => ({
      dx: +el.dataset.dx!, dy: +el.dataset.dy!, z: +el.dataset.z!, rot: +el.dataset.rot!, ph: i * 1.7,
      x: gsap.quickSetter(el, 'x', 'px') as (v: number) => void,
      y: gsap.quickSetter(el, 'y', 'px') as (v: number) => void,
      r: gsap.quickSetter(el, 'rotation', 'deg') as (v: number) => void,
      s: gsap.quickSetter(el, 'scale') as (v: number) => void,
    }));
    const islaY = gsap.quickSetter(isla, 'y', 'px') as (v: number) => void;
    const islaX = gsap.quickSetter(isla, 'x', 'px') as (v: number) => void;
    const textoY = gsap.quickSetter(texto, 'y', 'px') as (v: number) => void;
    const nieblaY = niebla ? (gsap.quickSetter(niebla, 'yPercent') as (v: number) => void) : null;
    const capaX = capas.map((el) => gsap.quickSetter(el, 'xPercent') as (v: number) => void);

    const state = { p: 0, crack: 0, llegada: 0 };
    let cracked = false;
    let nieblaOn: boolean | null = null;
    let rotas: boolean | null = null;
    let A = 0, B = 0; // cuánto se abren en horizontal y en vertical, en px
    let lateral = 1; // en el móvil, las esquirlas de los lados salen de la pantalla para dejar sitio al texto

    const measure = () => {
      const r = stage.getBoundingClientRect();
      const m = isMobile();
      A = r.width * 0.36;
      lateral = m ? 2.2 : 1;
      B = r.height * (m ? 0.29 : 0.31);
    };

    const apply = () => {
      const open = slide(clamp01((state.p - P_CRACK) / (P_OPEN - P_CRACK)));
      const c = state.crack;
      deshielo.open = open;
      deshielo.crack = c;

      // La niebla sube desde abajo mientras la sección llega (llegada 0→1) y ha salido por
      // arriba justo antes de que el escenario quede fijo: recorre dos pantallas en menos de una
      // de scroll, así que adelanta a la página, y la isla queda limpia mucho antes del crujido.
      // Sus dos capas derivan de lado en sentidos opuestos, también en reposo.
      if (nieblaY) {
        const f = clamp01(state.llegada / P_NIEBLA);
        const on = f > 0 && f < 1 && state.p === 0;
        if (on !== nieblaOn) { nieblaOn = on; gsap.set(niebla, { visibility: on ? 'visible' : 'hidden' }); }
        if (on) {
          nieblaY(100 - f * 200);
          capaX[0]?.(Math.sin(idle.t * 0.16) * 5 - idle.x * 3);
          capaX[1]?.(Math.cos(idle.t * 0.11) * -7 + idle.x * 5);
        }
      }

      // Entera hasta que cruje: una sola imagen, sin costuras entre trozos.
      const now = c > 0;
      if (now !== rotas) {
        rotas = now;
        gsap.set(entera, { visibility: now ? 'hidden' : 'inherit' });
        gsap.set(els, { visibility: now ? 'inherit' : 'hidden' });
      }

      const t = idle.t;
      for (const s of shards) {
        const reach = 0.75 + s.z * 0.5; // las de delante viajan más: capas
        const jolt = c * 10 * (0.6 + s.z);
        const drift = open * (0.4 + s.z);
        const ax = Math.abs(s.dx) > 0.9 ? A * lateral : A;
        s.x(s.dx * (jolt + open * ax * reach) + Math.sin(t * 0.5 + s.ph) * 5 * drift - idle.x * 26 * s.z * open);
        s.y(s.dy * (jolt + open * B * reach) + Math.cos(t * 0.42 + s.ph * 1.3) * 7 * drift - idle.y * 14 * s.z * open);
        s.r(s.rot * (c * 0.18 + open) + Math.sin(t * 0.3 + s.ph) * 0.8 * drift);
        s.s(1 + s.z * 0.2 * open);
      }
      // La isla entera respira antes de romperse.
      islaY(Math.sin(t * 0.7) * 6 * (1 - open));
      islaX(-idle.x * 14 * (1 - open));

      // La luz de la fiesta asoma por las grietas y se apaga al abrirse el hueco.
      luz.style.opacity = String(c * (1 - clamp01(open * 1.5)));
      // El titular y la fecha entran en la grieta.
      const tin = clamp01((open - 0.28) / 0.45);
      texto.style.opacity = String(tin);
      textoY((1 - tin) * 28);
    };

    const checkCrack = () => {
      if (!cracked && state.p >= P_CRACK) {
        cracked = true;
        gsap.to(state, { crack: 1, duration: CRACK, ease: ease.crack, overwrite: true });
      } else if (cracked && state.p < P_CRACK - 0.03) {
        cracked = false;
        gsap.to(state, { crack: 0, duration: 0.3, ease: ease.soft, overwrite: true });
      }
    };

    measure();
    const st = ScrollTrigger.create({
      trigger: root,
      start: 'top top',
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onRefresh: measure,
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
    if (state.p >= P_CRACK) { cracked = true; state.crack = 1; }
    apply();
    if (live.isActive) gsap.ticker.add(apply);

    return () => {
      gsap.ticker.remove(apply);
      gsap.killTweensOf(state);
      st.kill();
      llega.kill();
      live.kill();
    };
  });
}
