// Runs against dist/, what npm ships (the `test` script builds first).
import { defineConfig } from "vite-plus";

export default defineConfig({
  test: { include: ["test/**/*.test.ts"], environment: "jsdom" },
});
