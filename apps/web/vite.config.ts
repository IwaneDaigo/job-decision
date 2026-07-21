import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const sharedPath: string = decodeURIComponent(
  new URL("../../packages/shared/src/index.ts", import.meta.url).pathname
);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@job-decision/shared": sharedPath
    }
  },
  server: {
    port: 5173,
    proxy: {
      "/api": "http://localhost:3001"
    }
  }
});
