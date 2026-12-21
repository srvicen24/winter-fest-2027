// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// URL pública: de aquí salen canonical, Open Graph, sitemap y JSON-LD.
const SITE_URL = 'https://winterfest.fiestadelatapanavares.es';

export default defineConfig({
  site: SITE_URL,
  // Ronda 23: con la fecha de cada build como lastmod.
  integrations: [sitemap({ lastmod: new Date() })],
  // El CSS va dentro del HTML (unos 8 KB comprimido): la portada no espera a otra petición.
  build: { inlineStylesheets: 'always' },
  vite: {
    plugins: [tailwindcss()],
  },
});
