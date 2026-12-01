# Famora Marketing

Famora Marketing is a digital creative studio based in Pakistan, working with brands around the world. This website is built with Next.js, React, Tailwind CSS, GSAP, Lenis, and Framer Motion.

## Getting started

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Production

```bash
npm run build
npm run start
```

Project enquiries use the `FAMORA_CONTACT_WEBHOOK_URL` environment variable when configured. Without it, the form opens an email draft to `hello@famoramarketing.com`.

## Portfolio content

Portfolio content is static and lives in `src/data/portfolio.ts`. Update the `defaultPortfolio` array to add or edit projects, set `featured: true` on the projects that should appear on the homepage, and adjust `profileContent` for Nooh Hamid's profile details. New projects automatically get a page at `/portfolio/[slug]` and are included in the sitemap.
