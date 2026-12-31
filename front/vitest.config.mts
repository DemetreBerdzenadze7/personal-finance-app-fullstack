import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: { tsconfigPaths: true },
  test: {
    environment: "jsdom",
    include: ["__tests__/{unit,components}/**/*.test.{ts,tsx}"],
    setupFiles: "./__tests__/setup.ts",
    env: { NEXT_PUBLIC_API_URL: "http://localhost/api" },
    clearMocks: true,
  },
});
