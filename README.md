# me

Personal homepage for [hugo.dev.br](https://hugo.dev.br). Next.js 16 (App Router), React 19 and Tailwind CSS 4, hosted on Vercel.

## Run

```sh
npm ci
npm run dev
```

`npm run build` and `npm run lint` must pass before deploying.

## Content

| What | Where |
|---|---|
| Projects, tags, featured tiles | `content/projects.ts` |
| Stack logos | `content/techs.ts` |
| Work, education, papers, medals, nav links | `content/*.ts` |
| Tech logos, project screenshots | `public/logos/`, `public/projects/` |

The CallAdmin Middleware screenshot is a recreation of its UI with made-up data; the demo frame is a Valve CS2 store screenshot.

## Brewing data

- The "On tap" card (beers on tap, plus a one-line fermenting summary) reads `GET https://brejas.hugo.dev.br/api/batches`, Brejas's saved public batch list. That endpoint never calls Brewfather.
- The page is static and revalidates once a day, so production makes at most one Brejas call per day.
- A failed Brejas fetch fails the build or keeps the previous page on revalidation.
