# Navottara Technologies — landing site

Standalone marketing site for **Navottara Technologies Private Limited**, built in a dark, Apple-inspired product-landing style with an original design and only Navottara's own verified public content.

- **Stack:** React 19 + Vite 7 + TypeScript + Tailwind CSS v4 + React Router 7 + lucide-react
- **Fonts:** self-hosted Plus Jakarta Sans variable (bundled via `@fontsource-variable/plus-jakarta-sans`) — no Google Fonts or third-party requests
- **Hosting:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)
- **Live URL:** https://vijaychandra9154.github.io/navottara-landing/

## Content rules (important)

All content lives in [`src/content.ts`](src/content.ts) and is reused from the verified public site (`Projects/navottara-technologies/src/content/`). Every fact (CIN, incorporation date, registered office, Udyam, email, research areas, project description) is already public and verified.

- **Do not invent** funding, customers, grants, partnerships, team members, prices, phone numbers, specs or claims.
- Anything not yet confirmed (DPIIT, GSTIN, team, socials, phone) is intentionally omitted.
- The public USB-C audio project description must stay high-level — no geometry, drivers, suppliers, measurements, patent or architecture details.
- The site has **no forms, cookies, analytics or tracking**. Contact is `mailto:` only. If that changes, update `src/pages/Legal.tsx`.

## Pages / routes

| Route | Page |
|---|---|
| `/` | Home — hero, at-a-glance, research areas, public project, method, research record, company facts, collaboration CTA |
| `/technology` | Technology & R&D — 4 research areas (anchors `#audio`, `#ai`, `#xr`, `#sustainable`) |
| `/projects` | Public projects list |
| `/projects/usb-c-audio-hardware` | Public project detail |
| `/research` | Research & innovation record (honest empty states) |
| `/updates` | Verified company updates |
| `/about` | About, mission/vision, method, company facts |
| `/company` | Legal & registration information |
| `/contact` | Official email + enquiry types |
| `/privacy`, `/terms` | Legal pages |

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build to dist/
npm run preview    # serve the production build
npm run typecheck
```

## Deployment (GitHub Pages)

Pushing to `main` triggers `.github/workflows/deploy.yml`:

1. `npm ci`
2. `npm run build` with `BASE_PATH=/<repo-name>/` (so assets resolve under the project Pages URL)
3. Copies `dist/index.html` → `dist/404.html` (SPA deep-link fallback) and adds `.nojekyll`
4. Uploads and deploys the artifact to GitHub Pages

Repository Settings → Pages → Source must be **GitHub Actions** (already configured).

### Custom domain later

1. Update `public/robots.txt`, `public/sitemap.xml`, and add `base`/`BASE_PATH` handling if the site moves to a root domain.
2. Add the domain in GitHub Pages settings and a `CNAME` file in `public/`.
