// El titular que sale línea a línea de su máscara. Se escribe en el marcado:
//   data-split="lines"   parte el texto en sus líneas; cada una sube desde debajo de su máscara
//   data-intro           con la entrada de la página, en vez de al llegar con el scroll
//   data-delay="0.2"     retardo extra (segundos)
// Con movimiento reducido no se hace nada; sin JS, el CSS deja el texto a la vista.
// El partido lo hacía SplitText y el disparo, ScrollTrigger. Aquí va lo que la página usaba de los dos (son dos
// titulares de texto llano): el mismo marcado por línea, la misma animación de GSAP y el mismo punto de disparo.
import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';
import { alPasar } from './disparo';

const DURA = 1.2, ESCALON = 0.08; // s: lo que tarda cada línea y lo que espera a la anterior
// El estilo en línea de cada máscara y de cada línea, como lo dejaba SplitText.
const LINEA = 'position: relative; display: block;';
const MASCARA = 'overflow: clip; vertical-align: top;';

/** Las líneas en que el navegador reparte el texto de `el`, medidas sobre el texto sin tocar (los saltos los
 *  decide text-wrap: balance). Solo texto llano; con otra cosa dentro, una sola línea con todo. */
function lineasDe(el: HTMLElement): string[] | null {
  const nodo = el.firstChild;
  if (el.childNodes.length !== 1 || !nodo || nodo.nodeType !== Node.TEXT_NODE) return null;
  const texto = nodo.textContent ?? '';
  const rango = document.createRange();
  const lineas: string[][] = [];
  let arriba = -Infinity;
  for (const m of texto.matchAll(/\S+/g)) {
    const desde = m.index ?? 0;
    rango.setStart(nodo, desde);
    rango.setEnd(nodo, desde + m[0].length);
    const y = rango.getClientRects()[0]?.top ?? arriba;
    if (y > arriba + 1 || !lineas.length) lineas.push([]);
    arriba = Math.max(arriba, y);
    lineas[lineas.length - 1].push(m[0]);
  }
  return lineas.map((palabras, i) => palabras.join(' ') + (i < lineas.length - 1 ? ' ' : ''));
}

/** Parte `el` y lo mantiene partido: vuelve a partir cuando llega la tipografía y cuando cambia su ancho (a los
 *  200 ms). `alPartir` recibe las líneas nuevas y devuelve su animación; si la anterior iba a medias, la nueva
 *  sigue donde iba. Devuelve con qué dejarlo como estaba. */
function parte(el: HTMLElement, alPartir: (lineas: HTMLElement[]) => gsap.core.Tween | undefined) {
  const original = { html: el.innerHTML, nombre: el.getAttribute('aria-label') };
  // El nombre accesible va en el elemento y las líneas se callan: solo vale en un título. (En otro elemento,
  // aria-label es un atributo prohibido: el texto se deja tal cual, en sus líneas.)
  const titulo = /^H[1-6]$/.test(el.tagName);
  let anim: gsap.core.Tween | undefined;
  let ancho = -1, espera = 0;
  const deshace = () => {
    const iba = anim?.totalTime() ?? 0;
    anim?.revert();
    anim = undefined;
    el.innerHTML = original.html;
    if (original.nombre === null) el.removeAttribute('aria-label'); else el.setAttribute('aria-label', original.nombre);
    return iba;
  };
  const hace = () => {
    const iba = deshace();
    const textos = lineasDe(el);
    const alinea = `text-align: ${getComputedStyle(el).textAlign || 'left'};`;
    if (titulo) el.setAttribute('aria-label', (el.textContent ?? '').trim());
    const lineas = (textos ?? [null]).map((texto) => {
      const linea = document.createElement('div');
      linea.className = 'split-line';
      linea.style.cssText = `${LINEA} ${alinea}`;
      if (texto === null) linea.innerHTML = original.html; else linea.textContent = texto;
      return linea;
    });
    el.replaceChildren(...lineas.map((linea) => {
      const mascara = document.createElement('div');
      mascara.className = 'split-line-mask';
      mascara.style.cssText = `${LINEA} ${alinea} ${MASCARA}`;
      if (titulo) { mascara.setAttribute('aria-hidden', 'true'); linea.setAttribute('aria-hidden', 'true'); }
      mascara.append(linea);
      return mascara;
    }));
    ancho = el.offsetWidth;
    anim = alPartir(lineas);
    if (anim && iba) anim.totalTime(iba);
  };
  const mira = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
    clearTimeout(espera);
    espera = window.setTimeout(() => { if (el.offsetWidth !== ancho) hace(); }, 200);
  });
  hace();
  mira?.observe(el);
  document.fonts?.addEventListener('loadingdone', hace);
  return () => {
    mira?.disconnect();
    clearTimeout(espera);
    document.fonts?.removeEventListener('loadingdone', hace);
    deshace();
    el.style.removeProperty('visibility');
  };
}

// Volver a partir (al cargar la fuente, al cambiar el ancho) no repite la salida de un texto que ya salió:
// el estado vive fuera de cada partido.
function titular(el: HTMLElement, isIntro: boolean) {
  const delay = parseFloat(el.dataset.delay || '0');
  const s = { tween: undefined as gsap.core.Tween | undefined, done: false, requested: false };
  const quita = parte(el, (lineas) => {
    gsap.set(el, { visibility: 'visible' });
    if (s.done) return;
    return (s.tween = gsap.from(lineas, {
      yPercent: 145, // la línea sale de la máscara con su tilde (engine.css)
      rotate: 2,
      duration: DURA,
      stagger: ESCALON,
      ease: ease.out,
      delay,
      paused: !s.requested,
      onComplete: () => { s.done = true; },
    }));
  });
  const play = () => { s.requested = true; s.tween?.play(); };
  // Con el scroll: cuando el borde de arriba del titular pasa el 88 % de la pantalla, una vez.
  const quitaDisparo = isIntro ? undefined : alPasar(el, 88, play);
  return { play, quita: () => { quitaDisparo?.(); quita(); } };
}

/** Prepara cada titular de `root`. Devuelve la entrada de la página (en pausa) y con qué deshacerlo todo. */
export function initReveals(root: ParentNode = document, { sinIntro = false } = {}) {
  const intro = gsap.timeline({ paused: true });
  const quitas: (() => void)[] = [];
  const deshace = () => quitas.splice(0).forEach((fn) => fn());
  if (prefersReducedMotion()) return { intro, deshace };

  root.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const isIntro = el.hasAttribute('data-intro');
    // Sin entrada (se llega por navegación interna): el texto está en su sitio, sin partir.
    if (isIntro && sinIntro) return void gsap.set(el, { visibility: 'visible' });
    const t = titular(el, isIntro);
    quitas.push(t.quita);
    if (isIntro) intro.add(t.play, 0);
  });
  return { intro, deshace };
}
