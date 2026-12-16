// Comportamiento de la página fuera del escenario del deshielo: cuenta atrás, cabecera, barra
// del móvil, la foto activa del line-up, el estirado de los nombres, el crujido de grietas y
// cifras, el bucle de la portada y la respuesta al toque corto.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { countdown } from '../data/site';
import { ease, isTouch, onPage, onScroll, prefersReducedMotion } from '../engine';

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

// La barra del móvil se aparta solo mientras la píldora gigante de Entradas está entera a la
// vista: la misma regla que la píldora de la cabecera en escritorio (nunca falta un botón de
// compra entero). Antes se iba al entrar la sección y no volvía: con el pie más alto, en un
// teléfono bajo se llegaba al final de la página sin ningún botón de compra en pantalla.
function barraMovil() {
  const giga = document.querySelector<HTMLElement>('[data-entradas] [data-compra-en-pagina]');
  if (!giga || !document.querySelector('[data-barra-movil]')) return;
  const banda = document.querySelector<HTMLElement>('.cabecera__izq');
  const set = (on: boolean) => document.documentElement.classList.toggle('en-entradas', on);
  const st = ScrollTrigger.create({
    trigger: giga,
    start: 'bottom bottom',
    end: () => `top top+=${banda?.offsetHeight ?? 0}`,
    onToggle: (self) => set(self.isActive),
  });
  // Tras un refresh se vuelve a mirar con todo ya medido (como la píldora de la cabecera): a
  // mitad de refresh el estado es el de la página en scroll 0 y sin las medidas del deshielo.
  const sync = () => set(Boolean(st.isActive)); // antes de la primera medida isActive no es un booleano
  const trasRefresh = () => gsap.delayedCall(0.05, sync);
  ScrollTrigger.addEventListener('refresh', trasRefresh);
  sync();
  return () => {
    ScrollTrigger.removeEventListener('refresh', trasRefresh);
    gsap.killTweensOf(sync);
    st.kill();
    document.documentElement.classList.remove('en-entradas');
  };
}

// La cabecera tiene dos estados (estilos en site.css): transparente arriba del todo y, en cuanto
// la página se mueve, una barra con su banda de ground que ya no se va, ni al bajar ni al subir.
// Va con el scroll del motor (Lenis, o el nativo con movimiento reducido), sin listener propio.
const CABECERA_ARRIBA = 16; // px: la franja que la portada deja libre bajo la cabecera
function cabecera() {
  if (!document.querySelector('[data-cabecera]')) return;
  const root = document.documentElement.classList;
  let fondo = window.scrollY > CABECERA_ARRIBA;
  root.toggle('cabecera-fondo', fondo); // al cargar a media página (recarga, ancla): ya es la barra
  const off = onScroll(({ y }) => {
    const lejos = y > CABECERA_ARRIBA;
    if (lejos !== fondo) { fondo = lejos; root.toggle('cabecera-fondo', fondo); }
  });
  // La píldora fija de compra (escritorio) se aparta solo mientras hay un botón de compra de la
  // página entero a la vista: el de la portada o la píldora gigante de Entradas. Fuera, queda
  // inerte. La regla es que nunca falte un botón de compra entero: entra en cuanto el borde de
  // arriba del de la página toca el borde de abajo de la banda de la cabecera, antes de que la
  // banda empiece a taparlo (si esperaba a que quedara tapado del todo, con el scroll parado a
  // media altura se veía un botón partido bajo la cabecera y ninguno entero), y no se va hasta
  // que el de la página ha entrado entero por abajo. Mientras uno de la página está a medias se
  // ven los dos, uno entero y otro partido. La misma línea vale en los dos sentidos.
  const fija = document.querySelector<HTMLElement>('.cabecera--inicio .cabecera__der');
  const banda = document.querySelector<HTMLElement>('.cabecera__izq');
  const enPagina = gsap.utils.toArray<HTMLElement>('[data-compra-en-pagina]');
  if (!fija || !enPagina.length) return () => { off(); root.remove('cabecera-fondo'); };
  let sts: ScrollTrigger[] = [];
  const sync = () => {
    const libre = !sts.some((st) => st.isActive);
    root.toggle('compra-fija', libre);
    fija.inert = !libre;
  };
  fija.inert = true;
  sts = enPagina.map((el) => ScrollTrigger.create({
    trigger: el,
    // Cuenta mientras está entero: desde que su borde de abajo entra en la pantalla hasta que el
    // de arriba toca la banda.
    start: 'bottom bottom',
    end: () => `top top+=${banda?.offsetHeight ?? 0}`,
    onToggle: sync,
  }));
  // Tras un refresh (cambio de tamaño, fuentes cargadas) se vuelve a mirar cuando todos los
  // triggers ya se han medido: a mitad de refresh su estado es el de la página en scroll 0.
  const trasRefresh = () => gsap.delayedCall(0.05, sync);
  ScrollTrigger.addEventListener('refresh', trasRefresh);
  sync();
  return () => {
    off();
    ScrollTrigger.removeEventListener('refresh', trasRefresh);
    gsap.killTweensOf(sync);
    sts.forEach((st) => st.kill());
    fija.inert = false;
    root.remove('cabecera-fondo', 'compra-fija');
  };
}

