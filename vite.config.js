import { defineConfig } from "vite";
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { projects } from "./src/data.js";

// Directory entries preserve incoming links even on hosts without SPA rewrites.
const routes = [
  "home",
  "splash",
  "work",
  "projects",
  "about",
  "experience",
  "education",
  "resume",
  "contact",
  "security",
  "privacy",
  ...projects.map((p) => "project/" + p.id),
];
export default defineConfig(({ mode, command }) => ({
  base: mode === "pages" ? "/rizwan-portfolio/" : "/",
  build: { target: "es2022", outDir: "build" },
  plugins: [
    {
      name: "static-entries",
      transformIndexHtml(html) {
        // Vite injects CSS for HMR. The strict policy is for static builds.
        return command === "serve"
          ? html.replace(
              /<meta\s+http-equiv="Content-Security-Policy"[^>]*>/,
              "",
            )
          : html;
      },
      writeBundle({ dir }) {
        const entry = join(dir, "index.html");
        copyFileSync(entry, join(dir, "404.html"));
        for (const route of routes) {
          mkdirSync(join(dir, route), { recursive: true });
          copyFileSync(entry, join(dir, route, "index.html"));
        }
      },
    },
  ],
}));
