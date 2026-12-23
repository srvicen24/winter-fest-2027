// El encendido del line-up es CSS (site.css, «3 Line-up»): aquí solo se ponen clases.
//   .dj.is-helado      el retrato sigue bajo el hielo; solo se pone si aún no ha asomado
//   .dj.is-roto        el foco pasa y el hielo se rompe (keyframes); con .is-directo, ya roto y sin animar
//   .lineup.is-vista   atenúa la nieve hasta que salgan los siete nombres
//   .dj.is-visible     solo giran los focos de los retratos en pantalla
//   .lineup__mas       .is-apagado mientras espera y .is-encendido cuando le toca
// Sin GSAP ni ScrollTrigger: IntersectionObserver. Lo llama onPage en setup.ts.
import { enLibre, prefersReducedMotion } from '../engine/env';

export function lineup() {
  const seccion = document.querySelector<HTMLElement>('.lineup');
  const mas = seccion?.querySelector<HTMLElement>('.lineup__mas');
  const djs = Array.from(seccion?.querySelectorAll<HTMLElement>('.dj') ?? []);
  if (!seccion || !mas || !djs.length || !('IntersectionObserver' in window)) return;

  // Las texturas del hielo se piden al aproximarse a la sección o, ronda 39, con la página ya cargada (load: la portada
  // y la carpa tienen lo suyo) y el hilo libre, lo que pase antes. Pedirlas solo al acercarse dejaba para mitad de la
  // bajada el recálculo de estilos de toda la sección (.is-cerca cambia cinco variables que heredan todos) y el
  // primer pintado con las imágenes recién llegadas; con mala conexión, además, el hielo llegaba después que la foto.
  let sueltaLibre: (() => void) | undefined;
  const pide = () => {
    seccion.classList.add('is-cerca');
    cerca.disconnect();
    removeEventListener('load', cargada);
    sueltaLibre?.();
  };
  const cargada = () => { sueltaLibre = enLibre(pide, 2000); };
  const cerca = new IntersectionObserver(([e]) => { if (e.isIntersecting) pide(); }, { rootMargin: '300px 0px' });
  cerca.observe(seccion);
  if (document.readyState === 'complete') cargada();
  else addEventListener('load', cargada, { once: true });
  const dejaCerca = () => { cerca.disconnect(); removeEventListener('load', cargada); sueltaLibre?.(); };
  if (prefersReducedMotion()) return dejaCerca;

  let ultimo = 0; // cuándo empieza el último retrato lanzado (ms de performance.now)
  const relojes: number[] = [];
  const ancla = () => location.hash === '#lineup';
  const rompe = (dj: HTMLElement, directo: boolean) => {
    dj.classList.remove('is-helado');
    dj.classList.add('is-roto');
    dj.classList.toggle('is-directo', directo);
  };
  const enciende = (directo: boolean) => {
    nombres.disconnect();
    const lanzar = () => {
      mas.classList.remove('is-apagado');
      if (!directo) mas.classList.add('is-encendido');
    };
    const espera = ultimo + 720 - performance.now();
    if (!directo && ultimo && espera > 0) relojes.push(window.setTimeout(lanzar, espera));
    else lanzar();
  };
  // Con el margen de arriba enorme, «cruzar» es que el borde de arriba pase la línea: un salto que deja
  // la fila por encima de la pantalla también avisa. La línea: dos tercios de la tarjeta a la vista sobre la
  // barra de compra (76 px), como antes.
  const cruza = (e: IntersectionObserverEntry, parte: number) =>
    e.intersectionRatio >= parte || (e.isIntersecting && innerHeight - 80 < e.boundingClientRect.height * parte);
  const pasado = (e: IntersectionObserverEntry, parte: number, margen: number) =>
    innerHeight - margen - e.boundingClientRect.height * parte - e.boundingClientRect.top;

  // Un salto puede aterrizar antes del umbral o durante los 850 ms de lectura.
  // Solo se consulta la posición de la primera tarjeta en desplazamientos grandes.
  let yAnterior = scrollY;
  const alSaltar = () => {
    const avance = scrollY - yAnterior;
    yAnterior = scrollY;
    if (avance <= innerHeight * .2 || djs[0].getBoundingClientRect().top >= innerHeight) return;
    removeEventListener('scroll', alSaltar);
    linea.disconnect();
    relojes.forEach(clearTimeout);
    djs.forEach(dj => rompe(dj, true));
    enciende(true);
  };

  let primera = true;
  const linea = new IntersectionObserver((entradas) => {
    const ahora = performance.now(), fila: HTMLElement[] = [];
    for (const e of entradas) {
      const dj = e.target as HTMLElement;
      if (primera) {
        // Al cargar: lo que ya está en pantalla o por encima no se tapa; el hielo solo se pone a lo que queda debajo.
        if (e.boundingClientRect.top < innerHeight || ancla()) { linea.unobserve(e.target); rompe(dj, true); }
        else dj.classList.add('is-helado');
        continue;
      }
      if (!cruza(e, 0.66)) continue;
      linea.unobserve(e.target);
      fila.push(dj);
    }
    primera = false;
    if (!fila.length) return;
    if (ancla()) {
      removeEventListener('scroll', alSaltar);
      return fila.forEach(dj => rompe(dj, true));
    }
    // Con dos tercios de la tarjeta a la vista ya cabe la marca completa sobre la barra.
    // Tiempo de lectura por fila, independiente de cuánto se siga desplazando.
    const lectura = 850;
    const turnos = fila.map(dj => parseFloat(getComputedStyle(dj).getPropertyValue('--col')) || 0);
    ultimo = Math.max(ultimo, ahora + lectura + Math.max(...turnos) * 1000);
    const salida = window.setTimeout(() => {
      const sinEfecto = ancla();
      fila.forEach(dj => rompe(dj, sinEfecto));
      if (!seccion.querySelector('.is-helado')) removeEventListener('scroll', alSaltar);
    }, lectura);
    relojes.push(salida);
  }, { rootMargin: '100000px 0px -76px 0px', threshold: [0.2, 0.66] });

  let primeros = true;
  const nombres = new IntersectionObserver(([e]) => {
    if (primeros) {
      primeros = false;
      if (e.boundingClientRect.top < innerHeight || ancla()) nombres.disconnect();
      else mas.classList.add('is-apagado');
      return;
    }
    if (cruza(e, 0.55)) enciende(ancla() || pasado(e, 0.55, 80) > innerHeight * 0.19);
  }, { rootMargin: '100000px 0px -80px 0px', threshold: [0.2, 0.55] });

  // En móvil los siete nombres todavía ocupan media pantalla al salir la segunda fila.
  const focos = new IntersectionObserver(entradas => {
    for (const e of entradas) e.target.classList.toggle('is-visible', e.isIntersecting);
  }, { rootMargin: '0px 0px 120px' });
  const vista = new IntersectionObserver(([e]) => seccion.classList.toggle('is-vista', e.isIntersecting), { rootMargin: '120px 0px' });

  for (const dj of djs) {
    focos.observe(dj);
    linea.observe(dj);
  }
  if (!ancla()) addEventListener('scroll', alSaltar, { passive: true });
  nombres.observe(mas);
  vista.observe(seccion);
  return () => {
    removeEventListener('scroll', alSaltar);
    relojes.forEach(clearTimeout);
    linea.disconnect(); nombres.disconnect(); vista.disconnect(); focos.disconnect(); dejaCerca();
    seccion.classList.remove('is-vista');
    mas.classList.remove('is-apagado', 'is-encendido');
    djs.forEach((dj) => dj.classList.remove('is-helado', 'is-roto', 'is-directo', 'is-visible'));
  };
}
