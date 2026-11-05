# BWork · Huawei IdeaHub

Sitio de BWork, partner autorizado Huawei, para vender IdeaHub B3 e IdeaHub Board 3 Pro.
Next.js 16 con export estático: `npm run build` genera la carpeta `out/`, que se sube a cualquier hosting.

```bash
npm install
npm run dev          # desarrollo en http://localhost:3000
npm run build        # genera out/ (sitio estático listo para publicar)
npm run preview      # sirve out/ en http://localhost:4321, tal como quedará publicado
```

Antes de publicar, revisa la lista **Pendientes** al final.

---

## Dónde se cambia cada cosa

| Qué | Archivo |
|---|---|
| Nombre de la marca, sello de partner, correo, teléfono, WhatsApp, redes | `src/config/site.ts` |
| Todos los textos del sitio (eslogan, capítulos, FAQ, formulario…) | `src/i18n/es.ts` |
| Productos, tamaños, especificaciones, comparador, precio referencial | `src/data/products.json` |
| Partners y su cobertura (país/ciudad) | `src/data/partners.json` |
| Landings de campaña | `src/data/campaigns.json` |
| Clientes y testimonios (solo reales; vacío = la sección no aparece) | `src/data/social-proof.json` |
| Colores y tipografía | `src/app/globals.css` (bloque `@theme`) |
| Logo BWork | `src/components/brand/Logo.tsx` y `src/app/icon.svg` |
| Variables de entorno (tracking, CRM, Shopify, modo del hero) | `.env.local` (copia `.env.example`) |

Un valor vacío en `site.ts` oculta el botón o enlace correspondiente. Por ejemplo, sin número de WhatsApp no aparece el botón "Hablar por WhatsApp".

### Cambiar el nombre de la marca

`SITE_NAME` en `src/config/site.ts`. El logotipo, el título, el footer y el schema lo toman de ahí. Si cambia también el símbolo, edita `Logo.tsx` e `icon.svg`.

### Productos y especificaciones

`src/data/products.json` sale de las fichas oficiales (B3: abril 2024; Board 3 Pro: octubre 2024), que también están publicadas en `public/datasheets/`. Lo que no está en las fichas quedó como `TODO_VERIFICAR` o `null`:

- `price_reference: null` oculta el precio. Pon un número para mostrarlo.
- `partner_skus`: el SKU de cada partner.
- `shopify_variant_ids` y `stripe_payment_link`: solo si activas esos modos.

### Partners y asignación de leads

Cada cotización se asigna así: primero el partner que cubre **país + ciudad** exactos, después el que cubre el país completo (`"cities": ["*"]`) y al final `defaultPartner`. Para agregar un partner, copia el bloque de BWork en `partners.json`.

Cada partner tiene automáticamente su landing co-brandeada en `/p/<slug>/` (por ejemplo `/p/bwork/`). Los leads de esa URL siempre van a ese partner. Si un partner tiene `webhookUrl` propio (su CRM), sus leads van ahí.

### Campañas

Cada entrada de `campaigns.json` crea `/c/<slug>/` con su propio eslogan, bajada, botón e imagen para compartir. El slug viaja con el lead, junto a los UTM.

---

## Conectar el CRM (envío de cotizaciones)

El sitio es estático: el formulario envía desde el navegador. En `.env.local`:

| Destino | Configuración |
|---|---|
| Zapier, Make, n8n o cualquier webhook | `NEXT_PUBLIC_LEAD_ADAPTER=webhook` y `NEXT_PUBLIC_LEAD_WEBHOOK_URL=https://…` (recibe un JSON) |
| HubSpot | `NEXT_PUBLIC_LEAD_ADAPTER=hubspot`, `NEXT_PUBLIC_HUBSPOT_PORTAL_ID`, `NEXT_PUBLIC_HUBSPOT_FORM_ID`. Crea en HubSpot un formulario con los campos `firstname, lastname, email, phone, company, jobtitle, country, city, message, utm_source, utm_campaign, partner_asignado` |
| Google Sheets | `NEXT_PUBLIC_LEAD_ADAPTER=sheets` y la URL de un Apps Script publicado como app web (`doPost(e)` → `JSON.parse(e.postData.contents)`) |
| Sin nada configurado | Se abre el correo del partner (o `site.contact.email`) con la cotización escrita |

