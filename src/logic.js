export const normalizeRoute = (hash, pathname = "/") => {
  const value = hash
    ? hash.replace(/^#\/?/, "")
    : pathname.replace(/^\/+|\/+$/g, "");
  if (!value || value === "home" || value === "splash") return "home";
  return value.replace(/\/$/, "");
};
export function compareFindings(baseline, revision, covered) {
  return baseline.map((f) => ({
    ...f,
    status: revision.some((r) => r.rule === f.rule && r.path === f.path)
      ? "Open"
      : covered.includes(f.path)
        ? "Cleared"
        : "Unverified",
  }));
}
export function detectAuth(events) {
  const findings = [];
  const sorted = events.slice().sort((a, b) => a.minute - b.minute);
  for (const event of sorted) {
    if (event.result === "success") {
      const count = sorted.filter(
        (e) =>
          e.result === "fail" &&
          e.user === event.user &&
          e.minute < event.minute &&
          event.minute - e.minute <= 15,
      ).length;
      if (count >= 3)
        findings.push(
          `Repeated failures before success: ${event.user} (${count})`,
        );
    } else {
      const users = new Set(
        sorted
          .filter(
            (e) =>
              e.result === "fail" &&
              e.ip === event.ip &&
              e.minute <= event.minute &&
              event.minute - e.minute <= 10,
          )
          .map((e) => e.user),
      );
      if (
        users.size >= 4 &&
        !findings.some((f) =>
          f.startsWith("Multiple accounts: " + event.ip + " "),
        )
      )
        findings.push(
          `Multiple accounts: ${event.ip} (${users.size} accounts)`,
        );
    }
  }
  return findings;
}
export const samples = [
  { minute: 1, ip: "192.0.2.10", user: "alice", result: "fail" },
  { minute: 2, ip: "192.0.2.10", user: "bob", result: "fail" },
  { minute: 3, ip: "192.0.2.10", user: "carol", result: "fail" },
  { minute: 4, ip: "192.0.2.10", user: "dave", result: "fail" },
  { minute: 6, ip: "192.0.2.10", user: "alice", result: "fail" },
  { minute: 7, ip: "192.0.2.10", user: "alice", result: "fail" },
  { minute: 9, ip: "192.0.2.10", user: "alice", result: "success" },
];
export function correlate(events) {
  return [...new Set(events.map((e) => e.sensor))].map((sensor) => {
    const group = events.filter((e) => e.sensor === sensor);
    return {
      sensor,
      count: group.length,
      priority:
        group.some((e) => e.kind === "decoy") && group.length >= 3
          ? "Review first"
          : "Review",
    };
  });
}
export const demoEvents = [
  { sensor: "lab-01", kind: "auth" },
  { sensor: "lab-01", kind: "decoy" },
  { sensor: "lab-01", kind: "auth" },
  { sensor: "lab-02", kind: "auth" },
];
export function terminalOutput(input) {
  const values = {
    help: "whoami · projects · resume · hire · clue · sudo · clear · exit",
    whoami: "Rizwan Abdul — curious by default, defensive by design.",
    projects: "FireHothram | RZ Guard | TraceLock",
    resume: "Evidence acquired. Open Resume from the menu.",
    hire: "Excellent decision. Contact Rizwan from the recruiter hub.",
    clue: "Decode this Base64 clue: Uklab05F",
    sudo: "Nice try. Privileges are earned, not requested.",
    exit: "Investigation paused.",
  };
  const key = input.trim().toLowerCase();
  return Object.hasOwn(values, key)
    ? values[key]
    : "Command not found. Even curiosity has syntax.";
}
export function puzzleCorrect(input) {
  return input.trim().toUpperCase() === "RIZONE";
}