// Las grietas entre secciones y las cifras rotas crujen una vez, al entrar en pantalla: aquí solo
// se pone la clase; el golpe seco y la suelta lenta son transiciones de site.css. Con movimiento
// reducido no hay nada que poner: ya están rotas.
function crujidos() {
  if (prefersReducedMotion()) return;
  const els = gsap.utils.toArray<HTMLElement>('[data-cruje]');
  if (!els.length) return;
  const sts = els.map((el) => ScrollTrigger.create({
    trigger: el,
    start: 'top 82%',
    once: true,
    onEnter: () => el.classList.add('is-rota'),
  }));
  return () => { sts.forEach((st) => st.kill()); els.forEach((el) => el.classList.remove('is-rota')); };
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
  const botones: (HTMLButtonElement | null)[] = rows.map(() => null);
  const activate = (i: number) => {
    rows.forEach((row, n) => row.classList.toggle('is-activo', n === i));
    botones.forEach((boton, n) => boton?.setAttribute('aria-pressed', String(n === i)));
    caras.forEach((cara, n) => {
      const on = n === i;
      if (on && !cara.classList.contains('is-activa')) cara.style.zIndex = String(++z);
      cara.classList.toggle('is-activa', on);
    });
  };
  // El nombre activo sale de la posición, no de eventos de entrada y salida: es el último cuya
  // fila ha cruzado la línea del 55 % de la pantalla. Así también acierta cuando la página salta
  // (un ancla, la tecla Fin, el scroll sin suavizado del movimiento reducido), que es cuando un
  // trigger se cruza entero sin llegar a estar activo y la foto se quedaba en la primera.
  const lineas = rows.map((row) => ScrollTrigger.create({ trigger: row, start: 'top 55%' }));
  let porPosicion = -1;
  let conFoco = false; // mientras el foco está en una fila, manda el foco: el scroll no cambia la foto
  const sync = (self: ScrollTrigger) => {
    if (conFoco) return;
    const y = self.scroll();
    let i = 0;
    lineas.forEach((linea, n) => { if (y >= linea.start) i = n; });
    if (i !== porPosicion) { porPosicion = i; activate(i); } // entre cambio y cambio manda el puntero
  };
  const lista = ScrollTrigger.create({
    trigger: rows[0].parentElement,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: sync,
    onRefresh: sync,
    onToggle: sync,
  });
  // Los retratos del marco que no están puestos tienen área cero (su cortinilla es un clip-path
  // cerrado) y la carga diferida del navegador no los ve: no se pedían hasta ponerse, y la primera
  // vez la cortinilla barría una esquirla vacía. Se piden todos cuando la lista está a una
  // pantalla de entrar, solo donde hay marco.
  const antes = ScrollTrigger.create({
    trigger: rows[0].parentElement,
    start: 'top 200%',
    once: true,
    onEnter: () => {
      if (!matchMedia('(min-width: 900px)').matches) return;
      caras.forEach((cara) => cara.querySelectorAll('img').forEach((img) => { img.loading = 'eager'; }));
    },
  });
  const triggers = [...lineas, lista, antes];
  const off: (() => void)[] = [];
  if (!isTouch()) rows.forEach((row, i) => {
    const enter = () => activate(i);
    row.addEventListener('pointerenter', enter);
    off.push(() => row.removeEventListener('pointerenter', enter));
  });
  // Donde hay marco (desde 900 px), cada nombre es un botón de verdad, dentro de su h3: pone su
  // retrato y aria-pressed dice cuál está puesto. Se monta aquí y no en el HTML porque sin JS o en
  // el móvil no hay marco (la foto va junto al nombre) y sería un control que no hace nada. Con el
  // teclado, el foco ya pone el retrato, igual que señalar la fila con el puntero; pulsarlo
  // (Intro, espacio o clic) lo deja puesto.
  const conMarco = matchMedia('(min-width: 900px)');
  const monta = () => rows.forEach((row, i) => {
    const nombre = row.querySelector<HTMLElement>('.dj__nombre');
    const boton = botones[i];
    if (!nombre) return;
    if (conMarco.matches && !boton) {
      const nuevo = document.createElement('button');
      nuevo.type = 'button';
      nuevo.className = 'dj__boton';
      nuevo.setAttribute('aria-pressed', String(row.classList.contains('is-activo')));
      nuevo.append(...nombre.childNodes);
      nombre.append(nuevo);
      botones[i] = nuevo;
      nuevo.addEventListener('click', () => activate(i));
      // Solo el foco del teclado: un clic del ratón también enfoca, pero ahí ya manda el puntero.
      // La fila lleva is-foco mientras tanto: es lo que la enciende (site.css), igual que el puntero.
      nuevo.addEventListener('focus', () => { if (!nuevo.matches(':focus-visible')) return; conFoco = true; row.classList.add('is-foco'); activate(i); });
      // Al salir de la lista vuelve a mandar la posición; de un nombre a otro no hay nada que deshacer.
      nuevo.addEventListener('blur', (e) => {
        row.classList.remove('is-foco');
        if (botones.includes(e.relatedTarget as HTMLButtonElement)) return;
        conFoco = false;
        porPosicion = -1;
        sync(lista);
      });
    } else if (!conMarco.matches && boton) {
      nombre.append(...boton.childNodes);
      boton.remove();
      botones[i] = null;
    }
  });
  const desmonta = () => rows.forEach((row, i) => {
    const boton = botones[i];
    row.classList.remove('is-foco');
    if (!boton) return;
    row.querySelector('.dj__nombre')?.append(...boton.childNodes);
    boton.remove();
    botones[i] = null;
  });
  monta();
  conMarco.addEventListener('change', monta);
  off.push(() => { conMarco.removeEventListener('change', monta); desmonta(); });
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

// El toque corto. Con el dedo, el pulsado (:active) espera 90 ms antes de verse (site.css, --toque)
// para que empezar un scroll sobre un botón no lo encienda; un toque rápido se levanta antes y no
// se veía nada. Al levantar el dedo se pone .is-pulsada 150 ms: el mismo relleno y el mismo
// crujido, sin espera. pointerup solo llega si el gesto fue un toque: si acabó en scroll, el
// navegador manda pointercancel. No retrasa nada: el clic y la navegación siguen su curso.
function toqueCorto() {
  const QUE = '.pill, .enlace, .marca';
  let x = 0, y = 0;
  const pendientes = new Map<Element, gsap.core.Tween>();
  const baja = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
  const sube = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') return;
    if (Math.hypot(e.clientX - x, e.clientY - y) > 10) return;
    const el = (e.target as Element | null)?.closest?.(QUE);
    if (!el) return;
    pendientes.get(el)?.kill();
    el.classList.add('is-pulsada');
    pendientes.set(el, gsap.delayedCall(0.15, () => { el.classList.remove('is-pulsada'); pendientes.delete(el); }));
  };
  document.addEventListener('pointerdown', baja, { passive: true });
  document.addEventListener('pointerup', sube, { passive: true });
  return () => {
    document.removeEventListener('pointerdown', baja);
    document.removeEventListener('pointerup', sube);
    pendientes.forEach((tween, el) => { tween.kill(); el.classList.remove('is-pulsada'); });
    pendientes.clear();
  };
}

export function startUI() {
  onPage(({ intro }) => {
    const cleanups = [cuentaAtras(), cabecera(), barraMovil(), lineup(), crujidos(), bucle(), toqueCorto()];
    // Entrada de la portada: la isla sube flotando 24 px mientras el rótulo entra por líneas.
    const isla = document.querySelector('[data-hero-isla]');
    if (isla && !prefersReducedMotion()) intro.add(gsap.from(isla, { y: 24, duration: 1.6, ease: ease.out }), 0);
    return () => cleanups.forEach((fn) => fn?.());
  });
}
