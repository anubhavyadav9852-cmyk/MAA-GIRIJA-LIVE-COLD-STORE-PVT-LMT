# Kuhuri Daa website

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

## Deploy on Vercel
Push to GitHub, import the repository in Vercel, and add the variables from `.env.example`.
The contact form sends email through Resend. Without `RESEND_API_KEY` and `CONTACT_TO_EMAIL`
it tells visitors to use WhatsApp or phone instead. Consider a Vercel firewall rate limit on `/api/contact`.

## Structure
    src/app          pages, metadata routes, contact API
    src/components   layout, sections, effects, ui
    src/lib/site.ts  all content
