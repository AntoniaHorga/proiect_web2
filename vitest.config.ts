import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import { defineConfig } from "vitest/config";

export default defineConfig(({ mode }) => ({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    // Local runs read DATABASE_URL from .env; in CI it comes from the job environment.
    env: { ...loadEnv(mode, process.cwd(), ""), ...process.env },
  },
}));
