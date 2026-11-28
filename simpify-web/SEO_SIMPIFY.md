Auditá y optimizá el SEO técnico, los metadatos, el rendimiento (Core Web Vitals) y el copy comercial de la landing page de **Simpify** (`https://www.simpify.cr`) para posicionarla en búsquedas de **Costa Rica** (*facturación electrónica Costa Rica, Hacienda v4.4, control SINPE Móvil, punto de venta PYMEs, software para contadores*), manteniendo el diseño limpio y sobrio actual.

---

### 1. Metadatos Completos (`index.html` o `metadata` según el framework)
- Configurá `<html lang="es-CR">` y `<head>` completo:
  - `<title>`: `Simpify | Facturación Electrónica Hacienda v4.4, SINPE Móvil y POS en Costa Rica` (<= 65 caracteres si se acorta o variante limpia orientada a CTR).
  - `<meta name="description">`: descripción clara de 145–155 caracteres enfocada en PYMEs y contadores en Costa Rica (Hacienda v4.4, conciliación SINPE Móvil, POS, reportes D-104 y D-151).
  - `<link rel="canonical" href="https://www.simpify.cr/" />` (respetando que Vercel redirige `simpify.cr` → `www.simpify.cr`).
  - `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />`.
  - Etiquetas geográficas para Costa Rica (`geo.region` = `CR`, `geo.placename` = `San José, Costa Rica`) y `theme-color` con el color primario de Simpify.
- **Open Graph y Twitter Cards (para compartir por WhatsApp, LinkedIn y Facebook):**
  - Configurá `og:type`, `og:locale` (`es_CR`), `og:site_name` (`Simpify`), `og:title`, `og:description`, `og:url` (`https://www.simpify.cr/`), `og:image` (`https://www.simpify.cr/og-image.png`, `1200x630`), `twitter:card` (`summary_large_image`) y tags equivalentes.
  - Generá e incluí una imagen limpia `public/og-image.png` (`1200x630`) con el logo de Simpify, fondo sobrio y el titular principal para que al compartir el link por WhatsApp se vea profesional.
- **Favicons y Manifest:**
  - Asegurá `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` (`180x180`) y `public/site.webmanifest` correctamente enlazados.

---

### 2. Datos Estructurados JSON-LD (`schema.org`)
Inyectá bloques `<script type="application/ld+json">` válidos en el `<head>` para habilitar resultados enriquecidos en Google:
1. **`Organization`**: nombre `Simpify`, URL `https://www.simpify.cr`, logo oficial, país `CR`, descripción y canales de contacto.
2. **`WebSite`**: nombre `Simpify`, URL `https://www.simpify.cr`, idioma `es-CR`.
3. **`SoftwareApplication`**: nombre `Simpify`, `applicationCategory: "BusinessApplication"`, `operatingSystem: "Web, Windows, Android, iOS"`, `areaServed: "CR"`, `inLanguage: "es-CR"`, descripción de módulos (Facturación Electrónica Hacienda v4.4, Conciliación SINPE Móvil, Punto de Venta POS, Suite para Contadores) y `offers` con precios/prueba gratis de 14 días en `CRC` o `USD`.
4. **`FAQPage`**: sincronizado con la sección visible de Preguntas Frecuentes en la página.

---

### 3. Archivos para Bots de Google y Cabeceras HTTP (`vercel.json`)
- Creá **`public/robots.txt`**:
  - Permitir rastreo completo (`User-agent: *`, `Allow: /`) y declarar `Sitemap: https://www.simpify.cr/sitemap.xml`.
- Creá **`public/sitemap.xml`**:
  - Incluir `https://www.simpify.cr/` (y cualquier ruta pública adicional existente) con `lastmod`, `changefreq` y `priority`.
- Creá o actualizá **`vercel.json`** con:
  - Headers de seguridad y confianza: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
  - Reglas de caché inmutable para assets en `/assets/*` (o `/_next/static/*`) y `Cache-Control` apropiado para `sitemap.xml` y `robots.txt`.
  - Si es SPA (Vite + React), agregá `rewrites` seguros sin interceptar `robots.txt`, `sitemap.xml` ni archivos estáticos, y evaluá agregar pre-renderizado estático del HTML en build (ej. `vite-plugin-prerender` / script simple de pre-render o asegurarse de que el contenido crítico y JSON-LD ya vengan en el HTML inicial) para que Googlebot vea el texto inmediato sin depender solo de JS.

---

### 4. Corrección de Copy, Semántica HTML y Contenido SEO de Costa Rica
- **Corrección crítica de marca y keywords:** Reemplazá todas las apariciones de **"Simpe"** por **"SINPE"** o **"SINPE Móvil"** en menú, títulos, tarjetas y texto alternativo.
- **Limpieza del mockup visual del hero:** Reemplazá los nombres ficticios distorsionados (`Colrarda Santo`, `Jusan Smitiz`, `Carlas Dluion`, `Marilia Britan`) por nombres naturales de Costa Rica y unificá los montos del ejemplo en colones (`₡`) coherentes.
- **Estructura semántica estricta:**
  - Un único `<h1>` claro en el hero que integre las búsquedas principales en Costa Rica (SINPE Móvil, Facturación Electrónica v4.4 y POS) sin sonar robótico.
  - Jerarquía limpia `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` y encabezados `<h2>`/`<h3>` bien ordenados sin saltos de nivel.
  - Atributos `alt` descriptivos en todas las imágenes e íconos informativos, `aria-label` en botones de ícono, y `loading="lazy"` + `decoding="async"` en imágenes debajo del primer pantallazo (manteniendo carga prioritaria en el hero para buen LCP).
- **Sección de Preguntas Frecuentes (FAQ) visible y colapsable:**
  - Agregá 6–8 preguntas reales que buscan negocios y contadores en Costa Rica (cumplimiento con Hacienda v4.4, Recibo Electrónico de Pago REP, cómo funciona la prueba gratis de 14 días, conciliación de SINPE Móvil, acceso multi-empresa para contadores, migración de consecutivos desde otro facturador y operación offline del POS) enlazadas con el schema `FAQPage`.
- **Enlaces listos para la plataforma:**
  - Asegurá que los botones principales (*Comenzar ahora*, *Iniciar sesión*, *Prueba gratis*) apunten de forma configurable por variable de entorno (`VITE_APP_URL` / `NEXT_PUBLIC_APP_URL`, con fallback a `https://app.simpify.cr/registro` y `https://app.simpify.cr/login`).

---

### Verificación Final Obligatoria
1. Ejecutá el build de producción (`npm run build`) y verificá **0 errores y 0 advertencias críticas**.
2. Validá que en la carpeta de salida (`dist/` o build final) existan y sean accesibles: `robots.txt`, `sitemap.xml`, `og-image.png`, `site.webmanifest`, todos los `<meta>` de Open Graph/canonical y el JSON-LD válido (sin errores de sintaxis JSON).
3. Verificá que no haya quedado ninguna palabra `"Simpe"` mal escrita en todo el proyecto.