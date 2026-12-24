// Vercel Web Analytics (visitas y clics de compra) y Speed Insights (velocidad real). Sin cookies ni almacenamiento.
//
// Los clics de «Comprar entradas» se mandan como una página virtual: /clic/<origen>/<botón>. Las visitas siguen en «/».
// El origen sale de los UTM con los que se entra, se guarda solo en memoria y es siempre uno de los cuatro de abajo:
// nunca se copia un valor de la URL.
import { inject, pageview } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';

const ANUNCIOS = ['cartel-djs', 'murcia-djs'];

function origenDe(busqueda: string) {
  const q = new URLSearchParams(busqueda), utm = (k: string) => q.get(`utm_${k}`)?.trim().toLowerCase() ?? '';
  if (utm('source') !== 'meta' || utm('medium') !== 'paid' || utm('campaign') !== 'winterfest-2027') return 'otros';
  return ANUNCIOS.find(a => a === utm('content')) ?? 'meta';
}

// Se llama una vez por carga: el módulo y el origen aguantan los cambios de página del router.
export function medicion() {
  const origen = origenDe(location.search);
  const enlaces = () => {
    if (origen === 'otros') return;
    document.querySelectorAll<HTMLAnchorElement>('a[data-compra-anuncios]').forEach(a => { a.href = a.dataset.compraAnuncios!; });
  };
  enlaces();
  document.addEventListener('astro:after-swap', enlaces);

  // En local no se mide: ni cuenta visitas de prueba ni deja un 404 en la consola.
  if (!import.meta.env.PROD || /^(localhost|127\.|\[|192\.168\.|10\.)/.test(location.hostname)) return;

  // El script de Vercel se queda con la última ruta que se le da. Con su seguimiento automático, un cambio de página
  // después de un clic contaría como otro clic: por eso las visitas también se mandan a mano, siempre con su ruta.
  inject({ framework: 'astro', disableAutoTrack: true });
  injectSpeedInsights({ framework: 'astro' });
  let vista = '';
  const visita = () => {
    if (location.pathname === vista) return;
    vista = location.pathname;
    pageview({ route: vista === '/' ? '/' : '/404', path: vista });
  };
  visita();
  document.addEventListener('astro:page-load', visita);

  // No frena la compra: ni preventDefault ni esperas. El envío de Vercel sobrevive a la salida (fetch con keepalive).
  const clic = (e: MouseEvent) => {
    if (e.type === 'auxclick' ? e.button !== 1 : e.detail > 1) return; // el botón central abre pestaña; el doble clic es uno
    const boton = (e.target as Element | null)?.closest?.<HTMLElement>('[data-compra]')?.dataset.compra;
    if (boton) pageview({ route: `/clic/${origen}/[boton]`, path: `/clic/${origen}/${boton}` });
  };
  document.addEventListener('click', clic, true);
  document.addEventListener('auxclick', clic, true);
}
