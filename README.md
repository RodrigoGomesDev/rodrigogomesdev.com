# rodrigogomesdev.com

My personal portfolio: who I am, the stack I work with, selected projects and where I've worked.

**Live:** https://rodrigogomesdev-com.vercel.app

![Preview](public/preview.png)

## Stack

- [Next.js 14](https://nextjs.org/) (Pages Router) and React 18
- Tailwind CSS and Sass modules
- GSAP, Framer Motion and Lottie for animation
- i18next for Portuguese, English and Spanish
- EmailJS for the contact form

## Running locally

Requires Node.js 18+ and Yarn 1.

```sh
yarn install
yarn dev     # http://localhost:3000
yarn build   # production build
yarn lint
```

## Editing content

Almost everything shown on the page lives in [`constants.js`](constants.js):

| Export | What it controls |
|---|---|
| `METADATA` | Page title, description, SEO and social preview |
| `SOCIAL_LINKS` | E-mail, LinkedIn, GitHub, YouTube |
| `SKILLS` | Icons in the Skills section (`public/skills/`) |
| `PROJECTS` | Project cards (images in `public/projects/`, tech icons in `public/projects/tech/`) |
| `WORK_CONTENTS` | Experience tabs, one list per company |

Translations live in `locales/{pt,en,es}/translation.json`.

## Credits

Based on the open-source [portfolio template by Shubh Porwal](https://github.com/shubh73/devfolio), released under the MIT license (see [LICENSE.md](LICENSE.md)).
