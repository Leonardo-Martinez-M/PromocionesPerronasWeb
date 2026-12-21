# Despliegue en Cloudflare y seguridad

El sitio es **estático**: `npm run build` genera la carpeta `out/` con todas las páginas compiladas (inicio, categorías, centro de ayuda, avisos legales e imágenes para compartir). Cloudflare entrega esos archivos directamente.

- Sin servidor en línea: los tokens de Notion nunca llegan al navegador.
- Notion solo se consulta **en tiempo de compilación**. Los cambios aparecen en el siguiente build (diario o manual).
- Compatible con el plan gratuito de Cloudflare Workers (Static Assets).

Flujo principal: **`git push` → Cloudflare compila y publica automáticamente.**

| Archivo | Propósito | ¿Se sube a git? |
| --- | --- | --- |
| `wrangler.jsonc` | Indica a Cloudflare que sirva la carpeta `out/` | Sí |
| `public/_headers` | Encabezados de seguridad y caché HTTP | Sí |
| `.github/workflows/daily-rebuild.yml` | Dispara un rebuild diario cada mañana | Sí |
| `.env.example` | Plantilla de variables sin secretos | Sí |
| `.env.local` | Valores reales y tokens locales | **No** (ignorado) |
| `out/`, `.next/` | Salida de compilación | **No** (ignorado) |

---

## 1. GitHub

1. Crea o abre tu repositorio en GitHub (`PromocionesPerronasWeb`).
2. Conecta el remoto y sube `main`:
   ```powershell
   git remote add origin https://github.com/Leonardo-Martinez-M/PromocionesPerronasWeb.git
   git branch -M main
   git push -u origin main
   ```
3. Recomendaciones de seguridad en **Settings**:
   - **Code security** → activa *Secret scanning*, *Push protection* y *Dependabot alerts*.
   - **Branches** → protege `main` exigiendo Pull Request si trabajas con más personas.
   - Activa **2FA** en tu cuenta de GitHub.

---

## 2. Conectar el repositorio en Cloudflare

1. En Cloudflare → **Workers & Pages** → *Create* → **Import a repository** → selecciona `PromocionesPerronasWeb`.
2. Configuración de build:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Production branch:** `main`
3. **Build variables and secrets** (solo se usan durante el build):

   | Variable | Tipo | Valor |
   | --- | --- | --- |
   | `SITE_NAME` | Texto | `Promociones Perronas` |
   | `SITE_URL` | Texto | `https://tudominio.com` (tu dominio final) |
   | `WHATSAPP_CHANNEL_URL`, `TIKTOK_URL`, `INSTAGRAM_URL`, `FACEBOOK_URL`, `MERCADO_LIBRE_URL` | Texto | Enlaces públicos de `.env.local` |
   | `CONTACT_EMAIL` | Texto | Correo de contacto (opcional) |
   | `NEXT_PUBLIC_GA_ID` | Texto | `G-XXXXXXX` (opcional) |
   | `NEXT_PUBLIC_VIRAL_VIEWS_THRESHOLD` | Texto | `5000` (opcional) |
   | `LEGAL_UPDATED_DATE` | Texto | `Diciembre 2026` (opcional) |
   | `NOTION_DATA_SOURCE_ID` | Texto | ID de tu fuente de datos en Notion |
   | `NOTION_API_VERSION` | Texto | `2025-09-03` (opcional) |
   | `NOTION_TOKEN` | **Secreto** | Token de integración de **solo lectura** |

> **`NOTION_SYNC_TOKEN` nunca debe agregarse a Cloudflare ni a GitHub.** Tiene permisos de escritura y solo se usa localmente con `npm run sync:ml -- --write`.

---

## 3. Reconstrucción diaria automática

1. En Cloudflare → tu proyecto → **Settings → Builds → Deploy hooks** → *Create deploy hook* en la rama `main` y copia la URL.
2. En GitHub → **Settings → Secrets and variables → Actions** → *New repository secret*:
   - Nombre: `CLOUDFLARE_DEPLOY_HOOK`
   - Valor: la URL del deploy hook.
3. El workflow [daily-rebuild.yml](../.github/workflows/daily-rebuild.yml) dispara un build todos los días a las **6:00 a. m. (hora de Ciudad de México)** y también permite lanzarlo manualmente desde **Actions → Daily rebuild → Run workflow**.

---

## 4. Dominio propio y endurecimiento en Cloudflare

1. Si tu dominio aún no está en Cloudflare, agrégalo y actualiza los nameservers.
2. En tu proyecto → **Settings → Domains & Routes** → *Add* → **Custom domain** (`tudominio.com` y `www.tudominio.com`).
3. Actualiza `SITE_URL` al dominio final y vuelve a desplegar para que canonicals, sitemap y Open Graph apunten a la URL correcta.
4. Ajustes recomendados del dominio:
   - **SSL/TLS → Overview:** modo **Full (strict)**.
   - **SSL/TLS → Edge Certificates:** *Always Use HTTPS*, *Minimum TLS Version* **1.2**, *Automatic HTTPS Rewrites*.
   - **Security → Bots:** *Bot Fight Mode*.
   - **Security → WAF:** *Managed rules* gratuitas.
   - **DNS → Settings:** *DNSSEC*.
   - Cuenta con **2FA**.

Configuración ya incluida en el proyecto:
- `public/_headers`: HSTS, `X-Frame-Options`, `Content-Security-Policy`, `Referrer-Policy`, `Permissions-Policy` y caché larga para activos estáticos.
- Google Analytics solo se carga tras consentimiento explícito del visitante.
- El workflow diario se ejecuta con `permissions: {}` (sin acceso al código del repo).

---

## 5. Google Analytics y Search Console

- **Google Analytics 4:** crea una propiedad web para tu dominio y coloca el ID `G-XXXXXXX` en `NEXT_PUBLIC_GA_ID`.
- **Search Console:** agrega la propiedad de dominio, verifica con registro TXT en Cloudflare DNS y envía `https://tudominio.com/sitemap.xml`.

---

## 6. Dos integraciones separadas en Notion

- **Lectura (`NOTION_TOKEN`):** solo permiso *Read content*. Se configura en Cloudflare como secreto de build.
- **Sincronización (`NOTION_SYNC_TOKEN`):** permisos *Read content* + *Update content*. Se guarda únicamente en tu `.env.local`.

Si sospechas que un token se expuso, regénéralo inmediatamente en Notion y actualízalo en `.env.local` y Cloudflare.

---

## 7. Flujo diario

| Tarea | Acción |
| --- | --- |
| Actualizar productos o precios a mano | Editar en Notion; se refleja en el siguiente build diario o manual. |
| Sincronizar fotos y precios desde Mercado Libre | `npm run sync:ml` (prueba) y luego `node scripts/sync-from-mercadolibre.mjs --write`. |
| Desplegar cambios de código | `git push` a `main` → Cloudflare publica automáticamente. |
| Revertir un despliegue | Cloudflare → *Deployments* → *Rollback*. |
| Probar el export estático local | `npm run preview` (`next build && wrangler dev`). |
