import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizeRoute,
  compareFindings,
  detectAuth,
  samples,
  correlate,
  demoEvents,
  terminalOutput,
  puzzleCorrect,
} from "../src/logic.js";
test("legacy and hash routes", () => {
  assert.equal(normalizeRoute("", "/home"), "home");
  assert.equal(normalizeRoute("#/project/tracelock"), "project/tracelock");
  assert.equal(normalizeRoute("", "/resume"), "resume");
});
test("coverage-aware remediation", () =>
  assert.deepEqual(
    compareFindings(
      [
        { rule: "A", path: "a" },
        { rule: "B", path: "b" },
        { rule: "C", path: "c" },
      ],
      [{ rule: "A", path: "a" }],
      ["a", "b"],
    ).map((x) => x.status),
    ["Open", "Cleared", "Unverified"],
  ));
test("synthetic auth events trigger both rules", () =>
  assert.equal(detectAuth(samples).length, 2));
test("same-minute failures do not qualify as prior failures", () =>
  assert.equal(
    detectAuth(
      [...Array(3)]
        .map(() => ({ minute: 1, ip: "x", user: "u", result: "fail" }))
        .concat({ minute: 1, ip: "x", user: "u", result: "success" }),
    ).length,
    0,
  ));
test("correlation ranks demo events", () =>
  assert.deepEqual(
    correlate(demoEvents).map((x) => x.priority),
    ["Review first", "Review"],
  ));
test("terminal allows only fixed replies", () => {
  assert.match(terminalOutput("whoami"), /Rizwan Abdul/);
  assert.match(terminalOutput("rm -rf /"), /Command not found/);
});
test("puzzle answer", () => {
  assert.equal(puzzleCorrect("rizone"), true);
  assert.equal(puzzleCorrect("wrong"), false);
});
