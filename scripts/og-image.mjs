#!/usr/bin/env node
/**
 * Genera la imagen Open Graph por defecto (1200x630) en public/og-default.png
 * Uso: node scripts/og-image.mjs
 */
import sharp from "sharp";

const W = 1200;
const H = 630;

const bg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="0.1" cy="0.1" r="0.7">
      <stop offset="0" stop-color="#31B099" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#31B099" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0.95" cy="0.9" r="0.7">
      <stop offset="0" stop-color="#29ABE2" stop-opacity="0.5"/>
      <stop offset="1" stop-color="#29ABE2" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="brand" x1="0" x2="1">
      <stop offset="0" stop-color="#31B099"/>
      <stop offset="1" stop-color="#29ABE2"/>
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="#0F1B31"/>
  <rect width="100%" height="100%" fill="url(#g1)"/>
  <rect width="100%" height="100%" fill="url(#g2)"/>
  <text x="150" y="126" font-family="Helvetica Neue, Arial, sans-serif" font-size="40" font-weight="700" fill="#FFFFFF">Tu Caja App</text>
  <text x="80" y="270" font-family="Helvetica Neue, Arial, sans-serif" font-size="74" font-weight="800" fill="#FFFFFF">Tus finanzas,</text>
  <text x="80" y="356" font-family="Helvetica Neue, Arial, sans-serif" font-size="74" font-weight="800" fill="url(#brand)">bajo control.</text>
  <text x="80" y="440" font-family="Helvetica Neue, Arial, sans-serif" font-size="30" fill="#C9D3E6">Presupuestos, pagos fijos, despensa</text>
  <text x="80" y="482" font-family="Helvetica Neue, Arial, sans-serif" font-size="30" fill="#C9D3E6">y FINNO, tu asistente financiero con IA.</text>
  <rect x="80" y="530" width="230" height="8" rx="4" fill="url(#brand)"/>
  <text x="80" y="590" font-family="Helvetica Neue, Arial, sans-serif" font-size="26" font-weight="600" fill="#70D5BC">tucajaapp.com</text>
</svg>`;

const logo = await sharp("src/assets/images/LOGO CAJA.png").resize({ height: 64 }).toBuffer();
const mascot = await sharp("src/assets/images/MASCOTA HEAD.png").resize({ width: 470 }).toBuffer();
const mascotMeta = await sharp(mascot).metadata();

await sharp(Buffer.from(bg))
  .composite([
    { input: logo, left: 80, top: 80, blend: "over" },
    { input: mascot, left: W - 470 - 60, top: Math.round((H - mascotMeta.height) / 2), blend: "over" },
  ])
  .png({ compressionLevel: 9 })
  .toFile("public/og-default.png");

console.log("✓ public/og-default.png");
