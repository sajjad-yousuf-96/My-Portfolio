# Muhammad Sajjad Yousuf — Portfolio

Premium personal website for an Odoo software engineer, Python developer and business automation specialist. Built as a static Next.js site so it can deploy to free hosting without a running server.

All profile copy, projects, skills and contact links live in **`content/site.ts`**. Update that file instead of rewriting components.

## Requirements

- Node.js 20 or later (22 recommended)
- npm 10+

This project will not run on very old system Node versions (for example Node 10).

## Local setup

```bash
git clone <your-repo-url>
cd my_portfolio_website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build (static export)

```bash
npm run build
```

The static site is written to `out/`. Preview it with any static server:

```bash
npx serve out
```

## Customize your details

Edit `content/site.ts`:

| Field | Purpose |
| --- | --- |
| `name`, `title`, `headline`, `intro` | Hero and metadata |
| `url` | Canonical site URL (required for SEO and Open Graph) |
| `contact.*` | Email, LinkedIn, GitHub, WhatsApp — **replace the placeholders** |
| `portrait.src` | Path under `public/` for your photo |
| `cvPath` | Path to your CV PDF |
| `projects` | Case studies (keep anonymized unless you have permission) |
| `services`, `stack`, `process`, `reasons` | Section content |

Replace files:

- `public/images/portrait.svg` — your professional portrait (`jpg`/`png`/`webp` also work; update `portrait.src`)
- `public/cv.pdf` — your real CV
- `app/icon.svg` — favicon

Update `site.url` to your live domain before sharing the site. Social cards use that URL.

## Contact form

The form is static-hosting friendly.

Default (`content/site.ts` → `contact.form.provider: "mailto"`): submitting opens the visitor’s email client with the message filled in. No API key required.

### Web3Forms (recommended free option)

1. Create a key at [web3forms.com](https://web3forms.com).
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_WEB3FORMS_KEY`.
4. Set `contact.form.provider` to `"web3forms"` in `content/site.ts`.

### Formspree

1. Create a form at [formspree.io](https://formspree.io).
2. Set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (example: `https://formspree.io/f/xxxxxx`).
3. Set `contact.form.provider` to `"formspree"`.

Never commit secrets. `.env.local` is gitignored. Public `NEXT_PUBLIC_` keys are visible in the browser by design; use a form service that is safe for that model.

## GitHub repository

```bash
git init
git add .
git commit -m "Add professional portfolio website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Do not commit `.env.local` or API keys.

## Free deployment

The app uses `output: "export"` in `next.config.ts`, so hosting only needs static files.

### Vercel (simplest)

1. Push the repo to GitHub.
2. Import the project at [vercel.com](https://vercel.com).
3. Framework preset: Next.js. Build command: `npm run build`. Output: `out` is produced automatically by Next export.
4. Add environment variables if you use Web3Forms or Formspree.
5. Deploy.

Connect a domain: Project → Settings → Domains.

### Netlify

1. Import the GitHub repo at [netlify.com](https://netlify.com).
2. Build command: `npm run build`
3. Publish directory: `out`
4. Deploy.

Connect a domain: Site configuration → Domain management.

### Cloudflare Pages

1. Create a project from Git.
2. Build command: `npm run build`
3. Output directory: `out`

### GitHub Pages

GitHub Pages serves the `out` folder. Because this is a Next static export:

1. In `next.config.ts`, if the site is at `https://<user>.github.io/<repo>/`, set:

```ts
const nextConfig = {
  output: "export",
  basePath: "/<repo>",
  images: { unoptimized: true },
};
```

2. Use a GitHub Action to build and publish `out` to `gh-pages`, or upload `out` as the Pages artifact.

For a custom domain on GitHub Pages, skip `basePath` and add a `CNAME` in `public/` or configure the domain in the repository Pages settings.

## Custom domain

1. Buy or use a domain (Namecheap, Cloudflare, Google Domains, etc.).
2. In your host (Vercel / Netlify / Cloudflare):
   - Add the domain.
   - Copy the DNS records they show (usually `A`/`ALIAS` for apex and `CNAME` for `www`).
3. In the domain registrar, create those records.
4. Set `site.url` in `content/site.ts` to `https://your-domain.com`.
5. Redeploy so sitemap, robots and Open Graph URLs match the live domain.

HTTPS is issued automatically by Vercel, Netlify and Cloudflare.

## Project structure

```
app/                 Pages, metadata, favicon, 404
components/          Reusable UI
content/site.ts      Editable content
public/cv.pdf        Replaceable CV
public/images/       Portrait and static assets
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` | Static production export |
| `npm run lint` | ESLint |

## Content rules

Do not invent client names, testimonials, certifications, revenue figures or performance statistics. Keep case studies anonymized until you have permission to disclose them.
