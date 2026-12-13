import { defineConfig } from "cypress";

// Local:    npm run dev (from the client folder), then  npx cypress run
// Deployed: npx cypress run --config baseUrl=https://YOUR-APP.onrender.com
export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: false,
    video: true,
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,
  },
});
