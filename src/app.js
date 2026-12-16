import {
  owner,
  email,
  linkedin,
  projects,
  otherProjects,
  skills,
  credentials,
  loading,
  errors,
} from "./data.js";
import {
  normalizeRoute,
  compareFindings,
  detectAuth,
  samples,
  correlate,
  demoEvents,
  terminalOutput,
  puzzleCorrect,
} from "./logic.js";
export function createApp(React, base) {
  const h = React.createElement,
    asset = (name) => base + "assets/" + name,
    url = (repo) => `https://github.com/${owner}/${repo}`;
  const effectiveTheme = (state, media) =>
    state.theme === "system" ? (media.matches ? "dark" : "light") : state.theme;
  const brandIcon = (theme) =>
    asset(
      theme === "dark"
        ? "riz-one-structured-white.svg"
        : "riz-one-structured-black.svg",
    );
  const brandWordmark = (theme) =>
    asset(
      theme === "dark"
        ? "riz-one-horizontal-white.svg"
        : "riz-one-horizontal-red-accent.svg",
    );
  const get = (key, def) => {
      try {
        return JSON.parse(localStorage.getItem(key)) ?? def;
      } catch {
        return def;
      }
    },
    put = (key, value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch {}
    };
  const link = (to, label, cls = "text-link", extra = {}) =>
    h(
      "a",
      {
        href: "#/" + to,

        className: cls,
        ...extra,
      },
      label,
    );
  const ext = (href, label, cls = "text-link") =>
    h(
      "a",
      { href, target: "_blank", rel: "noopener noreferrer", className: cls },
      label,
    );
  const button = (label, fn, cls = "button", extra = {}) =>
    h(
      "button",
      { type: "button", onClick: fn, className: cls, ...extra },
      label,
    );
  const kicker = (s) => h("p", { className: "kicker" }, s),
    heading = (s) => h("h2", { className: "display section-heading" }, s),
    note = (s) => h("p", { className: "note" }, s);
  const section = (id, children, cls = "") =>
    h(
      "section",
      { id, className: "section " + cls },
      React.Children.toArray(children),
    );
  const signature = () => h("span", { className: "signature" }, "Rizwan Abdul");
  const initialRoute = () => {
    const path = location.pathname.startsWith(base)
      ? location.pathname.slice(base.length)
      : location.pathname;
    return normalizeRoute(
      location.hash,
      path.replace(/(?:^|\/)index[.]html$/, ""),
    );
  };
  const reduce = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return class App extends React.Component {
    constructor(p) {
      super(p);
      const theme = get("r1-theme", "light");
      const counters = get("r1-local-metrics", {});
      this.state = {
        route: initialRoute(),
        theme: ["light", "dark", "system"].includes(theme) ? theme : "light",
        splash: !reduce(),
        menu: false,
        notice: "",
        terminal: false,
        cmd: "",
        identity: false,
        history: [{ text: "RIZ-ONE / guest session. Type help.", kind: "out" }],
        puzzle: false,
        answer: "",
        solved: false,
        demo: null,
        metadata: {},
        err: Math.floor(Math.random() * 4),
        filter: "All",
        metrics: Object.fromEntries(
          Object.entries(counters)
            .filter(([, value]) => Number.isSafeInteger(value) && value >= 0)
            .slice(0, 100),
        ),
        pdf: false,
      };
      this.routeChanged = this.routeChanged.bind(this);
      this.keyDown = this.keyDown.bind(this);
      this.media = window.matchMedia("(prefers-color-scheme: dark)");
      this.applyTheme = this.applyTheme.bind(this);
      this.syncSystem = () => {
        if (this.state.theme === "system") {
          this.applyTheme();
          this.forceUpdate();
        }
      };
    }
    componentDidMount() {
      this.applyTheme();
      this.media.addEventListener?.("change", this.syncSystem);
      window.addEventListener("hashchange", this.routeChanged);
      window.addEventListener("keydown", this.keyDown);
      this.splashTimer = setTimeout(
        () => this.setState({ splash: false }),
        2600,
      );
      this.updateTitle();
      this.count(
        "page:" +
          (projects.some((p) => this.state.route === "project/" + p.id) ||
          [
            "home",
            "projects",
            "work",
            "about",
            "experience",
            "education",
            "resume",
            "contact",
            "security",
            "privacy",
          ].includes(this.state.route)
            ? this.state.route
            : "404"),
      );
      if (this.state.route.startsWith("project/"))
        this.refresh(this.state.route.split("/")[1]);
    }
    componentWillUnmount() {
      clearTimeout(this.splashTimer);
      clearTimeout(this.noticeTimer);
      this.media.removeEventListener?.("change", this.syncSystem);
      window.removeEventListener("hashchange", this.routeChanged);
      window.removeEventListener("keydown", this.keyDown);
    }
    applyTheme() {
      document.documentElement.dataset.theme =
        this.state.theme === "system"
          ? this.media.matches
            ? "dark"
            : "light"
          : this.state.theme;
    }
    changeTheme(theme) {
      this.setState({ theme }, () => {
        put("r1-theme", theme);
        this.applyTheme();
        this.toast(
          theme === "dark"
            ? "Welcome to the dark side. We have better contrast."
            : theme === "light"
              ? "Back to the light."
              : "Following your system.",
        );
      });
    }
    updateTitle() {
      const p = projects.find((p) => this.state.route === "project/" + p.id);
      document.title = p ? `${p.name} | Rizwan Abdul` : "Rizwan Abdul";
      document
        .querySelector('meta[name="description"]')
        ?.setAttribute(
          "content",
          p
            ? p.summary
            : "Beyond Code. Towards Security. Explore Rizwan Abdul’s engineering journey and selected work.",
        );
      document
        .querySelector('meta[property="og:title"]')
        ?.setAttribute("content", document.title);
    }
    routeChanged() {
      const route = initialRoute();
      this.setState(
        {
          route,
          menu: false,
          terminal: false,
          puzzle: false,
          demo: null,
          pdf: false,
          err: (this.state.err + 1) % 4,
        },
        () => {
          this.updateTitle();
          this.count(
            "page:" +
              ((route.startsWith("project/") &&
                projects.some((p) => route === "project/" + p.id)) ||
              [
                "home",
                "projects",
                "work",
                "about",
                "experience",
                "education",
                "resume",
                "contact",
                "security",
                "privacy",
              ].includes(route)
                ? route
                : "404"),
          );
          window.scrollTo(0, 0);
          document.getElementById("main")?.focus({ preventScroll: true });
          if (route.startsWith("project/")) this.refresh(route.split("/")[1]);
        },
      );
    }
    count(key) {
      const safe = String(key).slice(0, 100);
      this.setState((s) => {
        const m = { ...s.metrics };
        if (Object.keys(m).length >= 100 && !Object.hasOwn(m, safe)) return {};
        m[safe] = (m[safe] || 0) + 1;
        put("r1-local-metrics", m);
        return { metrics: m };
      });
    }
    toast(notice) {
      clearTimeout(this.noticeTimer);
      this.setState({ notice });
      this.noticeTimer = setTimeout(() => this.setState({ notice: "" }), 3200);
    }
    skip() {
      clearTimeout(this.splashTimer);
      this.setState({ splash: false });
    }
    keyDown(e) {
      if (this.state.splash && e.key === "Escape") this.skip();
      if (e.key === "Escape")
        this.setState({ menu: false, terminal: false, puzzle: false });
      if (e.altKey && e.shiftKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        this.openTerminal();
      }
    }
    openTerminal() {
      this.setState({ terminal: true, puzzle: false, identity: false }, () =>
        document.getElementById("terminal-command")?.focus(),
      );
    }
    async refresh(id, force = false) {
      const p = projects.find((p) => p.id === id);
      if (!p) return;
      const stored = get("r1-repo-" + id, null);
      const cached =
        stored &&
        Number.isFinite(stored.fetched) &&
        ["branch", "language", "updated"].every(
          (key) => typeof stored[key] === "string",
        )
          ? stored
          : null;
      if (cached && !force && Date.now() - cached.fetched < 3600000) {
        this.setState((s) => ({ metadata: { ...s.metadata, [id]: cached } }));
        return;
      }
      this.setState((s) => ({
        metadata: {
          ...s.metadata,
          [id]: {
            ...cached,
            status: "loading",
            message: loading[Math.floor(Math.random() * loading.length)],
          },
        },
      }));
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        let response;
        try {
          response = await fetch(
            `https://api.github.com/repos/${owner}/${p.repo}`,
            {
              signal: controller.signal,
              credentials: "omit",
              referrerPolicy: "no-referrer",
            },
          );
        } finally {
          clearTimeout(timeout);
        }
        if (!response.ok) throw Error("Unavailable");
        const d = await response.json();
        const result = {
          status: "ok",
          language:
            typeof d.language === "string" ? d.language : "Not reported",
          updated:
            typeof d.pushed_at === "string" ? d.pushed_at : "Not reported",
          branch:
            typeof d.default_branch === "string"
              ? d.default_branch
              : "Not reported",
          fetched: Date.now(),
        };
        put("r1-repo-" + id, result);
        this.setState((s) => ({ metadata: { ...s.metadata, [id]: result } }));
      } catch {
        this.setState((s) => ({
          metadata: {
            ...s.metadata,
            [id]: cached
              ? { ...cached, status: "stale" }
              : { status: "offline" },
          },
        }));
      }
    }
    download() {
      this.count("resume-download-click");
      this.toast("Evidence acquired.");
    }
    cvButton() {
      return h(
        "a",
        {
          className: "button",
          href: asset("resume.pdf"),
          download: "Rizwan_Abdul_Resume.pdf",
          onClick: () => this.download(),
        },
        "Download CV ↓",
      );
    }
    async copyEmail() {
      try {
        await navigator.clipboard.writeText(email);
        this.toast("Contact intelligence acquired.");
      } catch {
        this.toast("Copy manually: " + email);
      }
    }
    runTerminal(e) {
      e.preventDefault();
      const cmd = this.state.cmd.trim().slice(0, 120);
      if (!cmd) return;
      if (cmd.toLowerCase() === "clear") {
        this.setState({ history: [], cmd: "", identity: false });
        return;
      }
      if (cmd.toLowerCase() === "exit") {
        this.setState({ terminal: false, cmd: "" });
        return;
      }
      this.setState((s) => ({
        history: [
          ...s.history,
          { text: "guest@riz-one:~$ " + cmd, kind: "in" },
          { text: terminalOutput(cmd), kind: "out" },
        ].slice(-60),
        cmd: "",
        identity: s.identity || cmd.toLowerCase() === "whoami",
      }));
    }
    nav() {
      const pages = [
        ["home", "Home"],
        ["projects", "Work"],
        ["about", "About"],
        ["resume", "Resume"],
        ["contact", "Contact"],
      ];
      const theme = effectiveTheme(this.state, this.media);
      return h(
        "header",
        { className: "header" },
        h(
          "nav",
          { "aria-label": "Main navigation", className: "nav" },
          link(
            "home",
            h("img", {
              src: brandIcon(theme),
              alt: "RIZ-ONE home",
              className: "brand-logo",
              width: 44,
              height: 44,
            }),
            "brand",
          ),
          h(
            "div",
            { className: "desktop-links" },
            pages.map(([id, label]) =>
              link(id, label, "nav-link", {
                key: id,
                "aria-current": this.state.route === id ? "page" : undefined,
              }),
            ),
          ),
          h(
            "div",
            { className: "nav-actions" },
            h("label", { className: "sr-only", htmlFor: "theme" }, "Theme"),
            h(
              "select",
              {
                id: "theme",
                className: "theme-select",
                value: this.state.theme,
                onChange: (e) => this.changeTheme(e.target.value),
              },
              h("option", { value: "light" }, "Light"),
              h("option", { value: "dark" }, "Dark"),
              h("option", { value: "system" }, "System"),
            ),
            button(
              this.state.menu ? "Close ×" : "Menu ☰",
              () => this.setState((s) => ({ menu: !s.menu })),
              "menu-toggle",
              {
                "aria-expanded": this.state.menu,
                "aria-controls": "mobile-menu",
              },
            ),
          ),
        ),
        this.state.menu
          ? h(
              "div",
              { id: "mobile-menu", className: "mobile-menu" },
              pages.map(([id, label], i) =>
                link(
                  id,
                  h("span", null, h("small", null, "0" + (i + 1)), label),
                  "mobile-link",
                  { key: id },
                ),
              ),
              link("security", "Security & privacy", "text-link"),
            )
          : null,
      );
    }
    splash() {
      return h(
        "div",
        { className: "splash", "aria-label": "RIZ-ONE opening animation" },
        h(
          "div",
          { className: "splash-content" },
          kicker("R I Z — O N E"),
          h("div", { className: "splash-signature" }, signature()),
          h(
            "svg",
            {
              className: "ink-line",
              viewBox: "0 0 420 45",
              "aria-hidden": "true",
            },
            h("path", {
              d: "M8 34 C92 4 132 45 225 23 S356 9 411 19",
              pathLength: "1",
            }),
          ),
          h("p", { className: "splash-tag" }, "BEYOND CODE. TOWARDS SECURITY."),
        ),
        button("Skip intro →", () => this.skip(), "skip-intro"),
      );
    }
    projectCard(p, i) {
      return h(
        "article",
        {
          key: p.id,
          className:
            "project-card " +
            p.tone +
            (i === 0 ? " hero-card" : "") +
            (p.logo ? " branded-card" : ""),
        },
        h(
          "div",
          { className: "project-top" },
          kicker("0" + (i + 1) + " / " + p.tag),
          h(
            "span",
            { className: "project-mark", "aria-hidden": "true" },
            ["✳", "⌘", "◎"][i],
          ),
        ),
        h(
          "div",
          {
            className: "project-art" + (p.logo ? " has-logo" : " no-logo"),
            "aria-hidden": "true",
          },
          h("div", { className: "art-orbit" }),
          h("div", { className: "art-orbit inner" }),
          p.logo
            ? h("img", {
                className: "project-logo",
                src: asset(p.logo),
                loading: "lazy",
                alt: "",
                decoding: "async",
              })
            : null,
        ),
        h(
          "div",
          { className: "project-bottom" },
          h("h3", { className: "display" }, p.name),
          h("p", null, p.summary),
          link("project/" + p.id, "Explore case study ↗", "project-link"),
        ),
      );
    }
    home() {
      return h(
        "div",
        null,
        section(
          "hero",
          [
            h(
              "div",
              { className: "hero-watermark", "aria-hidden": "true" },
              "R1",
            ),
            h(
              "div",
              { className: "hero-meta" },
              kicker("INDEPENDENT ENGINEERING / CYBERSECURITY"),
              h("span", { className: "availability" }, "● OPEN TO INTERNSHIPS"),
            ),
            h("div", { className: "hero-sig" }, signature()),
            h(
              "h1",
              { className: "display hero-title" },
              "Beyond code.",
              h("br"),
              h("span", null, "Towards security."),
            ),
            h(
              "div",
              { className: "hero-bottom" },
              h(
                "p",
                { className: "lead" },
                "Turning cybersecurity concepts into practical software solutions. Learning through investigation, building with intention.",
              ),
              h(
                "div",
                { className: "actions" },
                link("projects", "Explore my work ↗", "button"),
                this.cvButton(),
              ),
            ),
            h(
              "div",
              { className: "hero-index" },
              "RIZ-ONE",
              h("span", null, "01 — 03 / SELECTED WORK"),
            ),
          ],
          "hero",
        ),
        section("selected", [
          h(
            "div",
            { className: "section-intro" },
            h(
              "div",
              null,
              kicker("01 / SELECTED ENGINEERING WORK"),
              heading("The selected three."),
            ),
            h(
              "p",
              null,
              "Three independent projects. Three practical security problems. One curiosity-driven engineering journey.",
            ),
          ),
          h(
            "div",
            { className: "project-grid" },
            projects.map((p, i) => this.projectCard(p, i)),
          ),
          link(
            "projects",
            "Explore the RIZ-ONE collection ↗",
            "outline full-link",
          ),
        ]),
        section("expertise", [
          kicker("02 / KNOWLEDGE IN PRACTICE"),
          heading("Engineering with intention."),
          h(
            "div",
            { className: "bento" },
            h(
              "article",
              { className: "tile" },
              h("span", { className: "tile-number" }, "01"),
              h("h3", null, "Technical expertise"),
              h(
                "p",
                null,
                "Security monitoring, source-code assessment and log investigation.",
              ),
              link("about", "See skills & evidence ↗"),
            ),
            h(
              "article",
              { className: "tile" },
              h("span", { className: "tile-number" }, "02"),
              h("h3", null, "Experience & credentials"),
              h(
                "p",
                null,
                "Cybersecurity and cloud computing internship training.",
              ),
              link("experience", "Explore credentials ↗"),
            ),
            h(
              "article",
              { className: "tile" },
              h("span", { className: "tile-number" }, "03"),
              h("h3", null, "Behind the code"),
              h("p", null, "The person, journey and purpose behind RIZ-ONE."),
              link("about", "About me ↗"),
            ),
            h(
              "article",
              { className: "tile inverse" },
              h("span", { className: "tile-number" }, "04"),
              h("h3", null, "Open to opportunities"),
              h(
                "p",
                null,
                "Cybersecurity internships and meaningful collaborations.",
              ),
              link("contact", "Let’s connect ↗"),
            ),
          ),
        ]),
      );
    }
    catalogue() {
      return section("catalogue", [
        kicker("RIZ-ONE / THE COLLECTION"),
        h("h1", { className: "display page-title" }, "Independent by design."),
        h(
          "p",
          { className: "lead" },
          "A curated collection of software projects. Each retains its own identity and purpose.",
        ),
        h(
          "div",
          { className: "filter-row" },
          ["All", "Flagship", "Independent", "Experimental", "Archived"].map(
            (f) =>
              button(
                f,
                () => this.setState({ filter: f }),
                "filter " + (this.state.filter === f ? "active" : ""),
                { key: f, "aria-pressed": this.state.filter === f },
              ),
          ),
        ),
        ["All", "Flagship"].includes(this.state.filter)
          ? h(
              "div",
              null,
              heading("Flagship projects"),
              h(
                "div",
                { className: "project-grid" },
                projects.map((p, i) => this.projectCard(p, i)),
              ),
            )
          : null,
        ["All", "Independent"].includes(this.state.filter)
          ? h(
              "div",
              null,
              heading("Additional independent repositories"),
              h(
                "div",
                { className: "list-grid" },
                otherProjects.map((p) =>
                  h(
                    "article",
                    { key: p.repo, className: "tile" },
                    h("h3", null, p.name),
                    ext(url(p.repo), "View repository ↗"),
                  ),
                ),
              ),
            )
          : null,
        ["All", "Experimental"].includes(this.state.filter)
          ? h(
              "div",
              null,
              heading("Experimental"),
              note("No experimental projects listed."),
            )
          : null,
        ["All", "Archived"].includes(this.state.filter)
          ? h(
              "div",
              null,
              heading("Archived"),
              note("No archived projects listed."),
            )
          : null,
        ext(
          "https://github.com/" + owner,
          "Browse GitHub profile ↗",
          "outline",
        ),
      ]);
    }
    demoPanel(p) {
      const result = this.state.demo;
      let sample;
      if (p.id === "tracelock")
        sample = h(
          "div",
          { className: "table-scroll" },
          h(
            "table",
            null,
            h(
              "thead",
              null,
              h(
                "tr",
                null,
                ["Minute", "IP (test)", "Account", "Result"].map((x) =>
                  h("th", { key: x }, x),
                ),
              ),
            ),
            h(
              "tbody",
              null,
              samples.map((s, i) =>
                h(
                  "tr",
                  { key: i },
                  [s.minute, s.ip, s.user, s.result].map((x, j) =>
                    h("td", { key: j }, x),
                  ),
                ),
              ),
            ),
          ),
        );
      else if (p.id === "rz-guard")
        sample = h(
          "ul",
          null,
          h("li", null, "app.py — unsafe evaluation (removed, file scanned)"),
          h("li", null, "config.py — debug enabled (still present)"),
          h("li", null, "old.py — credential finding (file missing)"),
        );
      else
        sample = h(
          "ul",
          null,
          demoEvents.map((s, i) =>
            h("li", { key: i }, `${s.sensor} · ${s.kind} event`),
          ),
        );
      return h(
        "div",
        { className: "demo" },
        kicker("ISOLATED / SYNTHETIC DATA"),
        h("h3", null, "Interactive concept lab"),
        note(
          "A browser-only teaching example, not the original project engine. No uploads, network scanning or real security actions.",
        ),
        sample,
        button(
          "Run sample analysis",
          () => {
            let result;
            if (p.id === "tracelock") result = detectAuth(samples);
            else if (p.id === "rz-guard")
              result = compareFindings(
                [
                  { rule: "Eval", path: "app.py" },
                  { rule: "Debug", path: "config.py" },
                  { rule: "Credential", path: "old.py" },
                ],
                [{ rule: "Debug", path: "config.py" }],
                ["app.py", "config.py"],
              ).map((x) => `${x.path} · ${x.rule} → ${x.status}`);
            else
              result = correlate(demoEvents).map(
                (x) => `${x.sensor}: ${x.count} events · ${x.priority}`,
              );
            this.setState({ demo: result });
            this.count("demo:" + p.id);
          },
          "button",
        ),
        result
          ? h(
              "div",
              { className: "demo-results", role: "status" },
              h("h4", null, "Sample results"),
              h(
                "ul",
                null,
                result.map((x, i) => h("li", { key: i }, x)),
              ),
            )
          : null,
      );
    }
    caseStudy(p) {
      const meta = this.state.metadata[p.id];
      return section(
        "case",
        [
          link("projects", "← All work"),
          h(
            "div",
            { className: "case-hero " + p.tone },
            kicker(p.tag),
            h("h1", { className: "display page-title" }, p.name),
            h("p", { className: "lead" }, p.summary),
            h(
              "div",
              { className: "chips" },
              p.stack.map((x) => h("span", { key: x }, x)),
            ),
            ext(url(p.repo), "Source code ↗", "project-link"),
          ),
          h(
            "div",
            { className: "case-grid" },
            h(
              "article",
              { className: "tile" },
              kicker("01 / PROBLEM"),
              h("h2", null, "What needs solving?"),
              h("p", null, p.problem),
            ),
            h(
              "article",
              { className: "tile" },
              kicker("02 / SOLUTION"),
              h("h2", null, "The approach"),
              h("p", null, p.solution),
            ),
          ),
          h(
            "article",
            { className: "architecture" },
            kicker("03 / ARCHITECTURE"),
            heading("How it flows."),
            h(
              "div",
              { className: "flow" },
              p.flow.map((x, i) =>
                h(
                  "div",
                  { key: x },
                  h("small", null, "0" + (i + 1)),
                  h("strong", null, x),
                ),
              ),
            ),
          ),
          h(
            "article",
            { className: "tile" },
            kicker("04 / SECURITY DESIGN"),
            heading("Defensive mechanisms."),
            h(
              "ul",
              { className: "check-list" },
              p.mechanisms.map((x) => h("li", { key: x }, x)),
            ),
          ),
          this.demoPanel(p),
          h(
            "article",
            { className: "tile" },
            kicker("05 / WALKTHROUGH"),
            heading("Try the sample."),
            note(p.walkthrough),
          ),
          h(
            "div",
            { className: "case-grid" },
            h(
              "article",
              { className: "tile" },
              kicker("06 / EVIDENCE"),
              h("h2", null, "Source and scope"),
              h("p", null, p.evidence),
            ),
            h(
              "article",
              { className: "tile" },
              kicker("07 / LIMITATIONS"),
              h("h2", null, "What it cannot prove"),
              h("p", null, p.limitations),
            ),
          ),
          h(
            "article",
            { className: "tile" },
            kicker("08 / PUBLIC GITHUB METADATA"),
            h("h2", null, "Repository information"),
            meta?.status === "loading"
              ? h("p", { role: "status" }, meta.message)
              : meta?.status === "ok" || meta?.status === "stale"
                ? h(
                    "div",
                    null,
                    h(
                      "p",
                      null,
                      "Language: " +
                        meta.language +
                        " · Branch: " +
                        meta.branch,
                    ),
                    h("p", null, "Last push: " + meta.updated),
                    note(
                      (meta.status === "stale"
                        ? "Cached (refresh failed) · "
                        : "Fetched · ") +
                        new Date(meta.fetched).toLocaleString(),
                    ),
                  )
                : note(
                    "GitHub information unavailable. Curated case study and direct link remain available.",
                  ),
            button(
              "Refresh public information",
              () => this.refresh(p.id, true),
              "outline",
              { disabled: meta?.status === "loading" },
            ),
            h("p", null, ext(url(p.repo), "Open GitHub repository ↗")),
          ),
        ],
        "case-page",
      );
    }
    about() {
      return section("about", [
        kicker("02 / BEHIND THE CODE"),
        h(
          "div",
          { className: "about-editorial" },
          h("img", {
            className: "about-portrait",
            src: asset("about-portrait.webp"),
            alt: "Rizwan Abdul seated outdoors",
            width: 720,
            height: 1000,
          }),
          h(
            "article",
            { className: "about-copy" },
            signature(),
            h(
              "h1",
              { className: "display page-title" },
              "Behind",
              h("br"),
              h("span", null, "the code."),
            ),
            h(
              "p",
              { className: "lead" },
              "I’m a CSE (Cybersecurity) undergraduate at Swarnandhra College of Engineering and Technology, Narsapur.",
            ),
            h(
              "p",
              null,
              "I explore defensive security, network analysis and software engineering through practical projects.",
            ),
            h(
              "div",
              { className: "actions" },
              link("projects", "View my work ↗", "button"),
              this.cvButton(),
            ),
          ),
        ),
        h(
          "div",
          { className: "personal-feature" },
          h(
            "article",
            null,
            kicker("01 / PERSONAL FEATURE"),
            h(
              "h2",
              { className: "display section-heading" },
              "The person behind RIZ-ONE.",
            ),
            h(
              "p",
              null,
              "I build, investigate and learn with intention. My goal is to develop useful, maintainable tools while deepening my practical cybersecurity experience.",
            ),
          ),
          h("img", {
            src: asset("personal-feature.webp"),
            alt: "Rizwan Abdul seated in a warm-lit interior",
            loading: "lazy",
          }),
        ),
        h(
          "div",
          { className: "philosophy-feature" },
          h("img", {
            src: asset("stay-curious.webp"),
            alt: "Rizwan Abdul facing the ocean",
            loading: "lazy",
          }),
          h(
            "article",
            null,
            kicker("02 / PERSONAL PHILOSOPHY"),
            h("h2", { className: "display section-heading" }, "Stay curious."),
            h(
              "p",
              null,
              "Curiosity drives me to understand how systems work, investigate problems and turn questions into practical solutions.",
            ),
            h(
              "p",
              { className: "philosophy-tags" },
              "EXPLORE · LEARN · INVESTIGATE · SECURE",
            ),
          ),
        ),
        heading("Technical expertise."),
        h(
          "div",
          { className: "list-grid" },
          skills.map((s) =>
            h(
              "article",
              { key: s.title, className: "tile" },
              h("h3", null, s.title),
              h(
                "div",
                { className: "chips" },
                s.items.map((x) => h("span", { key: x }, x)),
              ),
              s.project
                ? link("project/" + s.project, "Related project ↗")
                : note("Study and lab exposure · see resume"),
            ),
          ),
        ),
        link("experience", "View experience & credentials ↗", "outline"),
      ]);
    }
    experience() {
      return section("experience", [
        kicker("03 / PROFESSIONAL JOURNEY"),
        h(
          "h1",
          { className: "display page-title" },
          "Experience & credentials.",
        ),
        h(
          "div",
          { className: "list-grid" },
          credentials.map((c) =>
            h(
              "details",
              { key: c.name + c.role, className: "tile credential" },
              h(
                "summary",
                null,
                kicker(c.type),
                h("h3", null, c.name),
                h("p", null, c.role),
                c.date ? note(c.date) : null,
              ),
              h("p", null, c.detail),
            ),
          ),
        ),
      ]);
    }
    resume() {
      return section("resume", [
        kicker("04 / PROFESSIONAL PROFILE"),
        h("h1", { className: "display page-title" }, "The resume."),
        h(
          "div",
          { className: "actions" },
          this.cvButton(),
          button(
            this.state.pdf ? "Close PDF viewer" : "Open PDF viewer",
            () => this.setState((s) => ({ pdf: !s.pdf })),
            "outline",
          ),
          h(
            "a",
            {
              href: asset("resume.pdf"),
              target: "_blank",
              rel: "noopener noreferrer",
              className: "text-link",
            },
            "Open PDF in new tab ↗",
          ),
        ),
        this.state.pdf
          ? h(
              "div",
              { className: "pdf-wrap" },
              h("iframe", {
                src: asset("resume.pdf"),
                title: "Rizwan Abdul resume PDF",
                className: "pdf-frame",
              }),
              h(
                "p",
                null,
                "If your browser cannot show this PDF, use the download or new tab link.",
              ),
            )
          : null,
        h(
          "article",
          { className: "resume-web" },
          h("h2", null, "Rizwan Abdul"),
          h(
            "p",
            null,
            "Cybersecurity undergraduate | Defensive security | Security engineering",
          ),
          h("h3", null, "Professional summary"),
          h(
            "p",
            null,
            "CSE (Cybersecurity) undergraduate with short-term internships in cybersecurity and cloud computing. Practical exposure to Wireshark packet analysis, Linux forensic acquisition concepts and network security.",
          ),
          h("h3", null, "Technical skills"),
          h(
            "p",
            null,
            "Security monitoring, threat analysis, vulnerability assessment, incident response fundamentals, networking, digital forensics, Python, Java, C, JavaScript, SQL, Linux and Git.",
          ),
          h("h3", null, "Internship experience"),
          credentials
            .filter((x) => x.type === "Internship")
            .map((x) =>
              h(
                "details",
                { key: x.name },
                h("summary", null, x.name + " — " + x.role),
                h("p", null, x.date + " · " + x.detail),
              ),
            ),
          h("h3", null, "Selected projects"),
          projects.map((p) =>
            h(
              "details",
              { key: p.id },
              h("summary", null, p.name),
              h("p", null, p.summary),
              link("project/" + p.id, "Case study ↗"),
            ),
          ),
          h("h3", null, "Education & training"),
          h(
            "p",
            null,
            "B.Tech CSE (Cybersecurity) — Swarnandhra College of Engineering and Technology, Narsapur. Expected graduation 2027.",
          ),
          link("experience", "View credentials ↗"),
          h("h3", null, "Languages"),
          h("p", null, "English, Telugu, Hindi, Urdu."),
        ),
      ]);
    }
    contact() {
      return section("contact", [
        kicker("05 / CONTACT"),
        h("h1", { className: "display page-title" }, "Let’s connect."),
        h("p", { className: "availability" }, "● OPEN TO INTERNSHIPS"),
        h(
          "p",
          { className: "lead" },
          "Interested in defensive security, engineering and technical collaborations.",
        ),
        h(
          "div",
          { className: "list-grid" },
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Recruitment"),
            h(
              "p",
              null,
              "Internship opportunities and professional discussions.",
            ),
            h(
              "a",
              {
                href: "mailto:" + email + "?subject=Internship%20opportunity",
                className: "button",
              },
              "Email about hiring ↗",
            ),
          ),
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Collaboration"),
            h("p", null, "Discuss a technical project or research idea."),
            h(
              "a",
              {
                href: "mailto:" + email + "?subject=Technical%20collaboration",
                className: "button",
              },
              "Start a conversation ↗",
            ),
          ),
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Resume"),
            this.cvButton(),
          ),
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Professional links"),
            h("p", null, email),
            button("Copy email", () => this.copyEmail(), "outline"),
            h("p", null, ext("https://github.com/" + owner, "GitHub ↗")),
            linkedin ? ext(linkedin, "LinkedIn ↗") : null,
          ),
        ),
      ]);
    }
    security() {
      return section("security", [
        kicker("RIZ-ONE / TRANSPARENCY"),
        h("h1", { className: "display page-title" }, "Security by practice."),
        h(
          "p",
          { className: "lead" },
          "A security-focused portfolio should be clear about its own limitations.",
        ),
        h(
          "div",
          { className: "list-grid" },
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Guest terminal"),
            h(
              "p",
              null,
              "The terminal responds to a short list of commands in your browser. It cannot run shell commands or access your files.",
            ),
          ),
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Project demos"),
            h(
              "p",
              null,
              "The three labs use synthetic examples. They do not upload files, scan networks or contact live security systems.",
            ),
          ),
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Privacy"),
            h(
              "p",
              null,
              "This site does not require a login or send analytics. Device-local preferences, counts and public GitHub cache use localStorage. Public GitHub metadata requests contact api.github.com. External links follow their own policies.",
            ),
            button(
              "Clear local data",
              () => {
                try {
                  [
                    "r1-local-metrics",
                    "r1-theme",
                    ...projects.map((p) => "r1-repo-" + p.id),
                  ].forEach((k) => localStorage.removeItem(k));
                } catch {}
                this.setState(
                  { metrics: {}, theme: "light", metadata: {} },
                  () => this.applyTheme(),
                );
                this.toast("Local preferences and counters cleared.");
              },
              "outline",
            ),
          ),
          h(
            "article",
            { className: "tile" },
            h("h3", null, "Responsible disclosure"),
            h(
              "p",
              null,
              "Report suspected issues privately. Do not access other users’ data, disrupt services or test outside explicitly authorised scope.",
            ),
            h(
              "a",
              {
                href:
                  "mailto:" + email + "?subject=Portfolio%20security%20report",
                className: "text-link",
              },
              "Report a vulnerability ↗",
            ),
          ),
        ),
        h(
          "article",
          { className: "tile" },
          h("h2", null, "Activity on this device"),
          note("These counters show activity in this browser only."),
          h(
            "dl",
            { className: "metrics" },
            Object.entries(this.state.metrics)
              .slice(0, 15)
              .map(([k, v]) =>
                h("div", { key: k }, h("dt", null, k), h("dd", null, v)),
              ),
          ),
        ),
      ]);
    }
    notFound() {
      const e = errors[this.state.err];
      return section("not-found", [
        h(
          "div",
          { className: "error-page error-" + this.state.err },
          kicker("RIZ-ONE / PAGE NOT FOUND"),
          h("div", { className: "display giant" }, "404"),
          h("h1", { className: "display" }, e.h),
          h("p", null, e.d),
          link("home", e.b, "button"),
          button(
            "Find a hidden clue",
            () => this.setState({ puzzle: true }),
            "outline",
          ),
          button(
            "Another version ↻",
            () => this.setState((s) => ({ err: (s.err + 1) % 4 })),
            "text-link",
          ),
        ),
      ]);
    }
    footer() {
      const theme = effectiveTheme(this.state, this.media);
      return h(
        "footer",
        { className: "footer" },
        h(
          "div",
          { className: "footer-inner" },
          h(
            "div",
            { className: "footer-grid" },
            h(
              "div",
              { className: "footer-signoff" },
              h("img", {
                src: brandWordmark(theme),
                alt: "RIZ-ONE",
                className: "footer-brand-logo",
              }),
              signature(),
              h(
                "p",
                null,
                "Still here? That’s a very thorough background check.",
              ),
            ),
            h(
              "nav",
              { className: "footer-links", "aria-label": "Footer navigation" },
              link("projects", "Work"),
              link("resume", "Resume"),
              link("contact", "Contact"),
              link("security", "Security & privacy"),
              ext("https://github.com/" + owner, "GitHub ↗"),
            ),
          ),
          h(
            "div",
            { className: "footer-bottom" },
            h("small", null, "© 2026 Rizwan Abdul · RIZ-ONE"),
            h(
              "div",
              { className: "footer-tools" },
              button(
                "Back to top ↑",
                () =>
                  window.scrollTo({
                    top: 0,
                    behavior: reduce() ? "auto" : "smooth",
                  }),
                "text-link",
              ),
              button(
                "R1 / guest access",
                () => this.openTerminal(),
                "secret-link",
                { "aria-label": "Open simulated guest terminal" },
              ),
            ),
          ),
        ),
      );
    }
    overlay() {
      return this.state.terminal || this.state.puzzle
        ? h(
            "div",
            { className: "overlay" },
            h(
              "section",
              {
                className: "dialog",
                role: "dialog",
                "aria-label": this.state.terminal
                  ? "Simulated terminal"
                  : "Cybersecurity puzzle",
              },
              h(
                "div",
                { className: "dialog-head" },
                h(
                  "strong",
                  null,
                  this.state.terminal
                    ? "guest@riz-one"
                    : "Optional CTF / beginner",
                ),
                button(
                  "Close ×",
                  () => this.setState({ terminal: false, puzzle: false }),
                  "outline",
                ),
              ),
              this.state.terminal
                ? h(
                    "div",
                    null,
                    note("Simulated terminal. No operating system access."),
                    this.state.identity
                      ? h(
                          "div",
                          { className: "identity-reveal" },
                          h("img", {
                            src: asset("identity.webp"),
                            alt: "Rizwan Abdul, glitch-style portrait",
                          }),
                          h(
                            "div",
                            null,
                            kicker("WHOAMI / IDENTITY REVEALED"),
                            h("h2", { className: "display" }, "Rizwan Abdul"),
                            h(
                              "p",
                              null,
                              "Builder · Learner · Cybersecurity undergraduate",
                            ),
                          ),
                        )
                      : null,
                    h(
                      "div",
                      { className: "terminal-log", role: "log" },
                      this.state.history.map((x, i) =>
                        h("p", { key: i, className: x.kind }, x.text),
                      ),
                    ),
                    h(
                      "form",
                      {
                        onSubmit: (e) => this.runTerminal(e),
                        className: "terminal-form",
                      },
                      h("label", { htmlFor: "terminal-command" }, "$"),
                      h("input", {
                        id: "terminal-command",
                        maxLength: 120,
                        value: this.state.cmd,
                        onChange: (e) => this.setState({ cmd: e.target.value }),
                        autoComplete: "off",
                      }),
                      h(
                        "button",
                        { className: "outline", type: "submit" },
                        "Run",
                      ),
                    ),
                    button(
                      "Open optional CTF",
                      () => this.setState({ terminal: false, puzzle: true }),
                      "text-link",
                    ),
                  )
                : h(
                    "form",
                    {
                      onSubmit: (e) => {
                        e.preventDefault();
                        const solved = puzzleCorrect(this.state.answer);
                        this.setState({ solved });
                        this.toast(
                          solved
                            ? "Investigation complete. Nice work!"
                            : "Not quite. Decode the Base64 clue.",
                        );
                      },
                    },
                    h(
                      "p",
                      null,
                      "Decode the following Base64 clue. No real system access or probing needed.",
                    ),
                    h("code", null, "Uklab05F"),
                    h("label", { htmlFor: "puzzle-answer" }, "Your answer"),
                    h("input", {
                      id: "puzzle-answer",
                      value: this.state.answer,
                      maxLength: 40,
                      onChange: (e) =>
                        this.setState({ answer: e.target.value }),
                    }),
                    h(
                      "button",
                      { className: "button", type: "submit" },
                      "Check answer",
                    ),
                    this.state.solved
                      ? h(
                          "p",
                          { role: "status" },
                          "Investigation complete. Curiosity rewarded. 🏆",
                        )
                      : null,
                  ),
            ),
          )
        : null;
    }
    render() {
      const r = this.state.route;
      let page;
      if (r === "home") page = this.home();
      else if (r === "projects" || r === "work") page = this.catalogue();
      else if (r === "about") page = this.about();
      else if (r === "experience" || r === "education")
        page = this.experience();
      else if (r === "resume") page = this.resume();
      else if (r === "contact") page = this.contact();
      else if (r === "security" || r === "privacy") page = this.security();
      else {
        const p = projects.find((p) => r === "project/" + p.id);
        page = p ? this.caseStudy(p) : this.notFound();
      }
      return h(
        "div",
        {
          className: "site",
          onClick: (event) => {
            const link = event.target.closest('a[href^="#/"]');
            if (
              link &&
              link.hash === location.hash &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.shiftKey
            )
              this.routeChanged();
          },
        },
        h(
          "a",
          {
            href: "#main",
            className: "skip-link",
            onClick: (e) => {
              e.preventDefault();
              document.getElementById("main")?.focus();
            },
          },
          "Skip to content",
        ),
        this.nav(),
        h(
          "main",
          { id: "main", tabIndex: -1 },
          h("div", { className: "page", key: r }, page),
        ),
        this.footer(),
        this.overlay(),
        this.state.notice
          ? h("div", { className: "toast", role: "status" }, this.state.notice)
          : null,
        this.state.splash ? this.splash() : null,
      );
    }
  };
}
