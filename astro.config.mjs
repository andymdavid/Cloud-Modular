import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://cloudmodular.com.au",
  output: "static",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  integrations: [
    sitemap({
      // Pages kept out of search: the team's fact review, the cart, and local working pages (zz-)
      filter: (page) => !/\/(review|living\/cart|zz-[^/]*)\/$/.test(new URL(page).pathname),
    }),
  ],
});
