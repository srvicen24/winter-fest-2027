// El encendido del line-up es CSS (site.css, «3 Line-up»): aquí solo se ponen clases.
//   .dj.is-helado      el retrato sigue bajo el hielo; solo se pone si aún no ha asomado
//   .dj.is-roto        el foco pasa y el hielo se rompe (keyframes); con .is-directo, ya roto y sin animar
//   .lineup.is-vista   atenúa la nieve hasta que salgan los siete nombres
//   .dj.is-visible     solo giran los focos de los retratos en pantalla
//   .lineup__mas       .is-apagado mientras espera y .is-encendido cuando le toca
// Sin GSAP ni ScrollTrigger: IntersectionObserver. Lo llama onPage en setup.ts.
// Ronda 41: en la mesa, la rotura se adelanta si el título «Line-up» va a taparse bajo la cabecera antes de la hora a la
// que iba a romper (ver `adelanta`). Va con el scroll del motor (onScroll) y con medidas tomadas al refrescar: no lee la
// maquetación al moverse la página.
import { enLibre, prefersReducedMotion } from '../engine/env';
import { onRefresh } from '../engine/refresh';
import { onScroll, type ScrollState } from '../engine/scroll';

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
  // Las filas que ya han cruzado la línea y esperan su lectura: cada una rompe una sola vez, por su reloj o adelantada.
  const pendientes = new Set<(adelantada?: boolean) => void>();
  const ancla = () => location.hash === '#lineup';
  const LECTURA = 850; // ms que el hielo espera entero, por fila, desde que cruza la línea de disparo

  // Ronda 41 · El título a la vista. En la mesa los cuatro van en una fila y el título queda a un tercio de pantalla por
  // encima de la línea de disparo: con la rueda seguida se metía bajo la cabecera antes de que pasaran los 850 ms de
  // lectura (a 1440 × 900 rompía con el título tapado; a 1280 × 720, además, con media tarjeta ya fuera). La regla, para
  // la fila que espera su lectura:
  //   - solo si, al ritmo que lleva la página, el título tocaría la banda antes de la hora a la que iba a romper. Si a su
  //     hora seguiría entero (rueda pausada, pantallas altas), no cambia nada;
  //   - entonces rompe cuando al título le queda ADELANTO o menos para tocar la banda. Con la rueda seguida eso es nada
  //     más cruzar la línea de disparo: nunca antes, así que las tarjetas ya están dentro (dos tercios sobre la barra);
  //   - ni al subir, ni parada, ni con el título ya tapado del todo.
  // En el teléfono (dos filas, el título lejos de la primera) no hay adelanto. Las medidas son de la página, no cambian
  // con el scroll y se toman al refrescar; al moverse la página solo hay cuentas.
  const ADELANTO = 0.9; // s
  // s de rotura que el título tiene que aguantar entero para dejarla a su hora. Con 0 solo se adelanta si el título se
  // taparía antes de empezar; subirlo adelanta también las que empiezan con él entero y lo pierden a media rotura.
  const MARGEN = 0;
  const titulo = seccion.querySelector<HTMLElement>('.helada');
  const cabecera = document.querySelector<HTMLElement>('.cabecera__izq');
  let mesa = false, tituloY = 0, tituloAlto = 0, banda = 0;
  let prevista = 0; // la hora (performance.now) a la que rompe la fila que espera
  const mide = () => {
    mesa = !!titulo && matchMedia('(min-width: 768px)').matches;
    if (!titulo || !mesa) return;
    // El dibujo de cada letra (la nieve, la letra y los carámbanos: .helada::after en site.css) va de 0,56 em por
    // encima del centro de su caja a 0,84 em por debajo.
    const r = titulo.getBoundingClientRect(), em = parseFloat(getComputedStyle(titulo).fontSize) || 0;
    tituloY = (r.top + r.bottom) / 2 + scrollY - 0.56 * em;
    tituloAlto = 1.4 * em;
    banda = cabecera?.getBoundingClientRect().bottom ?? 0;
  };
  let vel = 0, tAnterior = 0, yPrevia = scrollY; // px/s: el ritmo del último cuarto de segundo, no el pico de cada muesca
  const adelanta = ({ y }: ScrollState) => {
    const ahora = performance.now(), dt = ahora - tAnterior;
    vel = dt > 0 && dt < 150 ? vel + ((y - yPrevia) / dt * 1000 - vel) * (1 - Math.exp(-dt / 250)) : 0;
    tAnterior = ahora; yPrevia = y;
    if (!mesa || !pendientes.size || vel <= 0) return;
    const aire = tituloY - y - banda; // lo que le queda al título para tocar la banda
    if (aire <= -tituloAlto || aire > vel * ADELANTO) return; // tapado del todo, o le sobra tiempo
    if (aire >= vel * ((prevista - ahora) / 1000 + MARGEN)) return; // a su hora el título seguiría entero: como siempre
    [...pendientes].forEach(salida => salida(true));
  };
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
    pendientes.clear();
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
    const turno = Math.max(...fila.map(dj => parseFloat(getComputedStyle(dj).getPropertyValue('--col')) || 0)) * 1000;
    const antes = ultimo;
    prevista = ahora + LECTURA;
    ultimo = Math.max(ultimo, prevista + turno);
    // Una vez: por el reloj de la lectura o adelantada por el título (`adelanta`), lo que llegue antes.
    const salida = (adelantada = false) => {
      if (!pendientes.delete(salida)) return;
      clearTimeout(reloj);
      // Adelantada, los siete no esperan a la hora a la que iba a romper.
      if (adelantada) ultimo = Math.max(antes, performance.now() + turno);
      const sinEfecto = ancla();
      fila.forEach(dj => rompe(dj, sinEfecto));
      if (!seccion.querySelector('.is-helado')) removeEventListener('scroll', alSaltar);
    };
    pendientes.add(salida);
    const reloj = window.setTimeout(salida, LECTURA);
    relojes.push(reloj);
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
  mide();
  const dejaMedir = onRefresh(mide), dejaAdelantar = onScroll(adelanta);
  return () => {
    removeEventListener('scroll', alSaltar);
    dejaMedir(); dejaAdelantar();
    pendientes.clear();
    relojes.forEach(clearTimeout);
    linea.disconnect(); nombres.disconnect(); vista.disconnect(); focos.disconnect(); dejaCerca();
    seccion.classList.remove('is-vista');
    mas.classList.remove('is-apagado', 'is-encendido');
    djs.forEach((dj) => dj.classList.remove('is-helado', 'is-roto', 'is-directo', 'is-visible'));
  };
}
