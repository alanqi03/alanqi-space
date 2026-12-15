import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://alanqi.space",
  output: "static",
  build: {
    format: "file",
  },
});
