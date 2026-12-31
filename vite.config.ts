import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // GitHub Pages serves this repo at /FastMRI/
  base: process.env.FASTMRI_BASE ?? "/FastMRI/",
  plugins: [react()],
  server: { port: 5273 },
  optimizeDeps: {
    include: ["@thegreataxios/webmcp-core", "@thegreataxios/webmcp-react"],
  },
});