**Importante:** todo lo que empieza con `NEXT_PUBLIC_` queda visible en el sitio publicado. Usa webhooks que solo reciban leads; nunca pongas una API key con permisos de lectura.

El JSON enviado incluye los datos del formulario, los equipos de la lista de cotización, el partner asignado, la página, la campaña y la atribución (`first` y `last` con `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`, landing y referrer).

El adaptador está en `src/lib/leads.ts` por si necesitas otro formato.

---

## Tracking y cookies

IDs en `.env.local`. Los píxeles **solo se cargan si el visitante acepta cookies** en el banner, que solo aparece si hay al menos un ID configurado.

```
NEXT_PUBLIC_GTM_ID  NEXT_PUBLIC_GA4_ID  NEXT_PUBLIC_META_PIXEL_ID
NEXT_PUBLIC_LINKEDIN_PARTNER_ID  NEXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID  NEXT_PUBLIC_TIKTOK_PIXEL_ID
```

Eventos (siempre a `dataLayer`, y a cada píxel con consentimiento): `view_item`, `add_to_quote`, `generate_lead`, `click_whatsapp`, `click_demo` y `scroll_sequence_complete`. En Meta y TikTok se traducen a sus eventos estándar (`ViewContent`, `AddToCart`, `Lead` / `SubmitForm`, `Contact`).

---

## El render del hero

El hero es una secuencia de imágenes dibujada en un `<canvas>` según el scroll:

- 240 frames de escritorio (1920×1080) en `public/sequence/desktop/`
- 150 frames de móvil (900×1350) en `public/sequence/mobile/`
- `poster.webp` para quien tiene activado "reducir movimiento"

Los frames salen de una escena 3D del **IdeaHub B3 con sus fotos oficiales**: la vista frontal y la trasera de la *Conference Room Decoration Guide* de Huawei (pág. 24) van en las caras del equipo. Por eso puede girar y mostrar los puertos de atrás.

### Regenerar el render

```bash
# 1. Extraer las fotos HD del PDF (una vez): quedan en ../Assets/pdf-guia/
node scripts/extract-pdf-images.mjs "<ruta a la guía>.pdf" ../Assets/pdf-guia 24,25,26,27,31,32,33,34
# 2. Preparar las texturas (frente, trasera y medidas de pantalla y cámara)
node scripts/render-textures.mjs
# 3. Generar la secuencia sobre el fondo perla del hero
npm run frames -- --bg=f6f5f2
```

Para revisar la escena rápido sin generar todo: `node scripts/generate-frames.mjs --preview=../preview`.

**Fluidez:** el progreso del scroll pasa por un spring sin rebote (`useSpring` en `HeroScroll.tsx`) y el canvas mezcla los dos frames vecinos según la fracción (`SequenceStage.tsx`). Así un toque de rueda se reparte en ~36 cuadros de pantalla en vez de saltar de golpe.

- Si cambias el color de fondo del hero en `globals.css`, vuelve a generar con ese color en `--bg`.
- Si algún día tienes el modelo 3D oficial, déjalo en `public/models/ideahub.glb` (en metros) y `npm run frames` lo usa en lugar de las fotos.

La coreografía (cámara, encendido, pizarra, giro a la trasera) está en `src/lib/scene/ideahub-scene.js`, función `photoKeys`. Las ventanas en que aparece cada texto están en `src/components/hero/sequence-config.ts`; ahí también `INVERSE_CHAPTER` marca el capítulo con texto claro (el acercamiento a la cámara). Si cambias la cantidad de frames, actualiza `count` en ese mismo archivo.

### Regenerar desde un video de producto

```bash
mkdir public/sequence/desktop
ffmpeg -i video.mp4 -vf "fps=30,scale=1600:-2" -c:v libwebp -quality 74 public/sequence/desktop/ideahub_%04d.webp
```

Repite con `scale=720:-2` (y recorte vertical si quieres) para `mobile/`. Después ajusta `count` en `sequence-config.ts`.

### Modos alternativos

`NEXT_PUBLIC_HERO_MODE` en `.env.local`:

