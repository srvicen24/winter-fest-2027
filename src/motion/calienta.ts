// Ronda 17: el fotograma congelado al ir del 404 a la portada.
//
// La traza (Chrome, Skia Graphite sobre Dawn/D3D11) lo explica: no es la maquetación ni las
// imágenes, es la primera vez que la GPU dibuja ciertos degradados. Cada tipo de degradado, según
// su número de paradas (hasta 4, hasta 8) y la forma en que se dibuja (rectángulo recto o girado),
// es un programa de la GPU que se compila una sola vez por sesión del navegador, entre 90 y 230 ms
// cada uno. La portada usa seis que el 404 no usa (los haces cónicos girados con su máscara, el
// resplandor radial de la isla, la placa radial de la edición, la sombra de los paños...), y se
// compilaban en el primer pintado de la portada, con las placas del telón cerradas: ~550 ms sin
// un fotograma (la nieve se paraba).
//
// En el 404, con la página ya en reposo, se pintan una vez unas muestras diminutas y casi
// transparentes con esos mismos tipos de degradado. Los programas quedan compilados antes del clic
// y la portada se pinta sin esperar. Todas a la vez: las compilaciones corren en paralelo y el
// 404 paga un solo tirón de unos 330 ms, con su entrada ya acabada (lo único que se para ese
// momento es la nieve). Las muestras se quitan enseguida. Si se pulsa antes, no se pierde nada:
// el coste vuelve a caer en el cambio, como antes.
import { gsap } from 'gsap';
import { enLibre, onPage } from '../engine';

// Un trozo de cada tipo de degradado de la portada. Lo que cuenta es el tipo (lineal, radial,
// cónico), el número de paradas (hasta 4 o hasta 8) y si se dibuja girado; los colores dan igual.
// Ronda 24: sin los cónicos ni los radiales de cinco paradas: los haces y las bombillas de la portada y de
// la lona son imágenes (lona.css) y ya no hay ningún degradado de esos tipos que compilar.
const MUESTRAS = [
  'calienta__lineal4 calienta__girado',
  'calienta__lineal8',
  'calienta__lineal8 calienta__girado',
  'calienta__radial4',
  'calienta__radial4 calienta__girado',
  'calienta__solido calienta__girado',
  'calienta__sombra',
  'calienta__luma',
];

// Ronda 19: se probó repartirlo en tres tandas (cónicos, lineales, el resto) separadas 0,5 s, y se
// deja en una. Medido con la GPU (RTX, Graphite, en frío): cada tanda cuesta ~230 ms (los cónicos
// solos ya son el suelo), así que el tirón más largo bajaba de ~330 a ~240 ms, pero el bloqueo total
// subía de ~330 a ~635 ms y quedaba listo 1 s más tarde: un clic a los 1,7 s del 404 pagaba
// 216-236 ms en el cambio, y a los 2,1 s, 137-140. Juntas (todas compilan en paralelo) acaban antes
// y el cambio no paga nada. Con 0,12 s entre tandas se juntaban en ~650 ms seguidos.
const TANDAS = [MUESTRAS];

