# stellarinfomatica.com

The public site for Stellar Infomatica: twelve laboratory software products, laid out as a desk: a menu bar, windows, app icons and a dock, with real screens from the running systems.

## Stack

- Next.js 16 (app router), React 19, Tailwind CSS v4, framer-motion
- Static export (`output: "export"`, `trailingSlash: true`); no server runtime, API or database
- Fonts: Geist and Geist Mono for the interface, Barlow for the logo wordmark only, self-hosted at build time through `next/font`

## Develop

```bash
npm install
npm run dev      # http://localhost:3001
npm run lint
npm run build    # writes the static site to out/
```

## Where things live

| Path | What it is |
| --- | --- |
| `lib/products.ts` | The product catalogue: names, frame numbers, groups, summaries, features, provenance and state marks. Edit copy here. |
| `public/shots/`, `lib/shots.ts` | Real screens captured from the running systems, and the registry that maps them to products. Every capture must have names, sample IDs, client codes and money figures blurred before it is added. Never add an unmasked capture. |
| `components/ui/` | Shared primitives: mark and wordmark, buttons, status badge, section heads. |
| `components/desk/` | The desk pieces: `Window`, the app tiles and glyphs, desk icons, the dock and the menu-bar clock. |
| `app/page.tsx` | Home: the desk with the README window, selected systems with their screens, the index of all twelve, principles, roadmap, and the contact window. |
| `lib/site.ts` | Contact address, demo mailto and short product names. |
| `app/products/[slug]/` | One static page per product, generated from the catalogue. |
| `app/clinical/` | BioSentry clinical logic (pathologies, MoM explainer, covariates). |
| `app/privacy`, `app/terms`, `app/disclaimer` | Legal pages for the prenatal software. |
| `PRODUCT.md`, `DESIGN.md` | Product truth and the recorded visual system (Impeccable). |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds and syncs `out/` to Hostinger over FTPS. Treat `main` as production: build locally before pushing.
