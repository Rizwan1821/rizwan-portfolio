export const owner = "Rizwan1821";
export const email = "rizwanabdul8227@gmail.com";
export const linkedin = ""; // Set the verified profile URL before publication.
export const projects = [
  {
    id: "firehothram",
    repo: "firehothram",
    name: "FireHothram",
    tag: "EMBER TRAP / DEFENSIVE SECURITY",
    tone: "ember",
    logo: "firehothram-logo.png",
    stack: ["Python", "Flask", "SQLite"],
    summary:
      "Defensive monitoring, incident correlation and administrator-approved response workflows.",
    problem:
      "Security events become hard to investigate when alerts, decoy interactions and evidence live in separate places.",
    solution:
      "A local defensive monitoring platform combines sensor ingestion, decoy events, rule-based alerts and incident investigation. CHINNU correlates and prioritises alerts; FIREBREAK records administrator decisions.",
    flow: [
      "SPARK / EMBER",
      "FLARE rules",
      "CHINNU correlation",
      "FIREBREAK / ASH",
    ],
    mechanisms: [
      "Scoped sensor tokens and controlled decoys",
      "Administrator-approved defensive actions",
      "Evidence integrity checks and signed snapshots",
      "Backup verification and staged recovery",
    ],
    limitations:
      "Local defensive platform; inventory and infrastructure require real deployment. No independent production-readiness claim. No external live monitoring in this portfolio.",
    walkthrough:
      "Run the analysis and compare lab-01 with lab-02. Look for the sensor that reported a decoy event alongside repeated authentication events.",
    evidence:
      "Repository documentation describes defensive workflows. The sample shows how grouping events can help prioritise a review.",
  },
  {
    id: "rz-guard",
    repo: "rz-guard",
    name: "RZ Guard",
    tag: "STATIC ANALYSIS / REMEDIATION",
    tone: "guard",
    logo: "rz-guard-logo.svg",
    stack: ["Python", "JavaScript", "SQLite"],
    summary:
      "Static source-code assessment with isolated archive scanning and remediation comparison.",
    problem:
      "A disappeared finding is not necessarily fixed: an unreadable or deleted source file can hide the original evidence.",
    solution:
      "Group findings by rule and path and compare revisions, distinguishing genuine remediation from missing scan coverage. Uploaded archives are inspected rather than executed.",
    flow: [
      "Source archive",
      "Isolated scanner",
      "Rule + path grouping",
      "Revision comparison",
    ],
    mechanisms: [
      "Bounded archive inspection",
      "Offline worker isolation on supported Linux",
      "Coverage-aware remediation status",
      "Structured finding exports",
    ],
    limitations:
      "Rule-based detection is not full program analysis. Unsupported syntax, libraries or excluded files can limit coverage. The browser demo is a simplified comparison, not the scanner.",
    walkthrough:
      "Compare app.py with old.py. Both findings disappear, but only one file was scanned again. Check which result stays unverified.",
    evidence:
      "Repository documentation describes synthetic baseline and revision fixtures. This example tracks a finding across two revisions.",
  },
  {
    id: "tracelock",
    repo: "TraceLock",
    name: "TraceLock",
    tag: "LOG INVESTIGATION / EVIDENCE",
    tone: "trace",
    stack: ["Java", "Maven", "SHA-256"],
    summary:
      "Authentication event investigation using time-window detection and hash-linked evidence journals.",
    problem:
      "Failed logins scattered across accounts and time can obscure suspicious authentication patterns.",
    solution:
      "Normalize supported log formats, apply deterministic time-window rules and preserve investigation evidence in a hash-linked journal.",
    flow: [
      "Authentication logs",
      "Normalize events",
      "Window rules",
      "Evidence journal",
    ],
    mechanisms: [
      "Bounded input processing",
      "Multiple authentication patterns",
      "Hash-linked evidence journal",
      "Trusted checkpoint verification",
    ],
    limitations:
      "Shared IP addresses can produce false positives. Trusted checkpoints are necessary to detect journal replacement. No live blocking or remote sign-in actions.",
    walkthrough:
      "Follow Alice’s failed attempts up to minute nine, then count the distinct accounts that share the same IP address.",
    evidence:
      "Repository documentation describes synthetic event fixtures. The browser example implements two time-window rules in JavaScript.",
  },
];
export const otherProjects = [
  { name: "RIZ Network", repo: "riz-network" },
  { name: "R1 Shield", repo: "r1-shield" },
  { name: "RIZ Vault", repo: "riz-vault" },
  { name: "RZ Verify", repo: "rz-verify" },
  { name: "R1 Access", repo: "r1-access" },
  { name: "R1 Box", repo: "r1-box" },
  { name: "RZ404", repo: "rz404" },
  { name: "RIZ Campus", repo: "riz-campus" },
];
export const skills = [
  {
    title: "Defensive security",
    items: [
      "Threat analysis",
      "Security monitoring",
      "Incident response fundamentals",
      "Access control",
    ],
    project: "firehothram",
  },
  {
    title: "Application security",
    items: [
      "Vulnerability assessment",
      "Static source-code assessment",
      "Python",
      "JavaScript",
    ],
    project: "rz-guard",
  },
  {
    title: "Investigation & systems",
    items: [
      "Java",
      "TCP/IP",
      "HTTP",
      "DNS",
      "Wireshark",
      "Linux",
      "SQL",
      "Git",
    ],
    project: "tracelock",
  },
  {
    title: "Digital forensics",
    items: [
      "LiME",
      "DCFLDD",
      "Memory acquisition concepts",
      "Disk imaging concepts",
    ],
    project: null,
  },
];
export const credentials = [
  {
    type: "Internship",
    name: "Synthoquest Private Limited",
    role: "Cybersecurity internship",
    date: "18 May – 3 July 2026",
    detail:
      "APSCHE-collaborative training in network security, ethical hacking fundamentals, vulnerability assessment, threat analysis and incident response.",
  },
  {
    type: "Internship",
    name: "Datavalley India Pvt. Ltd.",
    role: "Cybersecurity internship (online)",
    date: "5 May – 27 June 2026",
    detail:
      "Short-term cybersecurity internship organised in collaboration with APSCHE.",
  },
  {
    type: "Internship",
    name: "Micro Information Technology Services",
    role: "Cloud computing internship",
    date: "One month · 2025",
    detail:
      "Cloud computing internship programme; certificate issued 1 June 2025.",
  },
  {
    type: "Education",
    name: "Swarnandhra College of Engineering and Technology",
    role: "B.Tech · CSE (Cybersecurity)",
    date: "Expected graduation 2027",
    detail: "Computer Networks, Operating Systems, DBMS and Digital Forensics.",
  },
  {
    type: "Certification",
    name: "Embrizon Technologies",
    role: "Cyber Security Project Completion",
    date: "June – August 2025",
    detail: "Cybersecurity project completion certificate.",
  },
  {
    type: "Workshop",
    name: "Mentorly",
    role: "Integrating AI in Web & Application Development",
    date: "",
    detail: "Workshop on integrating AI into web and application development.",
  },
  {
    type: "Workshop",
    name: "Synthoquest",
    role: "Cyber Security Tools",
    date: "",
    detail: "Hands-on workshop on cybersecurity tools.",
  },
];
export const loading = [
  "Retrieving public repository information…",
  "Convincing GitHub to cooperate…",
  "Oka nimisham bro, osthundhi…",
  "Patience is a cybersecurity skill. Apparently.",
];
export const errors = [
  {
    h: "NICE TRY, DETECTIVE.",
    d: "Your investigation has reached a dead end. Even I couldn’t find this page.",
    b: "Return to civilisation",
  },
  {
    h: "INCIDENT #404",
    d: "Threat level: Absolutely harmless. Missing asset: requested page. Nobody needs to call the SOC.",
    b: "Resolve incident",
  },
  {
    h: "I SECURED THE PAGE TOO WELL.",
    d: "Even I can’t find it.",
    b: "Pretend this never happened",
  },
  {
    h: "RATLEDA?",
    d: "Refresh chesina raadhu. Page eh ledhu. 🙂",
    b: "Sare, intiki veldham",
  },
];
