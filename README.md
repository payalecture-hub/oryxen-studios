# Oryxen Studios — Website

Official website for **Oryxen Studios**: SaaS products, websites, SEO, digital marketing, video shoots, and social media handling for cafés, real estate, jewellers, diamond merchants, and ambitious brands.

Live site: https://s-prod-420b27c8-f082-4196-b659-374cf74ff3d7.freecode.page/

## What's inside

- `public/index.html` — page structure (hero, industries, services, process, portfolio, estimator, testimonials, pricing, FAQ, project brief form)
- `public/styles.css` — all styling
- `public/app.js` — interactivity: particle hero, industry explorer, price estimator, portfolio filters, testimonial carousel, FAQ, brief form
- `wrangler.jsonc` — Cloudflare Worker config for publishing

No build step, no dependencies.

## Run locally

Any static server pointed at `public/`:

```bash
python3 -m http.server 8000 --bind 127.0.0.1 --directory public
# or: npx wrangler dev
```

Then open http://127.0.0.1:8000/

## Publish on GitHub Pages

This repo includes `.github/workflows/pages.yml`, which deploys the `public/` folder automatically on every push to `main`.

1. Create the repo on GitHub and push this project (see below).
2. In GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push to `main` — the site goes live at `https://<username>.github.io/<repo>/`.

## Push this project to GitHub

From this folder (where this README lives):

```bash
git init -b main
git add .
git commit -m "Oryxen Studios website"
git remote add origin https://github.com/<YOUR-USERNAME>/<YOUR-REPO>.git
git push -u origin main
```

Or download the project ZIP here, unzip it, and upload the files to a new repository on github.com via **Add file → Upload files**.

## Notes

- Contact details in `public/index.html` (`hello@oryxen.studio`, `+1 (555) 010-0123`) are placeholders — replace with real details before promoting the site.
- The project brief form saves submissions in the visitor's browser (`localStorage`) and opens their email app to send the brief — it does not post to a server.
