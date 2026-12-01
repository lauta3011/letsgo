import { defineConfig } from "astro/config";

import react from "@astrojs/react";

// https://astro.build/config
import tailwind from "@astrojs/tailwind";

const isGitHubPages = process.env.DEPLOY_TARGET === 'gh-pages';

export default defineConfig({
  integrations: [react(), tailwind()],
  site: isGitHubPages
    ? 'https://lauta3011.github.io'
    : 'https://lively-ocean-0e7ae240f.3.azurestaticapps.net',
  base: isGitHubPages ? '/letsgo/' : '/',
});