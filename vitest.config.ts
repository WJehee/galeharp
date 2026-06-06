import { URL, fileURLToPath } from "node:url";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    globals: true,
    environment: "node",
    // Ignore the Nix dev-shell's cached copy of the repo under .direnv,
    // otherwise vitest discovers and tries to run its stale test files.
    exclude: [...configDefaults.exclude, "**/.direnv/**"],
  },
});