// Ronda 23: muestras en la portada, cuando la lona no se puede precalentar porque ya está a la vista
// (recargar con la página algo bajada, a 390 × 844 desde ~100 px). Ronda 24: los haces, las bombillas, el
// filo y la sombra de los paños son imágenes (lona.css), así que la lona ya no tiene degradados cónicos ni
// radiales de cinco paradas, y estas muestras ya no los llevan (pintarlas costaba ~290 ms). Quedan los
// programas baratos que la primera bajada aún compilaba, medidos en la traza del teléfono
// (.shots/pasada24-vuelta/mira/traza-despues1-800.json), 15-54 ms cada uno: la placa de noche de los
// rótulos y su sombra de texto (máscaras desenfocadas), la máscara de luminancia del cielo y la del techo,
// una foto en blanco y negro (los retratos del line-up), una foto girada (la sala y los paños escalados)
// y una imagen con transparencia, girada y a media luz (las bombillas y los haces). Juntas compilan en
// paralelo. Devuelve con qué quitarlas antes de tiempo.
const FOTO = 'data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAAAQAgCdASoQABAAAsBMJbACdH8AGBwAWlbYAP724pGseY2xGEUnWctf9yZPWdx6HWBAG+L/pivz/tml5a6AAA==';
// Ronda 39: y una capa propia a media luz y girada, como las piezas de hielo del line-up al asomar (will-change y
// opacidad .89): el programa con que el compositor dibuja una capa translúcida costaba 40-47 ms en mitad de la bajada.
const MUESTRAS_PORTADA = ['calienta__placa', 'calienta__luma', 'calienta__mascara', 'calienta__alfa calienta__girado', 'calienta__alfa', 'calienta__capa'];
export function calientaMuestras(): () => void {
  const caja = document.createElement('div');
  caja.className = 'calienta calienta--portada';
  caja.setAttribute('aria-hidden', 'true');
  caja.innerHTML = MUESTRAS_PORTADA.map((c) => `<i class="${c}"></i>`).join('') + '<b class="calienta__texto">19</b>' +
    `<img alt="" class="calienta__gris" src="${FOTO}"><img alt="" class="calienta__girado" src="${FOTO}">`;
  document.body.append(caja);
  const quita = gsap.delayedCall(1.2, () => caja.remove());
  return () => { quita.kill(); caja.remove(); };
}
const ENTRE = 0.5; // s entre tanda y tanda (con una sola tanda no se usa)

export function startCalienta() {
  onPage(() => {
    if (!document.querySelector('main .derretida')) return;
    let caja: HTMLElement | null = null;
    let quita: gsap.core.Tween | null = null;
    const tandas: gsap.core.Tween[] = [];
    const pinta = () => {
      caja = document.createElement('div');
      caja.className = 'calienta';
      caja.setAttribute('aria-hidden', 'true');
      document.body.append(caja);
      const pon = (html: string) => caja?.insertAdjacentHTML('beforeend', html);
      TANDAS.forEach((tanda, n) => tandas.push(gsap.delayedCall(n * ENTRE, () => pon(tanda.map((c) => `<i class="${c}"></i>`).join('')))));
      tandas.push(gsap.delayedCall((TANDAS.length - 1) * ENTRE, () => {
        // El trazo de la marca: un trazado SVG relleno con un degradado lineal.
        pon('<svg viewBox="0 0 10 10"><defs><linearGradient id="calienta-l"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient></defs>' +
          '<path fill="url(#calienta-l)" fill-rule="evenodd" d="M0 0C4 2 6 2 10 0L10 10C6 8 4 8 0 10Z"/></svg>');
        // Una foto opaca diminuta (16 px), que se descodifica como las fotos de la portada.
        pon('<img alt="" src="data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAAAQAgCdASoQABAAAsBMJbACdH8AGBwAWlbYAP724pGseY2xGEUnWctf9yZPWdx6HWBAG+L/pivz/tml5a6AAA==">');
        // Una foto del 404, ya decodificada, recta y girada.
        const foto = document.querySelector<HTMLImageElement>('main img');
        if (foto?.currentSrc) for (const g of ['', ' class="calienta__girado"']) pon(`<img alt=""${g} src="${foto.currentSrc}">`);
      }));
      quita = gsap.delayedCall((TANDAS.length - 1) * ENTRE + 1.2, () => { caja?.remove(); caja = null; });
    };
    // Tras la entrada del 404 (que dura ~1 s), con la página quieta.
    let espera: gsap.core.Tween | null = null;
    // Ronda 20: y en el primer momento libre después (tope de 1 s), no encima de un clic.
    let suelta: (() => void) | null = null;
    const arranca = () => { espera = gsap.delayedCall(1.4, () => { suelta = enLibre(pinta); }); };
    if (document.readyState === 'complete') arranca();
    else window.addEventListener('load', arranca, { once: true });
    return () => {
      window.removeEventListener('load', arranca);
      espera?.kill();
      suelta?.();
      tandas.forEach((t) => t.kill());
      quita?.kill();
      caja?.remove();
    };
  });
}
