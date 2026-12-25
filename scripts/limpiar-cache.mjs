// Se ejecuta solo antes de `npm run build`. Next guarda las respuestas de Notion entre compilaciones
// y puede publicar precios viejos; al borrar esa copia, cada compilación lee los datos actuales.
import { rmSync } from "node:fs";

rmSync(".next/cache/fetch-cache", { recursive: true, force: true });
