// Lee foto y precio actual de cada producto desde su enlace de afiliado y los guarda en Notion.
// También deja en data/por-corregir.csv la lista de productos con algún problema. Uso:
//   npm run sync:ml             -> solo revisa y hace la lista (no escribe en Notion)
//   npm run sync:ml -- --write  -> además guarda en Notion (requiere NOTION_SYNC_TOKEN)
import { writeFileSync } from "node:fs";
import { env, isAffiliateUrl, listingProperties, notion, notionRows, readListing, sleep, text } from "./lib/catalogo.mjs";

const WRITE = process.argv.includes("--write");
const LIST_FILE = "data/por-corregir.csv";
const MAX_BLOCKED = 5;

if (WRITE && !env.NOTION_SYNC_TOKEN) {
  throw new Error("Falta NOTION_SYNC_TOKEN en .env.local (integración con permiso de actualizar).");
}

/** Un segundo intento evita poner en la lista productos que solo fallaron por un momento. */
async function readWithRetry(url) {
  try {
    const listing = await readListing(url);
    if (listing.price && listing.image) return listing;
  } catch {
    // Se intenta otra vez abajo.
  }
  await sleep(3000);
  return readListing(url);
}

function findProblems(url, listing) {
  if (listing.blocked) return ["No se pudo revisar: Mercado Libre no respondió. Intenta más tarde"];
  if (listing.lostProduct) return ["El enlace ya no lleva al producto: genera uno nuevo o quita Activo"];
  const problems = [];
  if (!isAffiliateUrl(url)) problems.push("El enlace no es de afiliado (debe empezar con https://meli.la/)");
  if (!listing.price) problems.push("Sin precio");
  if (!listing.image) problems.push("Sin foto");
  return problems;
}

const rows = await notionRows();
const report = [];
const toFix = [];
let saveErrors = 0;
let blockedInARow = 0;
let stopped = false;

for (const row of rows) {
  const p = row.properties;
  const name = text(p["Nombre"]);
  const url = p["Enlace afiliado"].url;
  const oldPrice = p["Precio"].number;
  const problems = [];
  let listing = null;

  if (!url) {
    problems.push("Falta el enlace de afiliado");
  } else {
    try {
      listing = await readWithRetry(url);
      problems.push(...findProblems(url, listing));
    } catch (error) {
      problems.push(`No se pudo abrir el enlace: ${error.message}`);
    }
  }
  if (!text(p["Código"]) || !p["Categoría"]?.select) problems.push("Falta Código o Categoría: no aparece en el sitio");

  if (WRITE && listing && !listing.blocked && (listing.image || listing.price)) {
    try {
      await notion(`pages/${row.id}`, {
        method: "PATCH",
        token: env.NOTION_SYNC_TOKEN,
        body: { properties: listingProperties(listing) },
      });
    } catch (error) {
      saveErrors++;
      problems.push(`No se pudo guardar en Notion: ${error.message}`);
    }
  }

  report.push({ name, oldPrice, newPrice: listing?.price ?? null, image: listing?.image ?? null, listingTitle: listing?.title ?? null, problems });
  if (problems.length > 0) {
    toFix.push([name, problems.join(" / "), p["Activo"].checkbox ? "Sí" : "No", oldPrice ?? "", p["Precio revisado"].date?.start ?? "", url ?? "", row.url]);
  }
  console.log(`${problems.length ? "✗" : "✓"}  ${String(oldPrice ?? "—").padStart(8)} → ${String(listing?.price ?? "—").padEnd(8)} ${name}${problems.length ? `  [${problems.join(" / ")}]` : ""}`);

  blockedInARow = listing?.blocked ? blockedInARow + 1 : 0;
  if (blockedInARow === MAX_BLOCKED) {
    stopped = true;
    console.error("\nMercado Libre dejó de responder. Me detengo aquí; intenta más tarde.");
    break;
  }
  await sleep(1200); // sin prisa, para no saturar a Mercado Libre
}

// Las comillas y el BOM hacen que Excel lo abra bien; el apóstrofo evita que un texto se lea como fórmula.
const cell = (value) => `"${String(value).replace(/^(?=[=+\-@])/, "'").replace(/"/g, '""')}"`;
const header = ["Producto", "Qué pasa", "Activo", "Último precio", "Precio revisado", "Enlace afiliado", "Abrir en Notion"];
writeFileSync(LIST_FILE, `\uFEFF${[header, ...toFix].map((line) => line.map(cell).join(",")).join("\r\n")}\r\n`);
writeFileSync("data/sync-report.json", JSON.stringify(report, null, 2));

console.log(`\nRevisados: ${report.length} de ${rows.length}. Por corregir: ${toFix.length}. Lista en ${LIST_FILE}`);
if (!WRITE) console.log("Modo prueba: no se escribió nada en Notion. Usa --write para guardar.");

// Termina con error si el resultado no es confiable, para que nada se publique después.
const withoutPrice = report.filter((item) => !item.newPrice).length;
if (stopped || rows.length === 0 || saveErrors > 0 || withoutPrice > rows.length * 0.2) process.exitCode = 1;
