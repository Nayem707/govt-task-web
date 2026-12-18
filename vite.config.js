import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    css: false,
    globals: false,
  },
  build: {
    // Do not ship source maps to static hosts by default (avoids source disclosure).
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          if (id.includes("motion")) return "motion";
          if (id.includes("@reduxjs") || id.includes("react-redux")) {
            return "redux";
          }
          if (id.includes("react-router")) return "router";
          // Keep @heroicons in route/feature chunks so unused icons stay deferred.
          if (
            id.includes("react-dom") ||
            id.includes("node_modules/react/") ||
            id.includes("node_modules\\react\\")
          ) {
            return "react";
          }
        },
      },
    },
  },
});
