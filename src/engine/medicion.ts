// Vercel Web Analytics (visitas) y Speed Insights (velocidad real). Sin cookies.
// Se llama una vez por carga: el script de Vercel sigue solo los cambios de página del router.
// En local no se carga: ni cuenta visitas de prueba ni deja un 404 en la consola.
import { inject } from '@vercel/analytics';
import { injectSpeedInsights } from '@vercel/speed-insights';

export function medicion() {
  if (!import.meta.env.PROD || /^(localhost|127\.|\[|192\.168\.|10\.)/.test(location.hostname)) return;
  inject({ framework: 'astro' });
  injectSpeedInsights({ framework: 'astro' });
}