import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

import partytown from '@astrojs/partytown';

// https://astro.build/config
export default defineConfig({
  site: "https://tucajaapp.com",
  // Inyecta el CSS propio dentro del HTML para sacarlo de la ruta crítica
  // (evita las solicitudes /_astro/*.css que bloquean el renderizado).
  build: {
    inlineStylesheets: "always",
  },
  integrations: [tailwind(), sitemap(), partytown({
    config: {
      forward: ["dataLayer.push"],
    },
  })],
});
