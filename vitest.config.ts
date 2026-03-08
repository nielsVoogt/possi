import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    // setupFiles: "./test/setup.ts", // optional
    include: ["**/*.test.jsx", "**/*.test.tsx"], // specify test file patterns
  },
});
