// Carga en Notion los productos anotados en data/nuevos.txt, uno por línea:
//   enlace | código | categoría | subcategoría | nombre (opcional)
// Uso:
//   npm run agregar             -> muestra lo que se agregaría (no escribe)
//   npm run agregar -- --write  -> los crea en Notion sin marcar Activo, para que los revises antes
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { env, isAffiliateUrl, listingProperties, notion, notionRows, readListing, sleep, text } from "./lib/catalogo.mjs";

const WRITE = process.argv.includes("--write");
const FILE = "data/nuevos.txt";
const { categories } = JSON.parse(readFileSync("data/catalog.json", "utf8"));

if (!existsSync(FILE)) {
  const options = categories.map((c) => `#   ${c.slug}: ${c.subcategories.map((s) => s.slug).join(", ")}`).join("\n");
  writeFileSync(
    FILE,
    `# Un producto por línea:\n#   enlace | código | categoría | subcategoría | nombre (opcional)\n# Ejemplo:\n#   https://meli.la/abc123 | ZSSXZM-ABCD | gamer | perifericos | Mouse Logitech G502\n#\n# Categorías y subcategorías:\n${options}\n\n`,
  );
  console.log(`Creé ${FILE}. Anota ahí tus productos y vuelve a correr el comando.`);
  process.exit(0);
}
if (WRITE && !env.NOTION_SYNC_TOKEN) throw new Error("Falta NOTION_SYNC_TOKEN en .env.local.");

const lines = readFileSync(FILE, "utf8").split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
if (lines.length === 0) {
  console.log(`No hay productos en ${FILE}.`);
  process.exit(0);
}

const rows = await notionRows();
const codes = new Set(rows.map((row) => text(row.properties["Código"]).toUpperCase()));
const urls = new Set(rows.map((row) => row.properties["Enlace afiliado"].url));
let ready = 0;
let skipped = 0;
let failed = 0;

for (const line of lines) {
  const [url = "", rawCode = "", category = "", subcategory = "", customName = ""] = line.split("|").map((part) => part.trim());
  const code = rawCode.toUpperCase();
  if (codes.has(code) || urls.has(url)) {
    skipped++;
    console.log(`=  Ya está en Notion: ${code || url}`);
    continue;
  }
  try {
    if (!isAffiliateUrl(url)) throw new Error("el enlace debe empezar con https://meli.la/");
    if (!code) throw new Error("falta el código");
    const match = categories.find((c) => c.slug === category);
    if (!match) throw new Error(`no existe la categoría "${category}"`);
    if (!match.subcategories.some((s) => s.slug === subcategory)) {
      throw new Error(`"${subcategory}" no es subcategoría de ${category}: ${match.subcategories.map((s) => s.slug).join(", ")}`);
    }

    const listing = await readListing(url);
    if (listing.blocked) throw new Error("Mercado Libre no respondió; intenta más tarde");
    if (listing.lostProduct || !listing.price || !listing.image) throw new Error("el enlace no muestra precio y foto del producto");
    const name = customName || listing.title.replace(/\s+-\s+\$\s?[\d,.]+\s*$/, "");

    if (WRITE) {
      await notion("pages", {
        method: "POST",
        token: env.NOTION_SYNC_TOKEN,
        body: {
          parent: { type: "data_source_id", data_source_id: env.NOTION_DATA_SOURCE_ID },
          properties: {
            Nombre: { title: [{ text: { content: name } }] },
            Código: { rich_text: [{ text: { content: code } }] },
            Categoría: { select: { name: category } },
            Subcategoría: { rich_text: [{ text: { content: subcategory } }] },
            "Enlace afiliado": { url },
            Activo: { checkbox: false },
            ...listingProperties(listing),
          },
        },
      });
    }
    codes.add(code);
    urls.add(url);
    ready++;
    console.log(`✓  $${listing.price}${listing.previousPrice ? ` (antes $${listing.previousPrice})` : ""}  ${name}`);
  } catch (error) {
    failed++;
    console.error(`✗  ${line}\n   ${error.message}`);
  }
  await sleep(1200);
}

console.log(`\n${WRITE ? "Agregados" : "Listos para agregar"}: ${ready}. Repetidos: ${skipped}. Con error: ${failed}.`);
if (WRITE && ready > 0) console.log("Revísalos en Notion y marca Activo en los que quieras publicar.");
if (!WRITE) console.log("Modo prueba: no se escribió nada. Usa: npm run agregar -- --write");
if (failed > 0) process.exitCode = 1;
