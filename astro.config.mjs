import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://srcery.sh",
  compressHTML: false,
  vite: {
    plugins: [tailwindcss()],
  },
});
