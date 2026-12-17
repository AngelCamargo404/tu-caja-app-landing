#!/usr/bin/env node
/**
 * Crea un nuevo artículo del blog.
 *
 * Uso:
 *   npm run new-post -- "Título del artículo"
 *   npm run new-post -- "Título" --desc "Resumen corto" --tags "ios,release" --cat "Devlog"
 *   cat borrador.md | npm run new-post -- "Título" --stdin     # cuerpo desde stdin (ideal para IA)
 *   npm run new-post -- "Título" --publish                      # sin draft
 *
 * El archivo se crea en src/content/blog/<slug>.md
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  if (i === -1) return undefined;
  const v = args[i + 1];
  return v && !v.startsWith("--") ? v : true;
};

const title = args.find((a, i) => !a.startsWith("--") && !(args[i - 1] ?? "").match(/^--(desc|tags|cat|slug|author|date)$/));
if (!title) {
  console.error('Uso: npm run new-post -- "Título del artículo" [--desc ".."] [--tags "a,b"] [--cat "Devlog"] [--slug ".."] [--stdin] [--publish]');
  process.exit(1);
}

const slugify = (s) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const slug = typeof flag("slug") === "string" ? flag("slug") : slugify(title);
const date = typeof flag("date") === "string" ? flag("date") : new Date().toISOString().slice(0, 10);
const list = (v) => (typeof v === "string" ? v.split(",").map((s) => s.trim()).filter(Boolean) : []);
const q = (s) => JSON.stringify(s);

const dir = join(process.cwd(), "src/content/blog");
const file = join(dir, `${slug}.md`);
if (existsSync(file)) {
  console.error(`✗ Ya existe: ${file}`);
  process.exit(1);
}

let body = `Escribe aquí la introducción del artículo.

## Qué cambió

- 

## Por qué

`;
if (flag("stdin")) body = readFileSync(0, "utf8").trim() + "\n";

const frontmatter = `---
title: ${q(title)}
description: ${q(typeof flag("desc") === "string" ? flag("desc") : "")}
date: ${date}
author: ${q(typeof flag("author") === "string" ? flag("author") : "Equipo Tu Caja App")}
categories: ${q(list(flag("cat")).length ? list(flag("cat")) : ["Devlog"])}
tags: ${q(list(flag("tags")))}
draft: ${flag("publish") ? "false" : "true"}
---
`;

mkdirSync(dir, { recursive: true });
writeFileSync(file, `${frontmatter}\n${body}`);
console.log(`✓ Creado src/content/blog/${slug}.md`);
console.log(`  URL: /blog/${slug}${flag("publish") ? "" : "  (borrador: cambia draft a false para publicar)"}`);
