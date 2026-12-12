import { build, context } from "esbuild";
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { spawnSync } from "node:child_process";

const serve = process.argv.includes("--serve");
const testing = process.argv.includes("--test");
const options = {
  bundle: true,
  loader: {
    ".js": "jsx", ".svg": "file", ".png": "file", ".pdf": "file",
    ".ttf": "file", ".eot": "file", ".woff": "file", ".woff2": "file",
  },
  define: {
    "process.env.PUBLIC_URL": '""',
    "process.env.NODE_ENV": JSON.stringify(testing ? "test" : "production"),
  },
};

if (testing) {
  const dir = resolve("node_modules/.cache/portfolio");
  const output = resolve(dir, "app.test.cjs");
  await mkdir(dir, { recursive: true });
  await build({ ...options, platform: "node", packages: "external",
    entryPoints: ["src/App.test.js"], outfile: output });
  const result = spawnSync(process.execPath, ["--test", output], { stdio: "inherit" });
  process.exitCode = result.status ?? 1;
} else {
  await rm("build", { recursive: true, force: true });
  await cp("public", "build", { recursive: true });
  const config = {
    ...options, entryPoints: ["src/index.js"], outdir: "build", publicPath: "/",
    assetNames: "assets/[name]-[hash]", entryNames: serve ? "[name]" : "[name]-[hash]",
    minify: true, metafile: true, legalComments: "linked",
  };
  const ctx = await context(config);
  const { metafile } = await ctx.rebuild();
  let html = await readFile("public/index.html", "utf8");
  for (const path of Object.keys(metafile.outputs)) {
    if (/^build\/index(-[\w]+)?\.(css|js)$/.test(path)) {
      const url = path.slice("build".length);
      const tag = path.endsWith(".js") ? '<script defer src="' + url + '"></script>'
        : '<link rel="stylesheet" href="' + url + '">';
      html = html.replace("</head>", tag + "\n  </head>");
    }
  }
  await writeFile("build/index.html", html);
  // Static servers can resolve these routes without an application-wide rewrite.
  for (const route of ["home", "projects", "education", "experience", "contact", "resume", "splash"]) {
    await mkdir("build/" + route, { recursive: true });
    await writeFile("build/" + route + "/index.html", html);
  }
  if (serve) {
    await ctx.watch();
    const { port } = await ctx.serve({ host: process.env.HOST || "127.0.0.1",
      port: Number(process.env.PORT || 3000), servedir: "build", fallback: "build/index.html" });
    console.log("Development server on port", port);
  } else {
    await ctx.dispose();
  }
}
