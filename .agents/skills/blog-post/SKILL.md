---
name: blog-post
description: Escribe y publica artículos (devlogs) en el blog de Tu Caja App. Úsala cuando el usuario pida crear, redactar, editar o publicar un artículo/post/devlog del blog, o convertir notas, commits o un changelog en un artículo.
---

# Escribir un artículo del blog de Tu Caja App

El blog es Markdown puro dentro del repo (Astro Content Collections). No hay CMS ni API:
**un artículo = un archivo** en `src/content/blog/<slug>.md`. El slug es la URL `/blog/<slug>`.

## Pasos

1. **Reúne el contexto.** Si es un devlog de cambios, revisa `git log --oneline -20` y los diffs relevantes para no inventar funciones. Pregunta solo si falta algo esencial (tema o alcance).
2. **Crea el archivo** con el generador (calcula slug y fecha):
   ```bash
   npm run new-post -- "Título del artículo" --desc "Resumen de 1-2 frases" --cat "Devlog" --tags "ios,premium"
   ```
   O escríbelo directamente en `src/content/blog/<slug>.md` siguiendo el esquema de abajo.
3. **Redacta el cuerpo** en el archivo creado (reemplaza la plantilla).
4. **Valida:** `npm run build` — el esquema falla si falta un campo obligatorio.
5. Deja `draft: true` salvo que el usuario pida publicar. Publicar = `draft: false` + commit + push (el deploy hace el resto).

## Frontmatter (esquema en `src/content.config.ts`)

```yaml
---
title: "Título claro, sin emojis"            # obligatorio
description: "Resumen ≤ 200 caracteres"      # obligatorio: meta description, tarjetas, vista previa al compartir y RSS. Ideal 120–160 caracteres
date: 2026-12-08                             # obligatorio, YYYY-MM-DD
updated: 2026-12-10                          # opcional
author: "Equipo Tu Caja App"                 # opcional
categories: ["Devlog"]                       # Devlog | Novedades | Producto | Guías | Finanzas
tags: ["ios", "premium"]                     # minúsculas
cover: "/blog/<slug>/portada.webp"           # opcional, archivo en public/blog/<slug>/ (1200x630 ideal; también es la imagen al compartir). Sin cover se usa /og-default.png
coverAlt: "Descripción de la imagen"         # opcional
draft: true
---
```

## Estilo

- Español neutro, tuteo, tono cercano y directo. Marca: **Tu Caja App**; asistente IA: **FINNO**.
- 400–900 palabras para devlogs. Párrafo inicial de 2–3 frases que diga qué cambió y por qué importa.
- No repitas el título como `# H1` en el cuerpo (la página ya lo pinta). Usa `##` y `###`.
- Listas para cambios concretos, bloques de código con lenguaje (` ```ts `) cuando aplique.
- Imágenes: guárdalas en `public/blog/<slug>/` y enlázalas como `![alt](/blog/<slug>/imagen.webp)`. Prefiere `.webp`.
- No inventes métricas, fechas de lanzamiento ni funciones que no estén en el código o en lo que dijo el usuario.
- Cierra con un llamado a la acción breve (comunidad de Telegram, hola@tucajaapp.com o descargar la app).
