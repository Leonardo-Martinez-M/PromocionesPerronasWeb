// Abre en tu navegador las páginas oficiales de Mercado Libre para encontrar productos y cupones. Uso:
//   npm run buscar            -> cupones, ofertas y más vendidos en general
//   npm run buscar -- gamer   -> ofertas y más vendidos de esa categoría
// Con --ver solo muestra los enlaces, sin abrirlos.
import { spawn } from "node:child_process";

const SITE = "https://www.mercadolibre.com.mx";
const bestSellers = (id) => `${SITE}/mas-vendidos${id ? `/${id}` : ""}`;

// Categoría del sitio -> categorías equivalentes en Mercado Libre.
const CATEGORIES = {
  tecnologia: ["MLM1000", "MLM1648"],
  gamer: ["MLM1144"],
  escuela: ["MLM1368"],
  hogar: ["MLM1574"],
  belleza: ["MLM1246"],
  mascotas: ["MLM1071"],
  deportes: ["MLM1276"],
  juguetes: ["MLM1132"],
  celulares: ["MLM1051"],
  cocina: ["MLM8179"],
  moda: ["MLM1430"],
  salud: ["MLM187772"],
  auto: ["MLM1747"],
  bebes: [""], // sin página confirmada: abre la general
};

const args = process.argv.slice(2);
const onlyShow = args.includes("--ver");
const category = args.find((arg) => !arg.startsWith("--"))?.toLowerCase();

if (category && !Object.hasOwn(CATEGORIES, category)) {
  console.error(`No existe "${category}". Opciones: ${Object.keys(CATEGORIES).join(", ")}`);
  process.exit(1);
}

const urls = category
  ? [`${SITE}/ofertas`, ...CATEGORIES[category].map(bestSellers)]
  : [`${SITE}/ofertas/cupones`, `${SITE}/ofertas`, bestSellers()];

const [command, ...commandArgs] = { win32: ["rundll32", "url.dll,FileProtocolHandler"], darwin: ["open"] }[process.platform] ?? ["xdg-open"];
for (const url of urls) {
  console.log(url);
  if (!onlyShow) spawn(command, [...commandArgs, url], { stdio: "ignore", detached: true }).unref();
}
console.log("\nEn Ofertas, filtra por categoría y tipo de promoción. En cada producto toca Compartir y copia el enlace y el código a data/nuevos.txt.");
