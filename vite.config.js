import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    globals: true,
  },
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("firebase")) return "firebase";
          if (id.includes("recharts") || id.includes("d3-")) {
            return "charts-vendor";
          }
          if (id.includes("lottie")) return "lottie-vendor";
          if (
            id.includes("/react/") ||
            id.includes("/react-dom/") ||
            id.includes("react-router")
          ) {
            return "react-vendor";
          }
          if (
            id.includes("react-icons") ||
            id.includes("sweetalert2") ||
            id.includes("aos") ||
            id.includes("swiper") ||
            id.includes("@react-spring") ||
            id.includes("react-hook-form") ||
            id.includes("@stripe")
          ) {
            return "ui-vendor";
          }
          return undefined;
        },
      },
    },
  },
});