- `sequence` (por defecto): el más fluido y liviano.
- `three`: escena 3D en tiempo real con React Three Fiber. Usa la misma escena; three.js solo se descarga en este modo.
- `video`: un MP4 cuyo `currentTime` sigue al scroll. Usa `NEXT_PUBLIC_HERO_VIDEO` (por defecto `/sequence/hero.mp4`). Expórtalo con keyframes frecuentes para que el scroll no salte:

  ```bash
  ffmpeg -i video.mp4 -c:v libx264 -g 5 -crf 22 -an public/sequence/hero.mp4
  ```

---

## Precios y pagos con Mercado Pago

**Precios.** Los costos de distribuidor (USD) están en `src/data/pricing.json`, junto al dólar, el margen, el IVA y el redondeo. El precio se calcula al compilar (`src/lib/pricing.ts`) y en el servidor de pagos; nunca llega al navegador. Hay dos precios por bundle:

- **Transferencia:** costo × (1 + margen) × 1,19 × dólar, redondeado hacia arriba.
- **Tarjeta (Mercado Pago):** transferencia × (1 + `payment.cardSurcharge`). Ese recargo cubre la comisión de Mercado Pago y las cuotas sin interés, que paga el vendedor. **Hoy es 8 % provisorio:** ajústalo al costo real de tu cuenta.

**Cómo funciona el pago.** `worker/index.ts` atiende `/api/*` en Cloudflare; el resto del sitio sigue siendo estático.

- `POST /api/checkout` recalcula los precios, crea la preferencia de Checkout Pro (hasta `payment.maxInstallments` cuotas) y devuelve la URL de pago.
- Mercado Pago devuelve al cliente a `/pedido/` (aprobado, pendiente o rechazado).
- `POST /api/mp/webhook` recibe los avisos de pago y los deja en los logs del worker (Cloudflare › Workers › bwork-ideahub › Logs).

**Activar los cobros (una vez):**

1. En tu cuenta de Mercado Pago (vendedor), crea una aplicación en *Tus integraciones* y copia el **Access Token**.
2. En el panel de Mercado Pago, activa las **cuotas sin interés** para tu cuenta (el costo lo pagas tú: ajusta `cardSurcharge`).
3. Guarda la clave como secreto en Cloudflare (no va en el repositorio):
   ```bash
   npx wrangler secret put MP_ACCESS_TOKEN
   ```
   Prueba primero con credenciales de prueba y luego cambia a las de producción con el mismo comando.
4. Opcional: `npx wrangler secret put SITE_URL` con el dominio definitivo, para los retornos de pago.

Sin `MP_ACCESS_TOKEN`, el botón de Mercado Pago avisa que no está disponible y ofrece pagar por transferencia.

Para probar el worker en tu computador: crea `site/.dev.vars` (ignorado por Git) con `MP_ACCESS_TOKEN=...` y corre `npm run build && npx wrangler dev`.

## Shopify o Stripe (opcional)

El flujo principal es cotización (`NEXT_PUBLIC_COMMERCE=quote`): los equipos se agregan a una lista que viaja con el formulario.

**Shopify (headless):**

1. En Shopify, crea un canal de Headless o una app con Storefront API y copia el token público.
2. En `.env.local`: `NEXT_PUBLIC_COMMERCE=shopify`, `NEXT_PUBLIC_SHOPIFY_DOMAIN=tu-tienda.myshopify.com`, `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN=…`
3. En `products.json`, por producto: `"shopify_variant_ids": { "65": "gid://shopify/ProductVariant/…", "75": "…", "86": "…" }`.

El botón pasa a "Agregar al carro" y lleva al checkout de Shopify; el diseño no cambia. Si faltan credenciales, el sitio vuelve solo a modo cotización.

**Stripe:** `NEXT_PUBLIC_COMMERCE=stripe` y un `stripe_payment_link` por producto en `products.json`. Sirve para accesorios o reservas de demo.

El código está en `src/lib/commerce/`.

---

## Publicar en otra plataforma

`npm run build` genera `out/`, un sitio 100 % estático:

**Publicación actual: Cloudflare** (Workers con assets estáticos, la versión actual de Cloudflare Pages), en https://bwork-ideahub.kabas0508.workers.dev. La configuración está en `wrangler.jsonc`.

