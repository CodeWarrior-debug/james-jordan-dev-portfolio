import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import pkg from "./package.json" with { type: "json" };

// The path the site is served from comes from `homepage` in package.json, so
// moving to a custom domain means changing that one value.
const base = new URL(pkg.homepage).pathname.replace(/\/?$/, "/");

export default defineConfig({
  base,
  server: { port: 3000 },
  plugins: [
    // Prerender to static HTML: GitHub Pages cannot run a server.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    // React's plugin must come after Start's.
    viteReact(),
  ],
});
