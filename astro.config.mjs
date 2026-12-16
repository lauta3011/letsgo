import { defineConfig } from "astro/config";

import react from "@astrojs/react";

// https://astro.build/config
import tailwind from "@astrojs/tailwind";

const isGitHubPages = process.env.DEPLOY_TARGET === 'gh-pages';

export default defineConfig({
  integrations: [react(), tailwind()],
  site: isGitHubPages
    ? 'https://lauta3011.github.io'
    : 'https://red-field-0a7ed430f.4.azurestaticapps.net',
  base: isGitHubPages ? '/letsgo/' : '/',
});