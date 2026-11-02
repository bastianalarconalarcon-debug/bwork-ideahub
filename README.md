# BWork · Huawei IdeaHub

Sitio de BWork, partner autorizado Huawei, para vender IdeaHub B3 e IdeaHub Board 3 Pro.

| Carpeta | Qué hay |
|---|---|
| `site/` | El sitio (Next.js, export estático). **Empieza por `site/README.md`.** |
| `.claude/skills/` | Skills de Claude Code del flujo de trabajo (diseño, animación, SEO, deploy). Se cargan solas al abrir el proyecto con Claude Code. |
| `brand/` | Archivos del brand board de BWork. |

## Para empezar

```bash
cd site
npm install
npm run dev      # http://localhost:3000
```

## Lo que no está en Git

- `Assets/`: material original de Huawei (tipografía HarmonyOS Sans, logos, fotos HD extraídas de la guía de decoración de salas). Pesa ~325 MB y se comparte aparte. El sitio no lo necesita para funcionar: lo que usa ya está procesado dentro de `site/` (fuentes en `site/src/fonts/`, texturas en `site/public/assets/`). Solo hace falta para regenerar esas versiones (ver "Regenerar el render" en `site/README.md`).
- `qa/` y `marketing-kit/`: capturas generadas; se rehacen con `npm run qa` y `npm run marketing-kit`.
- Variables y tokens locales (`site/.env.local`, `.vercel/`, `.wrangler/`): cada persona usa los suyos.

## Publicación actual

- Vercel (producción): https://bwork-ideahub-bwork.vercel.app
- Cloudflare: https://bwork-ideahub.kabas0508.workers.dev
