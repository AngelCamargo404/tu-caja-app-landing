import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Blog de Tu Caja App.
 * Cada artículo es un archivo Markdown en src/content/blog/<slug>.md
 * El nombre del archivo (sin extensión) es el slug de la URL: /blog/<slug>
 */
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    author: z.string().default("Equipo Tu Caja App"),
    categories: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    // Ruta en /public (ej. "/blog/mi-post/portada.webp") o URL absoluta
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
