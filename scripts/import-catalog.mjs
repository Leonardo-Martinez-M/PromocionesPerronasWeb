// Convierte los CSV del análisis de TikTok (data/*.csv) en data/catalog.json.
// Uso: node scripts/import-catalog.mjs
import { readFileSync, writeFileSync } from "node:fs";

const CATEGORY_BY_THEME = {
  "Audífonos": "audifonos",
  "Escuela": "escuela",
  "Gadgets": "escuela",
  "Relojes": "relojes",
  "Gamer": "gamer",
  "Anime": "gamer",
  "Hogar": "hogar",
  "Belleza": "belleza",
  "Cuidado personal": "belleza",
  "Perfumes": "belleza",
  "Mascotas": "mascotas",
  "Regalos": "regalos",
  "Navidad": "regalos",
  "Gym": "regalos",
};

const CATEGORIES = [
  { slug: "audifonos", name: "Audífonos" },
  { slug: "escuela", name: "Escuela" },
  { slug: "relojes", name: "Relojes" },
  { slug: "gamer", name: "Gamer" },
  { slug: "hogar", name: "Hogar" },
  { slug: "belleza", name: "Belleza" },
  { slug: "mascotas", name: "Mascotas" },
  { slug: "regalos", name: "Regalos" },
];

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quoted) {
      if (char === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      if (row.some((value) => value !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field || row.length) rows.push([...row, field]);
  const [header, ...body] = rows;
  return body.map((values) => Object.fromEntries(header.map((key, index) => [key, values[index] ?? ""])));
}

const posts = parseCsv(readFileSync("data/publicaciones.csv", "utf8"));
const rawProducts = parseCsv(readFileSync("data/productos.csv", "utf8"));
const postById = new Map(posts.map((post) => [post.post_id, post]));

const products = new Map();
for (const raw of rawProducts) {
  if (!raw.codigo_ml) continue;
  const post = postById.get(raw.post_id);
  const views = Number(post?.vistas ?? 0);
  const existing = products.get(raw.codigo_ml);
  if (existing && existing.views >= views) continue;
  const price = raw.precio_mxn ? Number(raw.precio_mxn) : null;
  const discount = raw.descuento_pct ? Number(raw.descuento_pct) : null;
  products.set(raw.codigo_ml, {
    id: raw.codigo_ml,
    name: raw.producto,
    categorySlug: CATEGORY_BY_THEME[post?.categoria] ?? "regalos",
    price,
    previousPrice: price && discount ? Math.round(price / (1 - discount / 100)) : null,
    discountPercent: discount,
    searchCode: raw.codigo_ml,
    affiliateUrl: raw.link,
    imageUrl: null,
    tiktokPostId: raw.post_id,
    views,
    priceCheckedAt: "2026-12-04",
  });
}

const catalog = {
  updatedAt: new Date().toISOString(),
  categories: CATEGORIES,
  products: [...products.values()].sort((a, b) => b.views - a.views),
};

writeFileSync("data/catalog.json", JSON.stringify(catalog, null, 2) + "\n");
console.log(`Catálogo: ${catalog.products.length} productos en ${CATEGORIES.length} categorías`);
