// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
    site: "https://chomat.tech",
    // Astro 7 defaults to "jsx", which drops the spaces between inline elements.
    compressHTML: true,
    integrations: [
        mdx(),
        // /cota is an unlisted, noindex waitlist page.
        sitemap({ filter: (page) => !/\/cota\/?$/.test(page) }),
    ],
});
