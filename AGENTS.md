# Tu Caja App — Landing

Sitio estático con Astro 5 + Tailwind 3. Comandos: `npm run dev`, `npm run build`.

## Blog

- Artículos en Markdown: `src/content/blog/<slug>.md` (esquema en `src/content.config.ts`).
- Crear uno desde la terminal: `npm run new-post -- "Título" --desc "Resumen" --tags "a,b"`.
- Para redactar artículos sigue `.agents/skills/blog-post/SKILL.md`.
- RSS en `/blog/rss.xml`. No hay WordPress ni ninguna API externa: todo se genera en el build.
