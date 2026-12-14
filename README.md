# Maa Girija Live Cold Store website

Next.js 15 (App Router), React, TypeScript, Tailwind CSS 4, Framer Motion.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build

## Before launch
1. Edit `src/lib/site.ts`: name, phone, WhatsApp number, email, address, map, socials, products, figures, reviews.
2. Replace the images in `public/images/` and the logo in `components/layout/Logo.tsx`, `app/icon.svg`.
3. Have the Privacy Policy and Terms checked for your business.
4. Set `isDraft: false` in `site.ts`. Until then search engines are told not to index the site.

## Deploy on GitHub Pages
In the repository, open Settings > Pages and set Source to "GitHub Actions".
Each push to `main` then builds and publishes the site (see `.github/workflows/pages.yml`).

The contact form opens WhatsApp with the visitor's message, so no server is needed.

## Structure
    src/app          pages and metadata routes
    src/components   layout, sections, effects, ui
    src/lib/site.ts  all content
