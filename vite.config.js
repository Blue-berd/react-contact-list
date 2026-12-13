import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this site from a repository subpath; Vercel serves it at its domain root.
  base: process.env.GITHUB_ACTIONS === "true" ? "/react-contact-list/" : "/",
});
