import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite configuration for the portfolio site.
export default defineConfig({
  plugins: [react()],
  // "/" so deep links like /projects load their assets correctly when Express serves the build.
  base: "/",
  server: { proxy: { "/api": "http://localhost:3000", "/auth": "http://localhost:3000" } },
  build: {
    // Performance: put React and React Router in their own "vendor" file,
    // which browsers can cache separately from our own code.
    rollupOptions: {
      output: {
        manualChunks: { vendor: ["react", "react-dom", "react-router-dom"] },
      },
    },
  },
  // Unit tests (Vitest + React Testing Library)
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.js",
    include: ["src/**/*.test.{js,jsx}"],
  },
});
