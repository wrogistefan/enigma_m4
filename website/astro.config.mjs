// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site:
    process.env.PUBLIC_SITE_URL ??
    "https://enigma-m4-landing.lukasz-perek.workers.dev",
  output: "static",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "pl", "it", "de", "ja"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
