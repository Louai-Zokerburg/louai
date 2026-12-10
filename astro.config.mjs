// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import react from "@astrojs/react";

import mdx from "@astrojs/mdx";

import sitemap from "@astrojs/sitemap";

import { pagefind } from "./src/integrations/pagefind";

// https://astro.build/config
export default defineConfig({
  site: 'https://louai.tech',
  integrations: [react(), mdx(), sitemap(), pagefind()],
  markdown: {
    shikiConfig: {
      themes: { light: "github-light", dark: "github-dark" },
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});