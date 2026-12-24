// Funciones compartidas por los scripts que leen Mercado Libre y Notion.
import { readFileSync } from "node:fs";

export const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((line) => /^[A-Z_]+=/.test(line))
    .map((line) => {
      const index = line.indexOf("=");
      return [line.slice(0, index), line.slice(index + 1).replace(/^"|"$/g, "")];
    }),
);

const NOTION_VERSION = env.NOTION_API_VERSION || "2025-09-03";

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fecha de hoy en México (a las 10 p. m. en UTC ya es el día siguiente). */
export const today = () => new Date().toLocaleDateString("en-CA", { timeZone: "America/Mexico_City" });

export const text = (property) =>
  (property?.title ?? property?.rich_text ?? []).map((part) => part.plain_text).join("").trim();

export async function notion(path, { method = "GET", token = env.NOTION_TOKEN, body } = {}) {
  const response = await fetch(`https://api.notion.com/v1/${path}`, {
    method,
    headers: { "Notion-Version": NOTION_VERSION, "Content-Type": "application/json", Authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(`Notion respondió ${response.status}: ${data.message}`);
  return data;
}

export async function notionRows() {
  const rows = [];
  let cursor;
  do {
    const data = await notion(`data_sources/${env.NOTION_DATA_SOURCE_ID}/query`, {
      method: "POST",
      body: { page_size: 100, start_cursor: cursor },
    });
    rows.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  return rows;
}

const decode = (value) =>
  value.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Los enlaces que genera el programa de afiliados son https://meli.la/… */
export function isAffiliateUrl(url) {
  try {
    return new URL(url).hostname === "meli.la";
  } catch {
    return false;
  }
}

/** Lee foto y precio de la página a la que lleva un enlace de afiliado. */
export async function readListing(url) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Accept-Language": "es-MX" },
    signal: AbortSignal.timeout(30_000),
  });
  const { pathname } = new URL(response.url);
  // Bloqueo, verificación de cuenta o caída: no dice nada sobre el producto.
  const blocked =
    [401, 403, 429].includes(response.status) || response.status >= 500 || /account-verification|\/login\//.test(pathname);
  const html = await response.text();
  const meta = (property) => html.match(new RegExp(`property="${property}" content="([^"]*)"`))?.[1];
  const image = meta("og:image");
  const title = meta("og:title");
  const price = title?.match(/\$\s?([\d,]+(?:\.\d+)?)\s*$/)?.[1];
  const current = price ? Number(price.replace(/,/g, "")) : null;
  return {
    blocked,
    // Cuando el producto se dio de baja, el enlace termina en la página de listas del perfil.
    lostProduct: !blocked && (response.status === 404 || response.status === 410 || /\/lists\/?$/.test(pathname)),
    // "-P" es la miniatura; "-F" es la foto grande.
    image: image?.startsWith("https://http2.mlstatic.com/") ? image.replace(/-[A-Z]\.(webp|jpg)$/, "-F.$1") : null,
    title: title ? decode(title) : null,
    price: current,
    previousPrice: current ? findPreviousPrice(html, current) : null,
  };
}

/** "579 pesos mexicanos con 55 centavos" -> 579.55 */
function amount(label) {
  const match = label.match(/([\d,]+) pesos mexicanos(?: con (\d+) centavos)?/);
  return match ? Number(match[1].replace(/,/g, "")) + (match[2] ? Number(match[2]) / 100 : 0) : null;
}

/** Busca el "Antes: …" pegado al "Ahora: …" del producto destacado (la página también lista otros productos). */
function findPreviousPrice(html, current) {
  const labels = [...html.matchAll(/aria-label="((?:Antes|Ahora): [^"]*pesos[^"]*)"/g)].map((m) => m[1]);
  for (let i = 1; i < labels.length; i++) {
    if (labels[i].startsWith("Ahora:") && Math.abs(amount(labels[i]) - current) < 0.01 && labels[i - 1].startsWith("Antes:")) {
      const before = amount(labels[i - 1]);
      return before && before > current ? before : null;
    }
  }
  return null;
}

/** Propiedades de Notion que salen de la publicación; sin "Antes" no hay oferta. */
export function listingProperties(listing) {
  const properties = { "Precio revisado": { date: { start: today() } } };
  if (listing.image) properties["Foto"] = { url: listing.image };
  if (listing.price) {
    properties["Precio"] = { number: listing.price };
    properties["Precio anterior"] = { number: listing.previousPrice };
    properties["Descuento %"] = {
      number: listing.previousPrice ? Math.round((1 - listing.price / listing.previousPrice) * 100) : null,
    };
  }
  return properties;
}
