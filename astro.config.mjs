// @ts-nocheck
// Tooling configuration for Astro — Node-side only, not shipped to clients.
// `@tailwindcss/vite` plugin types intermittently mismatch Astro's vite plugin
// signature; we keep this file out of the strict TS pipeline to avoid noise.
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://balance-tracker-landing.vercel.app",
  output: "static",
  compressHTML: true,
  prefetch: {
    prefetchAll: false,
    defaultStrategy: "hover",
  },
  build: {
    inlineStylesheets: "always",
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: "lightningcss",
      // Keeps -webkit-backdrop-filter in minified CSS for Safari below 18
      cssTarget: [
        "chrome111",
        "edge111",
        "firefox114",
        "safari16.4",
        "ios16.4",
      ],
    },
  },
});
