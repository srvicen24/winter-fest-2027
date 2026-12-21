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
// El progreso p en que tramo(p, a, b) vale v (la curva es monótona: bisección).
function cuando(v: number, a: number, b: number) {
  let lo = a, hi = b;
  for (let n = 0; n < 24; n++) { const m = (lo + hi) / 2; if (tramo(m, a, b) < v) lo = m; else hi = m; }
  return hi;
}
// Tramos del progreso. La tela cierra del todo en CIERRA: la portada sigue entera hasta ese
// fotograma y la sala aparece en él, bajo tela opaca. Abre de ABRE a ABIERTA.
// Ronda 15: el tramo es más corto (185 svh en la mesa, 175 en el teléfono) y la tela abre antes,
// para que no haya más de unos 0,4 pantallas de scroll con solo tela. En el teléfono «19:30» ocupa
// casi todo el ancho y solo cabe con la tela abierta del todo: allí abre en menos recorrido.
const CIERRA = .16, ABRE = .18, ABIERTA = .58, ABIERTA_MOVIL = .5;
const BASE = [.26, .29, .34, .39]; // lo antes que entra cada rótulo: día, hora, lugar, frase
const ENTRA = .12; // lo que tarda cada rótulo en aparecer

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
    const grieta = root.querySelector<HTMLElement>('.lona__hora .rota');
    const luces = (host: Element) => Array.from(host.querySelectorAll<HTMLElement>('[data-angulo]'), el => ({el, base:Number(el.dataset.angulo)}));
    const cielo = luces(hero), cabina = luces(root);
    const apagar = luzCartel(hero.querySelector<HTMLImageElement>('.cartel__foto img')!);
    const html = document.documentElement;
    let inicio=0, ancho=0, alto=0, movil=false, recorrido=0, anterior=-1;
    let bombillas: HTMLElement[] = [];
    let entradas = BASE.slice(); // p en que empieza a aparecer cada rótulo
    let abierta = ABIERTA;
    const extremoDe = () => movil ? .105 : .239;
    const sesgoDe = () => movil ? .069 : .155;
    // Cada rótulo entra cuando cabe en la abertura a su altura, con 16 px de tela a cada lado.
    // La abertura, medida desde el centro, es ancho · abrir · ((.504 − extremo) + sesgo · h) − .004 · ancho,
    // con h la altura relativa en el paño (el sesgo abre más la tela abajo, como un telón recogido).
    function caben() {
      const arriba = panos[0].getBoundingClientRect().top;
      let antes = 0;
      entradas = rotulos.map((el, i) => {
        const display = el.style.display;
        el.style.display = i === 0 ? 'inline-flex' : 'inline-block';
        const r = el.getBoundingClientRect();
        el.style.display = display;
        const h = Math.max(0, Math.min(1, (r.top + r.height / 2 - arriba) / alto));
        const pide = (r.width / 2 + 16 + .004 * ancho) / (ancho * ((.504 - extremoDe()) + sesgoDe() * h));
        const t = Math.max(BASE[i], pide >= 1 ? abierta : cuando(pide, ABRE, abierta), antes + .03);
        antes = Math.min(t, 1 - ENTRA);
        return antes;
      });
    }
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
      abierta = movil ? ABIERTA_MOVIL : ABIERTA;
      caben();
      anterior = -1;
    }
    function aplica(scroll: number) {
      const p = Math.max(0,Math.min(1,(scroll-inicio)/recorrido));
      if (p === anterior) return;
      anterior=p;
      const cerrar = tramo(p,0,CIERRA);
      const abrir = tramo(p,ABRE,abierta);
      lona.open = abrir;
      // La portada sigue entera mientras la tela la va tapando: no se apaga a medias detrás de
      // la rendija. El intercambio ocurre en el fotograma en que la tela cierra, bajo tela opaca.
      const cerrada = p >= CIERRA;
      hero.style.opacity = cerrada ? '0' : '1';
      sala.style.opacity = cerrada ? '1' : '0';
      filo.style.opacity = String(tramo(p,CIERRA-.025,ABRE)*(1-tramo(p,ABRE,ABRE+.1)));
      const extremo = extremoDe();
      const sesgo = abrir * sesgoDe() * ancho / alto;
      panos.forEach((el,i) => {
        const lado = i ? -1 : 1;
        const x = lado * ancho * (.504 * cerrar - (.504-extremo)*abrir);
        el.style.transform = `matrix(1,0,${-lado*sesgo},1,${x},0)`;
      });
      fondo.style.transform = `scale(${1.09+.085*(1-abrir)},${1+.11*(1-abrir)})`;
      techo.style.transform = `scale(${1.09+.23*(1-abrir)},${1+.21*(1-abrir)})`;
      techo.style.opacity = String(.20+.80*tramo(p,ABRE+.04,abierta));
      // Las bombillas se encienden por pares, del centro a los lados, mientras la tela abre.
      const pares = Math.ceil(bombillas.length/2), paso = (abierta-(ABRE+.08))/pares;
      bombillas.forEach((bulb,i) => {
        const t = ABRE+.08 + Math.floor(i/2)*paso + i%2*paso*.26;
        bulb.style.opacity=String(tramo(p,t,t+paso));
      });
      rotulos.forEach((el,i) => {
        const t = entradas[i];
        const visible = tramo(p,t,t+ENTRA);
        el.style.opacity=String(visible);
        el.style.transform=`translateY(${(1-visible)*(i===1?24:13)}px)`;
      });
      // La hora se parte (como la de El día) cuando ya se lee entera, y se queda partida.
      if (rotulos[1].style.opacity === '1') grieta?.classList.add('is-rota');
    }
    mide();
    ScrollTrigger.addEventListener('refreshInit',mide);
    const st = ScrollTrigger.create({
      trigger:root, start:'top top', end:'bottom bottom', invalidateOnRefresh:true,
      onUpdate:self => aplica(self.progress * (self.end-self.start)),
      onRefresh:self => aplica(self.progress * (self.end-self.start)),
    });
    aplica(window.scrollY);
    // Ronda 16: la salida. Pasado el tramo, el escenario sube con la página y los créditos de la
    // sala («11 DJs / Para romper el hielo») se quedaban sueltos en la franja de suelo que aún se
    // ve. Se apagan con el scroll en el primer 30 % de la subida (solo opacidad, en el mismo
    // gesto: atrás vuelven a encenderse), antes de que el line-up entre por abajo.
    const cartel = root.querySelector<HTMLElement>('.lona__cartel')!;
    const sale = ScrollTrigger.create({
      trigger:root, start:'bottom bottom', end:'bottom top', invalidateOnRefresh:true,
      onUpdate:self => { cartel.style.opacity = String(1 - tramo(self.progress, 0, .3)); },
      onRefresh:self => { cartel.style.opacity = String(1 - tramo(self.progress, 0, .3)); },
    });
    const tick = () => {
      if (idle.paused || document.hidden || !st.isActive && st.progress === 1 && window.scrollY > st.end+alto) return;
      const portada = anterior < CIERRA;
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
      st.kill(); sale.kill(); apagar();
      cartel.style.removeProperty('opacity');
      html.style.removeProperty('--lectura');
      hero.style.removeProperty('opacity');
      isla.style.removeProperty('transform');
      lona.open=0; lona.compraHasta=Infinity;
      grieta?.classList.remove('is-rota');
    };
  });
}
