import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import path from "node:path";

export default defineConfig(({ mode }) => {
  // Load .env / .env.local so lib code reading process.env.NEXT_PUBLIC_INSFORGE_*
  // works the same way under Vitest as it does under `next dev`/`next build`.
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));

  return {
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "."),
      },
    },
    test: {
      environment: "jsdom",
      // Data-access modules under lib/ call InsForge's native fetch and don't
      // touch the DOM — run them under Node so undici's AbortSignal matches,
      // instead of jsdom's separate-realm implementation.
      environmentMatchGlobs: [["lib/**", "node"]],
      setupFiles: ["./vitest.setup.ts"],
      globals: true,
    },
  };
});
