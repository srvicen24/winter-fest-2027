import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { enLibre, onPage, prefersReducedMotion } from '../engine';
import { idle } from './idle';
import { calientaMuestras } from './calienta';

export const ARRIBA = 16;
export function islaEnPortada() {
  const box = document.querySelector('[data-hero-isla]')?.getBoundingClientRect();
  return box ? { x: box.x, y: box.y, w: box.width, h: box.height } : null;
}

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
    const root = document.querySelector<HTMLElement>('[data-lona]');
    const hero = document.querySelector<HTMLElement>('[data-hero]');
    if (!root || !hero || prefersReducedMotion()) return;
    const isla = hero.querySelector<HTMLElement>('[data-hero-isla]')!;
    const luces = (host: Element) => Array.from(host.querySelectorAll<HTMLElement>('[data-angulo]'),
      el => ({ el, base: Number(el.dataset.angulo) }));
    const cielo = luces(hero), cabina = luces(root);
    const apagar = luzCartel(hero.querySelector<HTMLImageElement>('.cartel__foto img')!);
    const quitaMuestras = calientaMuestras();

    // La tela se mueve solo en CSS. Este reloj anima la isla y los focos
    // de cada sección mientras está en pantalla, incluso si se ven las dos.
    function ilumina(haces: typeof cielo, portada: boolean) {
      haces.forEach(({ el, base }, i) => {
        const onda = Math.sin(idle.t * (portada ? .42 : .66) + i * 1.7);
        const giro = base + onda * (portada ? 11 : 19) + idle.x * 6;
        el.style.transform = `rotate(${giro}deg)`;
        el.style.opacity = String((portada ? .83 : .68) + .14 * onda);
      });
    }
    const portada = ScrollTrigger.create({ trigger: hero, start: -1, end: 'bottom top' });
    const sala = ScrollTrigger.create({ trigger: root, start: 'top bottom', end: 'bottom top' });
    const tick = () => {
      if (idle.paused || document.hidden) return;
      if (portada.isActive) {
        isla.style.transform = `translate3d(${-idle.x * 5}px,${Math.sin(idle.t * .75) * 2.5}px,0)`;
        if (document.documentElement.classList.contains('luces')) ilumina(cielo, true);
      }
      if (sala.isActive) ilumina(cabina, false);
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      portada.kill();
      sala.kill();
      quitaMuestras();
      apagar();
      isla.style.removeProperty('transform');
    };
  });
}
