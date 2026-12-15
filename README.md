# alanqi.space

Alan Qi's personal website, built with Astro and TypeScript and deployed as a
static site on GitHub Pages.

## Local development

```sh
npm install
npm run dev
```

The development server runs at `http://localhost:4321` by default.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run check` | Type-check Astro components and TypeScript |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure

```text
src/components/  Shared interface components
src/data/        Typed site content
src/layouts/     Shared page shell and metadata
src/pages/       File-based routes
src/styles/      Global styling
public/          Images, resume, CNAME, and other static files
```

Edit `src/data/site.ts` to update navigation, social links, projects, posts,
interests, and principles. Page-specific introductory content lives in
`src/pages/`.

## Deployment

Pushing `main` triggers `.github/workflows/deploy.yml`, which builds the Astro
site and deploys it to GitHub Pages. In the repository's Pages settings, the
deployment source must be set to **GitHub Actions**. The custom-domain file is
kept at `public/CNAME`, so the production build continues to use
`alanqi.space`.
