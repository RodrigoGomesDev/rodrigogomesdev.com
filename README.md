# rodrigogomesdev.com

My personal website: experience, projects, skills and education, in Portuguese and English.

**Live:** https://rodrigogomesdev-com.vercel.app

![Performance 100](https://img.shields.io/badge/performance-100-2e2e2e) ![Accessibility 100](https://img.shields.io/badge/accessibility-100-2e2e2e) ![Best Practices 100](https://img.shields.io/badge/best_practices-100-2e2e2e) ![SEO 100](https://img.shields.io/badge/SEO-100-2e2e2e)

Lighthouse 13, mobile and desktop, on the production build (`/pt`, `/en` and `/[lang]/projects/tinysql`).

## Stack

Next.js 16 (App Router, static generation) · React 19 · TypeScript · Tailwind CSS 4

## Running locally

```sh
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Editing content

All text lives in [`src/content`](src/content): `pt.ts` and `en.ts` have the same shape (see `types.ts`), so every string exists in both languages. Company logos are in `public/logos`, project images in `public/projects`.

`/` redirects to `/pt` or `/en` based on the browser language (`src/proxy.ts`).

## CV (PDF)

The CV is generated from the same content files, so it never drifts from the site. `src/app/[lang]/cv.pdf/route.ts` renders `src/lib/cv.tsx` with [`@react-pdf/renderer`](https://react-pdf.org) and is prerendered at build time for each locale: [`/pt/cv.pdf`](https://rodrigogomesdev-com.vercel.app/pt/cv.pdf) and [`/en/cv.pdf`](https://rodrigogomesdev-com.vercel.app/en/cv.pdf). Edit `src/content` and the next deploy updates both PDFs.
