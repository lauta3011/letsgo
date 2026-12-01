# letsgo

Personal portfolio website for Lautaro Rodriguez.

## Tech stack

- [Astro](https://astro.build/) - static site framework
- [React](https://react.dev/) - UI components via `@astrojs/react`
- [Tailwind CSS](https://tailwindcss.com/) - styling via `@astrojs/tailwind`
- [TypeScript](https://www.typescriptlang.org/) - type checking

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production site to `dist/` |
| `npm run preview` | Preview the production build locally |

## Deployment

- **Azure Static Web Apps** - deployed from `main` via `.github/workflows/azure-static-web-apps-lively-ocean-0e7ae240f.yml`
- **GitHub Pages** - deployed from `main` via `.github/workflows/main.yml` (sets `DEPLOY_TARGET=gh-pages` for base path/site config)
