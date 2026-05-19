import { resolve } from "node:path";
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        publications: resolve(__dirname, "publications.html"),
        people: resolve(__dirname, "people.html"),
        teaching: resolve(__dirname, "teaching.html"),
      },
    },
  },
});
