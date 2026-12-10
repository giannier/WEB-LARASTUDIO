# LARA Studio & Branding — website

Static site built with Astro 7, React islands, Tailwind CSS v4, Motion, GSAP and Lenis.
Deployed to cPanel through GitHub Actions.

- Plan and design direction: [docs/PLAN.md](docs/PLAN.md)
- Deploy guide: [docs/DEPLOY.md](docs/DEPLOY.md)

## Requirements

Node 24 (`.nvmrc`), npm 11.

## Scripts

| Command | Action |
| --- | --- |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Static build to `dist/` |
| `npm run preview` | Serve the build locally |
| `npm run check` | Type and template diagnostics (`astro check`) |
| `npm run fonts:copy` | Re-copy self-hosted fonts from `@fontsource-variable/*` into `public/fonts` |

## Structure

```
.github/workflows/deploy.yml   build + publish dist/ to the `production` branch
deploy/.cpanel.yml             cPanel deployment tasks (copied into dist/ by CI)
contact-config.example.php     contact endpoint config (real file lives outside public_html)
public/                        .htaccess, fonts/, api/contact.php
src/
  assets/brand/                wordmark and lockup SVG (PROVISIONAL trace, see README there)
  components/ui/               atoms: Button, Label, Rule, Logo
  components/blocks/           organisms (F4+)
  components/motion/           React motion islands (F3+)
  content/work/                case studies (MDX)
  content.config.ts            `work` collection schema
  layouts/BaseLayout.astro
  lib/motion/                  motion tokens + reduced-motion helpers
  pages/                       routes (Spanish at the root; `/en` can be added via Astro i18n)
  styles/tokens.css            design tokens (source of truth) + Tailwind @theme bridge
```

## Content placeholders

Anything marked `PLACEHOLDER` / `placeholder: true` is example content and must be replaced
before launch. `src/lib/work.ts` controls whether placeholder cases are built.
