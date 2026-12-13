#!/usr/bin/env node
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const htmlPath = [
  join(root, "dist", "client", "index.html"),
  join(root, "dist", "index.html"),
].find((candidate) => existsSync(candidate));

if (!htmlPath) {
  console.error(
    "Missing dist/client/index.html (Cloudflare adapter) or dist/index.html. Run `npm run build` first.",
  );
  process.exit(1);
}

const html = readFileSync(htmlPath, "utf8");

const required = [
  "Software a medida para pymes en Perú",
  "De WhatsApp",
  "a su sistema.",
  "Hablemos por WhatsApp",
  "Diagnóstico gratuito · 30 min por videollamada",
  "Hola%2C%20quiero%20agendar%20el%20diagn%C3%B3stico%20gratuito%20de%2030%20minutos%20por%20videollamada.",
  "Pedido #1042",
  "12 cajas de café",
  "Registrar pedido",
  "Datos ficticios",
  "Hable con quien va a construir su sistema.",
  "David Vargas Domínguez",
  "Ingeniero de software",
  "Vea un ejemplo de mi recomendación inicial",
  "Reporte de ventas",
  "S/ 8,240",
  "Inventario",
  "52 cajas",
  "Atención por WhatsApp",
  "Sistemas internos",
  "Automatización e IA",
  "Páginas web y mensajería",
  "Productos digitales",
  "Modernización de software",
  "Cómo trabajamos",
  "Diagnóstico",
  "Propuesta",
  "Desarrollo",
  "Puesta en marcha",
  "Preguntas frecuentes",
  "Coordinar por WhatsApp",
  "Copiar correo",
  'aria-live="polite"',
  "Menú",
  "Privacidad",
  "Términos",
  "Contacto",
  "hola@davionsoftware.com",
  "Davion",
  "SOFTWARE",
];

const body = html.slice(html.indexOf("<body")).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
assert.equal(body.match(/data-order-action/g)?.length, 2, "Both order controls must be present");
for (const [, id] of body.matchAll(/(?:href="#|aria-controls=")([^"]+)"/g)) {
  assert.ok(body.includes(`id="${id}"`), `Missing target for ${id}`);
}
const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/s)[1]);
const questions = schema["@graph"].find((entry) => entry["@type"] === "FAQPage").mainEntity;
assert.equal(questions.length, 5);
for (const question of questions) {
  assert.ok(
    body.includes(question.name) && body.includes(question.acceptedAnswer.text),
    `FAQ schema differs from page for ${question.name}`,
  );
}

const forbiddenCopy = [
  "innovación",
  "innovacion",
  "disrupción",
  "disrupcion",
  "disruption",
  "innovation",
];

const emailPattern = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const allowedEmails = ["hola@davionsoftware.com"];

const forbiddenColors = [
  "#EAB33E",
  "#eab33e",
  "#121921",
  "#2D363F",
  "#2d363f",
  "#6E7881",
  "#6e7881",
];

const missing = required.filter((snippet) => !body.includes(snippet));
const leakedCopy = forbiddenCopy.filter((snippet) =>
  html.toLowerCase().includes(snippet.toLowerCase()),
);
const leakedColors = forbiddenColors.filter((snippet) => html.includes(snippet));
const usedWhite = /#fff(?:fff)?\b/i.test(html);
const usedGeist = /geist/i.test(html);

if (missing.length > 0) {
  console.error("Missing required copy:\n- " + missing.join("\n- "));
}

if (leakedCopy.length > 0) {
  console.error("Forbidden copy present:\n- " + leakedCopy.join("\n- "));
}

const foundEmails = html.match(emailPattern) ?? [];
const inventedEmails = [...new Set(foundEmails.map((email) => email.toLowerCase()))].filter(
  (email) => !allowedEmails.includes(email),
);

if (inventedEmails.length > 0) {
  console.error("Invented contact email is not allowed:\n- " + inventedEmails.join("\n- "));
}

if (leakedColors.length > 0) {
  console.error("Forbidden colors present:\n- " + leakedColors.join("\n- "));
}

if (usedWhite) {
  console.error("Davion White / #FFFFFF is not in Brand Foundations.");
}

if (usedGeist) {
  console.error("Geist appeared without a technical UI snippet.");
}

if (
  missing.length > 0 ||
  leakedCopy.length > 0 ||
  leakedColors.length > 0 ||
  usedWhite ||
  usedGeist ||
  inventedEmails.length > 0
) {
  process.exit(1);
}

console.log("Home copy and Brand Foundations checks passed.");
