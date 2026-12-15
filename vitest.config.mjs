import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: "./tests/start-database.js",
    setupFiles: "./tests/setup.js",
    fileParallelism: false, // the test files share one database
  },
});
