// Convierte los CSV del análisis de TikTok (data/*.csv) en data/catalog.json.
// Uso: node scripts/import-catalog.mjs
import { readFileSync, writeFileSync } from "node:fs";

// Categorías generales con sus subcategorías. La foto de fondo viene de Unsplash (licencia gratuita).
const CATEGORIES = [
  {
    slug: "tecnologia",
    name: "Tecnología",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    subcategories: [
      { slug: "audifonos", name: "Audífonos" },
      { slug: "smartwatches", name: "Smartwatches" },
      { slug: "laptops", name: "Laptops" },
      { slug: "accesorios-tech", name: "Accesorios" },
    ],
  },
  {
    slug: "gamer",
    name: "Gamer",
    image: "https://images.unsplash.com/photo-1616588589676-62b3bd4ff6d2",
    subcategories: [
      { slug: "perifericos", name: "Periféricos" },
      { slug: "consolas", name: "Consolas" },
      { slug: "anime", name: "Anime y coleccionables" },
    ],
  },
  {
    slug: "escuela",
    name: "Escuela y oficina",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b",
    subcategories: [
      { slug: "mochilas", name: "Mochilas" },
      { slug: "papeleria", name: "Papelería" },
      { slug: "escritorio", name: "Escritorio" },
    ],
  },
  {
    slug: "hogar",
    name: "Hogar",
    image: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92",
    subcategories: [
      { slug: "decoracion", name: "Decoración" },
      { slug: "iluminacion", name: "Iluminación" },
      { slug: "navidad", name: "Navidad" },
    ],
  },
  {
    slug: "belleza",
    name: "Belleza",
    image: "https://images.unsplash.com/photo-1580870069867-74c57ee1bb07",
    subcategories: [
      { slug: "skincare", name: "Cuidado de la piel" },
      { slug: "maquillaje", name: "Maquillaje" },
      { slug: "perfumes", name: "Perfumes" },
      { slug: "cuidado-personal", name: "Cuidado personal" },
    ],
  },
  {
    slug: "mascotas",
    name: "Mascotas",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba",
    subcategories: [
      { slug: "comederos", name: "Comederos y bebederos" },
      { slug: "camas", name: "Camas" },
      { slug: "juguetes-mascota", name: "Juguetes" },
      { slug: "aseo-mascota", name: "Aseo" },
    ],
  },
  {
    slug: "deportes",
    name: "Deportes",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
    subcategories: [
      { slug: "gym", name: "Gym" },
      { slug: "aire-libre", name: "Bicis, patines y balones" },
    ],
  },
  {
    slug: "juguetes",
    name: "Juguetes",
    image: "https://images.unsplash.com/photo-1599623560574-39d485900c95",
    subcategories: [
      { slug: "munecas", name: "Muñecas" },
      { slug: "vehiculos", name: "Carritos" },
      { slug: "figuras", name: "Figuras y peluches" },
    ],
  },
  {
    slug: "celulares",
    name: "Celulares",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    subcategories: [
      { slug: "fundas", name: "Fundas y micas" },
      { slug: "cargadores", name: "Cargadores y cables" },
      { slug: "soportes", name: "Soportes y tripiés" },
    ],
  },
  {
    slug: "cocina",
    name: "Cocina",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136",
    subcategories: [
      { slug: "electrodomesticos", name: "Electrodomésticos" },
      { slug: "utensilios", name: "Utensilios" },
      { slug: "termos", name: "Termos y loncheras" },
    ],
  },
  {
    slug: "moda",
    name: "Moda",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050",
    subcategories: [
      { slug: "tenis", name: "Tenis" },
      { slug: "ropa", name: "Ropa" },
      { slug: "accesorios-moda", name: "Gorras, bolsas y relojes" },
    ],
  },
  {
    slug: "salud",
    name: "Salud y suplementos",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d",
    subcategories: [
      { slug: "suplementos", name: "Suplementos" },
      { slug: "basculas", name: "Básculas y medidores" },
    ],
  },
  {
    slug: "auto",
    name: "Auto y moto",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7",
    subcategories: [
      { slug: "accesorios-auto", name: "Accesorios" },
      { slug: "limpieza-auto", name: "Limpieza" },
    ],
  },
  {
    slug: "bebes",
    name: "Bebés",
    image: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4",
    subcategories: [
      { slug: "alimentacion-bebe", name: "Alimentación" },
      { slug: "paseo", name: "Paseo" },
    ],
  },
];

