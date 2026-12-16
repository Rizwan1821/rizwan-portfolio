import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { projects } from "../src/data.js";
const base = process.argv[2];
assert.ok(base === "/" || base === "/rizwan-portfolio/");
const read = (path) => readFileSync("build/" + path);
const html = read("index.html").toString();
assert.match(html, /Content-Security-Policy/);
assert.doesNotMatch(html, /noindex|unsafe-eval|unsafe-inline|localhost/);
for (const [, url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  assert.ok(url.startsWith(base + "assets/"), url);
  assert.ok(read(url.slice(base.length)).length > 0);
}
for (const file of readdirSync("public/assets")) {
  assert.deepEqual(
    read("assets/" + file),
    readFileSync("public/assets/" + file),
  );
}
for (const name of ["brunson", "signaturex"]) {
  const file = readdirSync("build/assets").find(
    (f) => f.startsWith(name + "-") && f.endsWith(".ttf"),
  );
  assert.ok(file && html.includes(base + "assets/" + file), name);
  assert.deepEqual(
    read("assets/" + file),
    readFileSync("src/local-fonts/" + name + ".ttf"),
  );
}
for (const route of [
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
]) {
  assert.equal(read(route + "/index.html").toString(), html);
}
assert.equal(read("404.html").toString(), html);
console.log(
  "Static entries, policy, paths, original assets and preloaded font bytes passed for",
  base,
);
