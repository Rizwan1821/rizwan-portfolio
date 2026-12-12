import { it, after } from "node:test";
import { JSDOM } from "jsdom";
import assert from "node:assert/strict";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost/projects",
  pretendToBeVisual: true,
});
global.window = dom.window;
global.MessageChannel = dom.window.MessageChannel;
Object.defineProperty(global, "navigator", { value: window.navigator, configurable: true });
global.document = window.document;
after(() => dom.window.close());
for (const key of ["HTMLElement", "Node", "Element", "requestAnimationFrame", "cancelAnimationFrame"]) {
  global[key] = window[key];
}
const React = require("react");
const ReactDOM = require("react-dom");
const App = require("./App").default;

it("renders without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it("lists the nine active projects with commit-specific evidence", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  const cards = div.querySelectorAll("article.repo-card-div");
  const repos = ["firehothram", "TraceLock", "rz-guard", "riz-campus",
    "riz-network", "riz-vault", "rz404", "r1-shield", "rz-verify"];
  assert.deepEqual(Array.from(cards, card => card.querySelector("h3").id), repos);
  for (const card of cards) {
    const root = "https://github.com/Rizwan1821/" + card.querySelector("h3").id;
    const links = Array.from(card.querySelectorAll("a"));
    assert.equal(links.length, 4);
    assert.equal(links[0].href, root);
    for (const link of links) {
      assert.ok(link.getAttribute("aria-label").includes(card.querySelector("h3").textContent));
      assert.equal(link.rel, "noopener noreferrer");
    }
    const revision = links[1].href.split("/")[6];
    assert.match(revision, /^[a-f0-9]{40}$/);
    assert.ok(links[1].href.startsWith(root + "/blob/" + revision + "/"));
    assert.ok(links[2].href.startsWith(root + "/blob/" + revision + "/"));
    assert.ok(links[3].href.startsWith(root + "/pull/"));
  }
  ReactDOM.unmountComponentAtNode(div);
});

it("keeps resume access local with a download fallback", () => {
  window.history.pushState({}, "", "/resume");
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  const pdf = div.querySelector("object").getAttribute("data");
  assert.match(pdf, /^\.\/.*\.pdf$/);
  assert.equal(div.querySelector("a[download]").getAttribute("href"), pdf);
  ReactDOM.unmountComponentAtNode(div);
  window.history.replaceState({}, "", "/projects");
});

it("keeps the three internships distinct from independent projects", () => {
  window.history.pushState({}, "", "/experience");
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  const section = div.querySelector("details");
  assert.equal(section.querySelector("summary").textContent, "Internships");
  assert.deepEqual(Array.from(section.querySelectorAll(".experience-card-company"), el => el.textContent),
    ["Synthoquest Private Limited", "Datavalley India Pvt. Ltd.", "Micro Information Technology Services"]);
  assert.equal(section.querySelectorAll('a[href=""]').length, 0);
  assert.ok(section.textContent.includes("18 May – 3 July 2026"));
  ReactDOM.unmountComponentAtNode(div);
  window.history.replaceState({}, "", "/projects");
});

it("does not describe a past internship as current employment in search metadata", () => {
  const { Helmet } = require("react-helmet");
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  const script = Helmet.peek().scriptTags.find(item => item.type === "application/ld+json");
  const profile = JSON.parse(script.innerHTML);
  assert.equal(profile.name, "Rizwan Abdul");
  assert.deepEqual(profile.sameAs, ["https://github.com/Rizwan1821"]);
  for (const field of ["worksFor", "jobTitle", "email", "telephone", "address"]) {
    assert.equal(field in profile, false);
  }
  ReactDOM.unmountComponentAtNode(div);
});