// Reglas por nombre de producto, en orden: gana la primera que coincide.
const RULES = [
  [/fps|s[ée]rum|ampolla|gua sha/i, "belleza", "skincare"],
  [/bebedero|dispensador/i, "mascotas", "comederos"],
  [/cama (antiestrés|redonda)/i, "mascotas", "camas"],
  [/juguetes de cuerda|peluche resistente/i, "mascotas", "juguetes-mascota"],
  [/kit de (aseo|limpieza)/i, "mascotas", "aseo-mascota"],
  [/control remoto|hot wheels/i, "juguetes", "vehiculos"],
  [/reborn|monster high|barbie|carriola/i, "juguetes", "munecas"],
  [/perro eléctrico|mascota virtual|buzz|doctor doom|rompecabezas/i, "juguetes", "figuras"],
  [/bicicleta|patines|balón/i, "deportes", "aire-libre"],
  [/correas|cinturón|guantes|shaker/i, "deportes", "gym"],
  [/mochila/i, "escuela", "mochilas"],
  [/cuaderno|libreta|plumones|carpeta|bolígrafo/i, "escuela", "papeleria"],
  [/owala|ventilador|lámpara de escritorio/i, "escuela", "escritorio"],
  [/power bank|organizador portátil de cables|soporte extensible/i, "tecnologia", "accesorios-tech"],
  [/xbox series/i, "gamer", "consolas"],
  [/manga|figura|cojín|cubone|hollow knight|letrero neón/i, "gamer", "anime"],
  [/control |mouse|logitech|redragon|razer|attack shark|teclado|monitor|silla gamer|baterías|kz edx/i, "gamer", "perifericos"],
  [/laptop|lenovo loq|hp omen|asus tuf/i, "tecnologia", "laptops"],
  [/watch|amazfit/i, "tecnologia", "smartwatches"],
  [/audífono|buds|soundcore|airfree|baseus|sony wh|sennheiser|kz zs10|qcy/i, "tecnologia", "audifonos"],
  [/navidad|navideñ|santa|luces|series led|adornos/i, "hogar", "navidad"],
  [/lámpara|neón led|difusor|proyector astronauta/i, "hogar", "iluminacion"],
  [/espejo|paneles|cortinas|alfombra|repisas|estante|perchero|estatua/i, "hogar", "decoracion"],
  [/raspador|ronquidos/i, "belleza", "cuidado-personal"],
  [/afnan|nautica|armaf|montblanc|rasasi/i, "belleza", "perfumes"],
  [/rubor|blush|paleta|polvo/i, "belleza", "maquillaje"],
  // Categorías nuevas (van al final para no robarse productos de las anteriores).
  [/fundas?|micas?|protector de pantalla/i, "celulares", "fundas"],
  [/cargador|cable usb|cable tipo c/i, "celulares", "cargadores"],
  [/tripié|aro de luz|soporte para (celular|auto)/i, "celulares", "soportes"],
  [/freidora|licuadora|cafetera|sandwichera|batidora/i, "cocina", "electrodomesticos"],
  [/sartén|cuchillos|utensilios|tabla de picar/i, "cocina", "utensilios"],
  [/termo|lonchera|stanley/i, "cocina", "termos"],
  [/creatina|proteína|whey|multivitamínico/i, "salud", "suplementos"],
  [/báscula|oxímetro|baumanómetro/i, "salud", "basculas"],
  [/aspiradora (de|para) auto|cámara de tablero|dashcam/i, "auto", "accesorios-auto"],
  [/cera para auto|shampoo para auto|microfibra/i, "auto", "limpieza-auto"],
  [/mamila|biberón|extractor de leche/i, "bebes", "alimentacion-bebe"],
  [/cangurera|portabebé|carriola de bebé/i, "bebes", "paseo"],
  [/tenis /i, "moda", "tenis"],
  [/sudadera|playera|pants/i, "moda", "ropa"],
  [/gorra|bolsa|cartera|reloj casio/i, "moda", "accesorios-moda"],
];

// Si ninguna regla coincide, se usa el tema del video de TikTok.
const FALLBACK_BY_THEME = {
  "Audífonos": ["tecnologia", "audifonos"],
  "Relojes": ["tecnologia", "smartwatches"],
  "Gadgets": ["tecnologia", "accesorios-tech"],
  "Escuela": ["escuela", "papeleria"],
  "Gamer": ["gamer", "perifericos"],
  "Anime": ["gamer", "anime"],
  "Hogar": ["hogar", "decoracion"],
  "Navidad": ["hogar", "navidad"],
  "Belleza": ["belleza", "skincare"],
  "Cuidado personal": ["belleza", "cuidado-personal"],
  "Perfumes": ["belleza", "perfumes"],
  "Mascotas": ["mascotas", "juguetes-mascota"],
  "Gym": ["deportes", "gym"],
  "Regalos": ["juguetes", "figuras"],
};

function classify(name, theme) {
  const match = RULES.find(([pattern]) => pattern.test(name)) ?? [null, ...(FALLBACK_BY_THEME[theme] ?? [])];
  if (!match[1]) throw new Error(`Sin categoría para "${name}" (tema "${theme}"): agrega una regla en RULES`);
  if (!RULES.some(([pattern]) => pattern.test(name))) console.warn(`Sin regla, uso el tema: ${name} → ${match[1]}/${match[2]}`);
  return { categorySlug: match[1], subcategorySlug: match[2] };
}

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
    ...classify(raw.producto, post?.categoria),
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
