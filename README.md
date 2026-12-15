# rodrigogomesdev.com

My personal website: experience, projects, skills and education, in Portuguese and English.

**Live:** https://rodrigogomesdev-com.vercel.app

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
