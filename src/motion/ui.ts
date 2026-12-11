// Comportamiento de la página que no es el concepto: cuenta atrás, barra del móvil,
// la foto activa del line-up, el estirado de los nombres y el bucle de la portada.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { countdown } from '../data/site';
import { ease, isTouch, onPage, prefersReducedMotion } from '../engine';

gsap.registerPlugin(ScrollTrigger);

function cuentaAtras() {
  const els = document.querySelectorAll<HTMLElement>('[data-cuenta]');
  if (!els.length) return;
  const paint = () => {
    const text = countdown();
    els.forEach((el) => { if (el.textContent !== text) el.textContent = text; });
  };
  paint();
  const id = setInterval(paint, 60_000);
  return () => clearInterval(id);
}

// La barra del móvil se aparta mientras la sección de entradas está en pantalla.
function barraMovil() {
  const entradas = document.querySelector('[data-entradas]');
  if (!entradas || !document.querySelector('[data-barra-movil]')) return;
  const set = (on: boolean) => document.documentElement.classList.toggle('en-entradas', on);
  const st = ScrollTrigger.create({
    trigger: entradas,
    start: 'top 85%',
    onEnter: () => set(true),
    onLeaveBack: () => set(false),
  });
  return () => { st.kill(); document.documentElement.classList.remove('en-entradas'); };
}

// Line-up: en escritorio la foto del marco es la del nombre que cruza el centro de la
// pantalla (o el que señala el puntero). Los nombres se estiran al entrar, una sola vez.
function lineup() {
  const rows = gsap.utils.toArray<HTMLElement>('[data-dj]');
  const caras = gsap.utils.toArray<HTMLElement>('[data-cara]');
  if (!rows.length) return;
  const activate = (i: number) => {
    rows.forEach((row, n) => row.classList.toggle('is-activo', n === i));
    caras.forEach((cara, n) => cara.classList.toggle('is-activa', n === i));
  };
  const triggers = rows.map((row, i) => ScrollTrigger.create({
    trigger: row,
    start: 'top 55%',
    end: 'bottom 55%',
    onToggle: (self) => self.isActive && activate(i),
  }));
  const off: (() => void)[] = [];
  if (!isTouch()) rows.forEach((row, i) => {
    const enter = () => activate(i);
    row.addEventListener('pointerenter', enter);
    off.push(() => row.removeEventListener('pointerenter', enter));
  });
  if (!prefersReducedMotion()) {
    gsap.utils.toArray<HTMLElement>('[data-wdth]').forEach((el) => {
      const to = parseFloat(getComputedStyle(el).getPropertyValue('--wdth')) || 80;
      gsap.fromTo(el, { '--wdth': 62 }, {
        '--wdth': to, duration: 1.3, ease: ease.out,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      });
    });
  }
  return () => { triggers.forEach((t) => t.kill()); off.forEach((fn) => fn()); };
}

// Bucle de la portada: solo con movimiento permitido y sin ahorro de datos; se para fuera
// de pantalla y con su botón. Sin vídeo, la portada es la imagen fija.
function bucle() {
  const video = document.querySelector<HTMLVideoElement>('[data-hero-video]');
  if (!video || prefersReducedMotion()) return;
  if ((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData) return;
  const button = document.querySelector<HTMLButtonElement>('[data-hero-pausa]');
  let wanted = true;
  const play = () => { if (wanted) video.play().catch(() => {}); };
  const onPlaying = () => video.classList.add('is-playing');
  video.addEventListener('playing', onPlaying);
  video.preload = 'auto';
  const st = ScrollTrigger.create({
    trigger: video.closest('section'),
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => (self.isActive ? play() : video.pause()),
  });
  if (st.isActive) play();
  const toggle = () => {
    wanted = !wanted;
    if (wanted) play(); else video.pause();
    if (button) button.textContent = wanted ? button.dataset.on! : button.dataset.off!;
  };
  if (button) { button.hidden = false; button.addEventListener('click', toggle); }
  return () => { st.kill(); video.removeEventListener('playing', onPlaying); button?.removeEventListener('click', toggle); };
}

export function startUI() {
  onPage(({ intro }) => {
    const cleanups = [cuentaAtras(), barraMovil(), lineup(), bucle()];
    // Entrada de la portada: la isla sube flotando 24 px mientras el rótulo entra por líneas.
    const isla = document.querySelector('[data-hero-isla]');
    if (isla && !prefersReducedMotion()) intro.add(gsap.from(isla, { y: 24, duration: 1.6, ease: ease.out }), 0);
    return () => cleanups.forEach((fn) => fn?.());
  });
}
