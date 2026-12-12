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

const WAVE = [0, 0.06, 0.1, 0.13]; // segundos: huecos de 60, 40 y 30 ms

// Line-up: en escritorio la foto del marco es la del nombre que cruza el centro de la
// pantalla (o el que señala el puntero). Los nombres se estiran al entrar, una sola vez.
function lineup() {
  const rows = gsap.utils.toArray<HTMLElement>('[data-dj]');
  const caras = gsap.utils.toArray<HTMLElement>('[data-cara]');
  if (!rows.length) return;
  // La foto nueva entra con su cortinilla por encima de la anterior, que se queda quieta debajo
  // hasta quedar tapada (site.css). El orden de apilado es el de llegada: si se pasa deprisa por
  // varios nombres, cada foto tapa a la que había, nunca reaparece una más vieja.
  let z = 1;
  const activate = (i: number) => {
    rows.forEach((row, n) => row.classList.toggle('is-activo', n === i));
    caras.forEach((cara, n) => {
      const on = n === i;
      if (on && !cara.classList.contains('is-activa')) cara.style.zIndex = String(++z);
      cara.classList.toggle('is-activa', on);
    });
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
  // El estirado de anchura (DESIGN.md, tipografía cinética): cada nombre se abre una vez al
  // entrar. Si entran varios en el mismo fotograma (se llega por un ancla o con un gesto largo)
  // salen en ola, con huecos que se acortan, en vez de abrirse todos a la vez.
  if (!prefersReducedMotion()) {
    const names = gsap.utils.toArray<HTMLElement>('[data-wdth]');
    const to = new Map(names.map((el) => [el, parseFloat(getComputedStyle(el).getPropertyValue('--wdth')) || 80]));
    gsap.set(names, { '--wdth': 62 });
    ScrollTrigger.batch(names, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        '--wdth': (_i: number, el: HTMLElement) => to.get(el) ?? 80,
        duration: 1.3,
        ease: ease.out,
        stagger: (i: number) => WAVE[Math.min(i, WAVE.length - 1)],
        overwrite: true,
      }),
    });
  }
  return () => { triggers.forEach((t) => t.kill()); off.forEach((fn) => fn()); caras.forEach((cara) => cara.style.removeProperty('z-index')); };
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