**Automática:** el repositorio de GitHub está conectado a Cloudflare. Cada cambio que se sube a `main` se compila (`npm run build` dentro de `site/`) y se publica solo (`npx wrangler deploy`). El estado de cada build se ve en el panel de Cloudflare, en *Workers & Pages › bwork-ideahub › Deployments*.

**A mano** (si hiciera falta publicar sin pasar por GitHub):

```bash
npx wrangler login     # una vez por computador
npm run deploy         # compila y sube out/
```

| Plataforma | Cómo |
|---|---|
| Cloudflare | `npm run deploy` (usa `wrangler.jsonc`) |
| Netlify | Build command `npm run build`, publish directory `site/out` |
| Cloudflare Pages | Build `npm run build`, output `out` |
| S3, hosting del partner, cPanel | Sube el contenido de `out/` tal cual |

Define `NEXT_PUBLIC_SITE_URL` con el dominio final **antes** de compilar: lo usan las imágenes para compartir, el sitemap y el schema.

### Incrustar secciones en otras plataformas

Versiones livianas, sin nav ni footer, para iframe (HubSpot, WordPress del partner, etc.):

```html
<iframe src="https://tu-dominio.cl/embed/cotizar/" style="width:100%;height:1400px;border:0"></iframe>
<iframe src="https://tu-dominio.cl/embed/hero/" style="width:100%;height:100vh;border:0"></iframe>
```

Los eventos de tracking se envían también a la página contenedora con `postMessage({ source: "bwork", event, params })`. Las rutas `/embed/` no se indexan en Google.

---

## Kit de marketing

```bash
npm run build
npm run preview          # en otra terminal
npm run marketing-kit
```

Deja en `../marketing-kit/` (fuera de `site/`, no se publica):

- Capturas de cada sección en `1x1`, `4x5`, `9x16` y `16x9`.
- `video/hero-scroll-16x9.webm` y `hero-scroll-9x16.webm`: el recorrido del hero.

LinkedIn e Instagram piden MP4. Para convertir:

```bash
ffmpeg -i hero-scroll-16x9.webm -c:v libx264 -pix_fmt yuv420p -crf 20 hero-scroll-16x9.mp4
```

`npm run qa` deja en `../qa/` las capturas de control (hero en varios momentos, modelos, comparador y formulario, en escritorio y móvil) y lista los errores de consola.

---

## Otros scripts

| Script | Para qué |
|---|---|
| `npm run fonts` | Recorta HarmonyOS Sans a latín y la exporta a woff2 (desde `../Assets/extracted/…`) |
| `npm run datasheet-images` | Recorta fotos desde los PDF (hoy solo se usan para aula y espacio abierto) |
| `node scripts/official-images.mjs` | Prepara las imágenes oficiales: tarjetas de producto (fotos HD de `../Assets/pdf-guia/`), directorio y sala de reuniones. Corre después de `datasheet-images` si usas los dos |
| `node scripts/extract-pdf-images.mjs` | Extrae fotos HD de un PDF (ver "Regenerar el render") |
| `node scripts/render-textures.mjs` | Prepara las texturas del render desde las fotos del B3 |

---

## Pendientes antes de publicar

- [ ] `/review-animations`: gate de la fase 5 del repo. Es manual, hay que ejecutarlo desde Claude Code.
- [ ] `src/config/site.ts` y `partners.json`: hoy usan un correo personal provisorio. Falta teléfono, WhatsApp, agenda de demos, redes y ciudades de cobertura.
- [ ] Configurar un destino para los leads (webhook, HubSpot o Sheets). Mientras tanto, la cotización se abre como correo dirigido al correo provisorio.
- [ ] `NEXT_PUBLIC_SITE_URL` con el dominio final. Sin él, el sitio sale con `noindex` (vista previa) para no indexar canónicos rotos.
- [ ] Precios, SKU y garantía (`TODO_VERIFICAR` en `products.json`).
- [ ] Revisión legal de `src/app/privacidad/page.tsx`.
- [ ] Opcional: si llega el modelo 3D oficial (`public/models/ideahub.glb`), regenerar el render con él.
