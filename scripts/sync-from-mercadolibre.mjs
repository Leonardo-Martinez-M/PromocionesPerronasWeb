// Lee foto y precio actual de cada producto desde su enlace de afiliado (meta og:image / og:title)
// y los guarda en Notion. Uso:
//   node scripts/sync-from-mercadolibre.mjs          -> solo muestra los cambios (no escribe)
//   node scripts/sync-from-mercadolibre.mjs --write  -> escribe en Notion (requiere NOTION_SYNC_TOKEN)
import { readFileSync, writeFileSync } from "node:fs";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter((line) => /^[A-Z_]+=/.test(line))
    .map((line) => {
      const index = line.indexOf("=");
      return [line.slice(0, index), line.slice(index + 1).replace(/^"|"$/g, "")];
    }),
);
const WRITE = process.argv.includes("--write");
const READ_TOKEN = env.NOTION_TOKEN;
const SYNC_TOKEN = env.NOTION_SYNC_TOKEN;
const DATA_SOURCE = env.NOTION_DATA_SOURCE_ID;
const NOTION_VERSION = env.NOTION_API_VERSION || "2025-09-03";
const NOTION = { "Notion-Version": NOTION_VERSION, "Content-Type": "application/json" };
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

if (WRITE && !SYNC_TOKEN) throw new Error("Falta NOTION_SYNC_TOKEN en .env.local (integración con permiso de actualizar).");

async function notionRows() {
  const rows = [];
  let cursor;
  do {
    const response = await fetch(`https://api.notion.com/v1/data_sources/${DATA_SOURCE}/query`, {
      method: "POST",
      headers: { ...NOTION, Authorization: `Bearer ${READ_TOKEN}` },
      body: JSON.stringify({ page_size: 100, start_cursor: cursor }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message);
    rows.push(...data.results);
    cursor = data.has_more ? data.next_cursor : undefined;
  } while (cursor);
  return rows;
}

const decode = (value) =>
  value.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

async function readListing(url) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Accept-Language": "es-MX" },
  });
  const html = await response.text();
  const meta = (property) => html.match(new RegExp(`property="${property}" content="([^"]*)"`))?.[1];
  const image = meta("og:image");
  const title = meta("og:title");
  const price = title?.match(/\$\s?([\d,]+(?:\.\d+)?)\s*$/)?.[1];
  const current = price ? Number(price.replace(/,/g, "")) : null;
  return {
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

const rows = await notionRows();
const today = new Date().toISOString().slice(0, 10);
const report = [];
for (const row of rows) {
  const p = row.properties;
  const name = p["Nombre"].title.map((t) => t.plain_text).join("");
  const url = p["Enlace afiliado"].url;
  const oldPrice = p["Precio"].number;
  try {
    const listing = await readListing(url);
    report.push({ name, oldPrice, newPrice: listing.price, image: listing.image, listingTitle: listing.title });
    console.log(`${listing.image ? "foto ✓" : "foto ✗"}  ${String(oldPrice ?? "—").padStart(8)} → ${String(listing.price ?? "—").padEnd(8)} antes ${String(listing.previousPrice ?? "—").padEnd(8)} ${name}`);
    if (WRITE && (listing.image || listing.price)) {
      const properties = { "Precio revisado": { date: { start: today } } };
      if (listing.image) properties["Foto"] = { url: listing.image };
      if (listing.price) {
        // Precio, precio anterior y descuento salen de la publicación; sin "Antes" no hay oferta.
        properties["Precio"] = { number: listing.price };
        properties["Precio anterior"] = { number: listing.previousPrice };
        properties["Descuento %"] = {
          number: listing.previousPrice ? Math.round((1 - listing.price / listing.previousPrice) * 100) : null,
        };
      }
      const response = await fetch(`https://api.notion.com/v1/pages/${row.id}`, {
        method: "PATCH",
        headers: { ...NOTION, Authorization: `Bearer ${SYNC_TOKEN}` },
        body: JSON.stringify({ properties }),
      });
      if (!response.ok) console.warn("  No se pudo guardar:", (await response.json()).message);
    }
  } catch (error) {
    console.warn(`error  ${name}: ${error.message}`);
  }
  await sleep(1200); // sin prisa, para no saturar a Mercado Libre
}
writeFileSync("data/sync-report.json", JSON.stringify(report, null, 2));
console.log(`\n${report.filter((r) => r.image).length}/${rows.length} con foto. Reporte en data/sync-report.json`);
if (!WRITE) console.log("Modo prueba: no se escribió nada. Usa --write para guardar en Notion.");
