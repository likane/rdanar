# robindanar.com

Portfolio site for Robin Danar — producer, engineer, management. Built with Vite + TypeScript + Tailwind CSS v4, hosted on GitHub Pages.

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build to dist/
npm run preview   # serve dist/ locally
```

## Editing content

| What | Where |
|---|---|
| Discography (58 releases) | `src/data/discography.ts` — one line per release, display order |
| Bio, history chapters, services, artist wall | `index.html` |
| Colors and fonts | `@theme` block in `src/style.css` |
| Portrait | `public/img/robin-{640,1100}.{webp,jpg}` (4:5 crop) |
| Share preview image | `public/og-image.jpg` (1200×630) |

Open item: the Rockapella record title (marked `TODO(Robin)` in `discography.ts`).

## Deploy

Every push to `main` builds and publishes via `.github/workflows/deploy.yml`. Pull requests build only.

### One-time setup

1. **Repo → Settings → Pages → Build and deployment → Source: "GitHub Actions".**
2. Push to `main` and wait for the workflow. Test the site at `https://likane.github.io/rdanar/` (the build uses relative paths, so it works there too). Send that link to Robin for review before touching DNS.
3. **When ready to go live — Settings → Pages → Custom domain:** `robindanar.com`. (Do this right before the DNS change; once set, the github.io URL redirects to the custom domain.)
4. **DNS at Aplus.net** (my.aplus.net → Domain Management → Domain Manager → DNS): first note/export the existing records, then set:

   | Type | Host | Value |
   |---|---|---|
   | A | @ | 185.199.108.153 |
   | A | @ | 185.199.109.153 |
   | A | @ | 185.199.110.153 |
   | A | @ | 185.199.111.153 |
   | AAAA | @ | 2606:50c0:8000::153 (optional, + 8001/8002/8003) |
   | CNAME | www | likane.github.io |

   Remove any old A/CNAME records for `@` and `www` that point at the current host. Leave MX/TXT records alone.
5. Once the certificate is issued (can take up to an hour after DNS resolves), tick **Enforce HTTPS**.
6. Recommended: verify the domain under your GitHub account (Settings → Pages → Verified domains) to prevent takeover.

Check DNS: `dig robindanar.com +short` and `dig www.robindanar.com +short`.
