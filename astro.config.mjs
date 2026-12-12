// @ts-check
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// Deployed to GitHub Pages at https://nerution.github.io/gustawchiny/
export default defineConfig({
  site: "https://nerution.github.io",
  base: "/gustawchiny",
  trailingSlash: "always",
  integrations: [react()],
  i18n: {
    locales: ["pl", "en", "zh"],
    defaultLocale: "pl",
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
