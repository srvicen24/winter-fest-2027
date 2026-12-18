// La lona. Un solo progreso posiciona el tejido, el techo, la cabina y el mensaje.
// Los barridos y el vaivén leen la misma fase de reposo que la nieve.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { onPage, prefersReducedMotion } from '../engine';
import { idle } from './idle';

export const ARRIBA = 16;
export const lona = { open: 0, compraHasta: Infinity };
export function islaEnPortada() {
  const box = document.querySelector('[data-hero-isla]')?.getBoundingClientRect();
  return box ? { x: box.x, y: box.y, w: box.width, h: box.height } : null;
}

function tramo(y: number, a: number, b: number) {
  const p = Math.min(1, Math.max(0, (y - a) / (b - a)));
  return p * p * (3 - 2 * p);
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
  const mq = matchMedia('(min-width:768px) and (min-aspect-ratio:1/1)');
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
  const espera = gsap.delayedCall(.42, encender).pause();
  img.decode().then(() => { if (!cancelada) espera.restart(true); }).catch(() => {});
  mq.addEventListener('change', encender);
  return () => {
    cancelada = true;
    mq.removeEventListener('change', encender);
    espera.kill();
    encendido?.kill();
    document.documentElement.classList.remove('luces');
  };
}

export function startLona() {
  onPage(flota);
  onPage(() => {
    const root = document.querySelector<HTMLElement>('[data-lona]');
    if (!root || prefersReducedMotion()) return;
    const hero = document.querySelector<HTMLElement>('[data-hero]')!;
    const isla = hero.querySelector<HTMLElement>('[data-hero-isla]')!;
    const creditos = hero.querySelector<HTMLElement>('.hero__creditos')!;
    const etapa = root.querySelector<HTMLElement>('.lona__escenario')!;
    const sala = root.querySelector<HTMLElement>('.lona__sala')!;
    const fondo = root.querySelector<HTMLElement>('.lona__fondo')!;
    const techo = root.querySelector<HTMLElement>('.lona__techo')!;
    const filo = root.querySelector<HTMLElement>('.lona__filo')!;
    const panos = Array.from(root.querySelectorAll<HTMLElement>('.lona__pano'));
    const fila = root.querySelectorAll<HTMLElement>('.lona__fila');
    const rotulos = Array.from(root.querySelectorAll<HTMLElement>('.lona__dia, .lona__hora, .lona__lugar, h2'));
    const luces = (host: Element) => Array.from(host.querySelectorAll<HTMLElement>('[data-angulo]'), el => ({el, base:Number(el.dataset.angulo)}));
    const cielo = luces(hero), cabina = luces(root);
    const apagar = luzCartel(hero.querySelector<HTMLImageElement>('.cartel__foto img')!);
    const html = document.documentElement;
    let inicio=0, ancho=0, alto=0, movil=false, recorrido=0, anterior=-1;
    let bombillas: HTMLElement[] = [];
    function mide() {
      ancho = etapa.offsetWidth;
      movil = matchMedia('(max-width:767px),(orientation:portrait)').matches;
      alto = Math.max(1,panos[0].offsetHeight);
      const barra = document.querySelector<HTMLElement>('.barra-movil__caja');
      const limite = barra?.offsetHeight ? barra.getBoundingClientRect().top : etapa.offsetHeight;
      const lectura = Math.max(0,Math.min(140,Math.ceil(creditos.getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 12 - limite)));
      inicio = lectura + ARRIBA;
      lona.compraHasta = movil ? Infinity : inicio + 1;
      html.style.setProperty('--lectura', lectura+'px');
      recorrido = root!.offsetHeight - etapa.offsetHeight - inicio;
      bombillas = Array.from(fila[movil?1:0].querySelectorAll('i'));
      anterior = -1;
    }
    function aplica(scroll: number) {
      const p = Math.max(0,Math.min(1,(scroll-inicio)/recorrido));
      if (p === anterior) return;
      anterior=p;
      const cerrar = tramo(p,0,.2);
      const abrir = tramo(p,.2,.77);
      lona.open = abrir;
      // El intercambio ocurre bajo tela opaca. Nunca cruzan dos fondos.
      hero.style.opacity = String(1-tramo(p,.01,.17));
      sala.style.opacity = p >= .2 ? '1' : '0';
      filo.style.opacity = String(tramo(p,.153,.2)*(1-tramo(p,.2,.31)));
      const extremo = movil ? .105 : .239;
      const sesgo = abrir * (movil ? .069 : .155) * ancho / alto;
      panos.forEach((el,i) => {
        const lado = i ? -1 : 1;
        const x = lado * ancho * (.504 * cerrar - (.504-extremo)*abrir);
        el.style.transform = `matrix(1,0,${-lado*sesgo},1,${x},0)`;
      });
      fondo.style.transform = `scale(${1.09+.085*(1-abrir)},${1+.11*(1-abrir)})`;
      techo.style.transform = `scale(${1.09+.23*(1-abrir)},${1+.21*(1-abrir)})`;
      techo.style.opacity = String(.20+.80*tramo(p,.24,.68));
      bombillas.forEach((bulb,i) => {
        const paso = .30 + Math.floor(i/2)*.054 + i%2*.014;
        bulb.style.opacity=String(tramo(p,paso,paso+.054));
      });
      rotulos.forEach((el,i) => {
        const t = [.35,.38,.45,.51][i];
        const visible = tramo(p,t,t+.13);
        el.style.opacity=String(visible);
        el.style.transform=`translateY(${(1-visible)*(i===1?24:13)}px)`;
      });
    }
    mide();
    ScrollTrigger.addEventListener('refreshInit',mide);
    const st = ScrollTrigger.create({
      trigger:root, start:'top top', end:'bottom bottom', invalidateOnRefresh:true,
      onUpdate:self => aplica(self.progress * (self.end-self.start)),
      onRefresh:self => aplica(self.progress * (self.end-self.start)),
    });
    aplica(window.scrollY);
    const tick = () => {
      if (idle.paused || document.hidden || !st.isActive && st.progress === 1 && window.scrollY > st.end+alto) return;
      const portada = anterior < .18;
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
      ScrollTrigger.removeEventListener('refreshInit',mide);
      st.kill(); apagar();
      html.style.removeProperty('--lectura');
      hero.style.removeProperty('opacity');
      isla.style.removeProperty('transform');
      lona.open=0; lona.compraHasta=Infinity;
    };
  });
}
