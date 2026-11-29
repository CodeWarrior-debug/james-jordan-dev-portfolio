import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Separate from vite.config.ts so tests run without the TanStack Start plugin.
export default defineConfig({
  plugins: [viteReact()],
  test: { environment: "jsdom", setupFiles: ["src/test/setup.ts"] },
});
