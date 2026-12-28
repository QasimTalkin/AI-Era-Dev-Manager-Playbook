/* Interactive Scrollytelling Field Journey for AI Engineering Managers */
(function () {
  "use strict";

  const DATA = window.PLAYBOOK_DATA || { modules: [], templates: [], slides: [] };
  const STORAGE_KEY = "ai_em_journey_state_v2";
  const THEME_KEY = "ai_em_theme";

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const DEFAULT_USER_STATE = {
    scenarios: {}, // { ch1: optionIndex }
    // Chapter 1: Context window lab
    turns: 34,
    handoffApplied: false,
    redZone: "services/api/auth/, services/api/billing/, migrations/",
    // Chapter 2: SDLC bottleneck lab
    speedup: 2.6,
    smallPrCap: false,
    reviewBlocks: 0,
    // Chapter 3: EM System lab
    inputFormat: "yaml",
    customAgent: "advisor",
    // Chapter 4: Repo context graph + AGENTS.md stack
    selectedRepoNode: "root",
    stackPreset: "ts",
    // Chapter 5: Flawed PR interactive audit
    foundPrBugs: [],
    wrongPrLine: null,
    talentUpgrade: "flawed-pr-and-hypothesis",
    // Chapter 6: Fluency pulse (4 dimensions, 1..3 each)
    fluencyPulse: [1, 1, 1, 1],
    // Chapter 7: Ladder & Toil pipeline
    ladderRung: 3,
    toilPreset: "vip",
    // Chapter 8: Iceberg & 1:1 focus
    icebergMode: "prod",
    coachingFocus: "pacing-and-craft",
    // UI state
    activeChapter: 0,
    drawerOpen: false,
    drawerMode: "slides", // chapter | slides | master | templates
    drawerChapterIdx: 0,
    drawerTemplateId: DATA.templates[0] ? DATA.templates[0].id : "",
    slideIdx: 0,
  };

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return Object.assign({}, DEFAULT_USER_STATE, saved);
    } catch (_) {
      return Object.assign({}, DEFAULT_USER_STATE);
    }
  }

  const state = loadState();
  let lenis = null;

  function persist() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          scenarios: state.scenarios,
          redZone: state.redZone,
          speedup: state.speedup,
          smallPrCap: state.smallPrCap,
          reviewBlocks: state.reviewBlocks,
          customAgent: state.customAgent,
          stackPreset: state.stackPreset,
          foundPrBugs: state.foundPrBugs,
          talentUpgrade: state.talentUpgrade,
          fluencyPulse: state.fluencyPulse,
          toilPreset: state.toilPreset,
          coachingFocus: state.coachingFocus,
        })
      );
    } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function withTransition(fn) {
    if (!prefersReducedMotion && typeof document.startViewTransition === "function") {
      document.startViewTransition(fn);
    } else {
      fn();
    }
  }

  /* Chapter definitions (8 scrollytelling stops) */
  const CHAPTERS = [
    {
      num: "01",
      short: "Harness",
      modIdx: 0,
      title: "Understand the stateless harness and context rot",
      summary:
        "Models remember nothing between calls. The harness resends every turn and stack trace until noise crowds out your actual rules.",
      shiftHeading: "Why turn 35 breaks what turn 3 nailed",
      shiftBody:
        "Every turn appends old errors and stale diffs to the context window. Stop arguing with a muddled thread: write a 15-line handoff.md and open a clean session.",
      scenario: {
        prompt:
          "At turn 34 of a refactor, an engineer's coding agent keeps re-introducing a deprecated helper they already corrected twice.",
        options: [
          {
            label: "Tell the engineer to switch to a bigger model in the same chat thread.",
            best: false,
            result:
              "Six weeks later: token costs double while long threads still drift, because the polluted conversation history travels with the prompt.",
          },
          {
            label: "Stop the thread, generate a 15-line handoff.md with verified files and dead ends, and finish in a fresh session.",
            best: true,
            result:
              "Strong call: stripping dead stack traces drops token noise by 80% and restores crisp first-turn accuracy immediately.",
          },
          {
            label: "Ban agents on refactors and tell the team to write all multi-file changes by hand.",
            best: false,
            result:
              "Six weeks later: engineers quietly use personal accounts off-policy because you treated a context-management bug as a tool failure.",
          },
        ],
      },
    },
    {
      num: "02",
      short: "Bottleneck",
      modIdx: 1,
      title: "Coding got cheap, so review became the choke point",
      summary:
        "Speeding up typing exposes Amdahl's law across your SDLC. Unchecked PR volume clogs senior reviewers and multiplies maintenance debt.",
      shiftHeading: "Shipping faster is not delivering business value",
      shiftBody:
        "Like spreadsheets removing manual arithmetic in the 1980s, coding agents remove syntax friction and shift the job to framing, architecture, and verification.",
      scenario: {
        prompt:
          "A month after rolling out Codex and Claude Code, merged PR count doubled, median wait for first review jumped from 4 hours to 2 days, and staff engineers feel buried.",
        options: [
          {
            label: "Ask senior engineers to skim AI-generated PRs faster if CI tests are green.",
            best: false,
            result:
              "Six weeks later: two subtle tenant-scoping bugs slip into production behind green mocked unit tests, spiking weekend pages.",
          },
          {
            label: "Cap open WIP at 2 PRs per dev, keep diffs under 300 lines, schedule two 30-min daily review blocks, and move style rules to CI.",
            best: true,
            result:
              "Strong call: smaller diffs plus predictable review windows bring first-review latency back under 4 hours and cut branch thrashing.",
          },
          {
            label: "Hire a dedicated QA contractor team solely to test generated PRs after merge.",
            best: false,
            result:
              "Six weeks later: authors lose ownership of bugs they ship, and QA becomes an even slower downstream queue.",
          },
        ],
      },
    },
    {
      num: "03",
      short: "EM System",
      modIdx: 2,
      title: "Build your own manager vault and custom agents",
      summary:
        "Agents multiply the volume of Slack threads, RFCs, and tickets hitting your desk. Use structured schemas and a local vault to distill signal into decisions.",
      shiftHeading: "Input structure controls output consistency",
      shiftBody:
        "Freeform chat produces uneven prose. Reusable Markdown and YAML templates reading a date-stamped local vault give repeatable operational leverage while keeping HR data strictly offline.",
      scenario: {
        prompt:
          "Performance review season starts Monday. Another manager suggests pasting raw 1:1 notes into a personal LLM to draft reviews in ten minutes.",
        options: [
          {
            label: "Adopt it for speed so you spend more time on roadmap slides.",
            best: false,
            result:
              "Six weeks later: you leaked private HR context outside enterprise boundaries, and engineers immediately spot generic chatbot feedback and lose trust.",
          },
          {
            label: "Write every review yourself from dated observations; only use approved enterprise tools to spot vague claims or rehearse anonymized 1:1 pushback.",
            best: true,
            result:
              "Strong call: engineers feel genuinely seen, confidential people data stays safe, and your own judgment stays sharp.",
          },
          {
            label: "Avoid AI across all management work, including planning and codebase reading.",
            best: false,
            result:
              "Six weeks later: you coach from hearsay instead of firsthand fluency and spend hours manually slicing CSV metrics an agent could script in 90 seconds.",
          },
        ],
      },
    },
    {
      num: "04",
      short: "Repo Graph",
      modIdx: 3,
      title: "Design a context-first repository knowledge graph",
      summary:
        "Models already know computer science. What they lack is local context, and stale docs hurt worse than missing ones because agents treat written notes as gospel.",
      shiftHeading: "Fix the repo and linter when output fails",
      shiftBody:
        "Keep a root AGENTS.md under 150 lines linking to nested folder guides and in-repo ADRs. Convert repeated review complaints into deterministic CI checks.",
      scenario: {
        prompt:
          "During a routine cleanup PR, an agent adds automatic retries to LegacyBankClient because nobody documented the duplicate-charge bank quirk outside a 2024 Slack thread.",
        options: [
          {
            label: "Manually delete the retry lines in the PR, leave a comment, and merge.",
            best: false,
            result:
              "Six weeks later: another engineer's agent re-adds retries to a neighboring client because the constraint still lives only in human memory.",
          },
          {
            label: "Add ADR-014 inside docs/adr/, link it in services/billing/AGENTS.md, and add a unit test asserting zero retries on timeout.",
            best: true,
            result:
              "Strong call: both future hires and coding agents now discover the invariant automatically before touching billing code.",
          },
          {
            label: "Write a 900-line master engineering manual at the repository root covering every edge case.",
            best: false,
            result:
              "Six weeks later: the 900-line file rots immediately and models ignore rule #64 buried on page seven.",
          },
        ],
      },
    },
    {
      num: "05",
      short: "Talent",
      modIdx: 4,
      title: "Grow talent and redesign hiring for judgment",
      summary:
        "LLMs polished every resume and wiped out boilerplate CRUD ladders. Protect foundational debugging skill while testing verification in interviews.",
      shiftHeading: "Offload toil without letting core intuition atrophy",
      shiftBody:
        "Juniors must trace bugs manually before prompting and defend diffs live. Interviews must shift from syntax trivia to reviewing flawed PRs and debugging real failures.",
      scenario: {
        prompt:
          "A junior engineer ships six CRUD tickets a week with Codex, yet freezes during a staging outage because they cannot explain why their own handler dropped events.",
        options: [
          {
            label: "Freeze junior hiring next half and hire strictly senior engineers.",
            best: false,
            result:
              "Three years later: your mentoring pipeline is empty and senior recruiting costs explode.",
          },
          {
            label: "Require a 3-line manual root-cause hypothesis before prompting on bugs and run 15-minute live diff walkthroughs without chat transcripts.",
            best: true,
            result:
              "Strong call: the engineer keeps agent speed on setup toil while building deep mental models of how systems fail.",
          },
          {
            label: "Accept it as normal since agents will eventually handle incident triage too.",
            best: false,
            result:
              "Six weeks later: on-call escalations bounce straight to two exhausted staff engineers every weekend.",
          },
        ],
      },
    },
    {
      num: "06",
      short: "Fluency",
      modIdx: 5,
      title: "Measure fluency honestly and pick one priority",
      summary:
        "Teams stall when they launch six AI initiatives at once or track vanity metrics like % AI-generated lines. Move half a fluency stage at a time.",
      shiftHeading: "Business outcomes beat AI activity theater",
      shiftBody:
        "Anchor squad culture on the Six Principles: respect human time with concise one-pagers, own shipped changes, stick to canonical patterns, and tie adoption to real customer value.",
      scenario: {
        prompt:
          "Leadership proposes a quarterly OKR: '75% of merged code lines generated by AI' backed by an individual prompt leaderboard.",
        options: [
          {
            label: "Roll out the target as requested so the squad looks proactive.",
            best: false,
            result:
              "Six weeks later: engineers generate bloated wrappers to pad the chart, hide mistakes, and lose trust in leadership.",
          },
          {
            label: "Counter-propose a team scorecard tracking PR review wait, 7-day revert rate, core product KPIs, and one weekly 20-min peer demo showing wins and failures.",
            best: true,
            result:
              "Strong call: executives get real delivery visibility while engineers adopt proven habits voluntarily without surveillance.",
          },
          {
            label: "Ignore the OKR silently without aligning with your director.",
            best: false,
            result:
              "Six weeks later: your VP installs an automated vendor dashboard without your input anyway.",
          },
        ],
      },
    },
    {
      num: "07",
      short: "Guardrails",
      modIdx: 6,
      title: "Build guardrails that unlock 48-hour spikes",
      summary:
        "Strong automated safety nets and risk-tiered merge gates let engineers run bold experiments fast without smuggling brittle prototypes into production.",
      shiftHeading: "Pipelines and graduation gates beat shiny demos",
      shiftBody:
        "Climb the review confidence ladder incrementally, automate one stage of recurring team toil behind deterministic gates, and celebrate deleting spikes that disprove weak bets.",
      scenario: {
        prompt:
          "PM builds a clickable onboarding flow in one afternoon using an agent and asks why engineering cannot enable it for paying tenants on Monday.",
        options: [
          {
            label: "Patch a few obvious bugs over the weekend and merge the prototype straight to main.",
            best: false,
            result:
              "Six weeks later: missing tenant filters, zero telemetry, and hardcoded timeouts trigger a high-severity customer incident.",
          },
          {
            label: "Celebrate validating the UX fast, then run the Production Graduation Gate (clean rewrite vs refactor, authz, CI tests, telemetry, named on-call owner).",
            best: true,
            result:
              "Strong call: PM keeps rapid discovery velocity while engineering protects uptime and makes hardening cost transparent.",
          },
          {
            label: "Tell PM and Design to stop building prototypes and stick to written PRDs.",
            best: false,
            result:
              "Six weeks later: teams fall back into three-week abstract spec debates over UX flaws a 4-hour spike would have exposed.",
          },
        ],
      },
    },
    {
      num: "08",
      short: "Leadership",
      modIdx: 7,
      title: "Lead through uncertainty with candor and pace",
      summary:
        "Engineers rarely voice career anxiety or craft grief in all-hands. Name the tension honestly, share your own mistakes, and push back upward with real SDLC data.",
      shiftHeading: "Parallel agents drain working memory faster than typing",
      shiftBody:
        "Supervising three concurrent branches and auditing dense diffs exhausts developers even when they typed fewer lines. Defend focus blocks and manage executive timelines in explicit trade-offs.",
      scenario: {
        prompt:
          "Your strongest senior engineer is running three parallel agent branches to hit an aggressive VP date, looks visibly drained in 1:1, and misses two subtle regressions.",
        options: [
          {
            label: "Praise their hustle publicly in Slack and ask the rest of the squad to match their pace.",
            best: false,
            result:
              "Three months later: your top engineer burns out and resigns while defect rates climb across the whole team.",
          },
          {
            label: "Cap their concurrent WIP to two branches, share an explicit prototype-vs-production trade-off with the VP, and hold space in 1:1 for craft and career goals.",
            best: true,
            result:
              "Strong call: defect rate drops immediately, trust deepens, and leadership learns to plan around sustainable validated delivery.",
          },
          {
            label: "Tell them confidentially that AI will never impact roles at the company so they relax.",
            best: false,
            result:
              "One budget shift later: a promise you could not enforce permanently damages your credibility.",
          },
        ],
      },
    },
  ];

  const STACK_PRESETS = {
    ts: {
      label: "TypeScript / pnpm",
      install: "pnpm install",
      test: "pnpm vitest run path/to/file.test.ts",
      check: "pnpm typecheck && pnpm lint",
      active: "apps/web/, services/api/, packages/shared/",
      legacy: "legacy/v1_handlers/",
    },
    py: {
      label: "Python / uv",
      install: "uv sync",
      test: "uv run pytest tests/unit/test_target.py",
      check: "uv run pyright && uv run ruff check .",
      active: "src/api/, src/domain/, src/workers/",
      legacy: "src/legacy_v1/",
    },
    go: {
      label: "Go",
      install: "go mod download",
      test: "go test ./internal/billing/...",
      check: "go vet ./... && golangci-lint run",
      active: "cmd/, internal/domain/, pkg/shared/",
      legacy: "internal/deprecated_v1/",
    },
  };

  const CUSTOM_AGENTS = {
    advisor: {
      name: "First-Principles Advisor",
      desc: "Challenges busywork against active-priorities.md before you commit squad capacity.",
      prompt: `Role: Senior management advisor focused on concentration of effort.
Read manager-vault/00-context/active-priorities.md first.
When I bring a new initiative or roadmap request:
1. Ask what current commitment we must stop or defer to fund it.
2. Separate customer/reliability outcomes from activity theater.
3. Return at most 5 sharp diagnostic questions. Zero motivational filler.`,
    },
    explainer: {
      name: "Systems Explainer",
      desc: "Briefs you on unfamiliar architecture proposals before walking into a staff review.",
      prompt: `Role: Principal systems architect briefing an engineering manager.
Read-only mode. Explain the target subsystem in 3 parts:
1. Plain 2-sentence data and control flow model.
2. Where the design fails first under 10x traffic, timeouts, or duplicate retries.
3. Three concrete questions that test operational readiness in design review.`,
    },
    coach: {
      name: "1:1 Rehearsal Coach",
      desc: "Role-plays pushback over 3 turns using anonymized roles, then critiques vagueness.",
      prompt: `Role: Candid executive coach (all names strictly anonymized: Engineer A, VP B).
Step 1: Play the counterpart realistically for 3 turns, pushing back on scope cuts or feedback.
Step 2: After turn 3, step out of character and flag any vague claims lacking observable examples, buried decisions, or promises I cannot enforce.`,
    },
    triage: {
      name: "Signal Triage Filter",
      desc: "Compresses Monday PR digests and ticket queues into 3 real management decisions.",
      prompt: `Read manager-vault/00-context/active-priorities.md.
Scan the non-confidential PR digest and ticket updates below and return:
1. Decisions blocked on me today (max 3 items, citing exact PR/ticket).
2. Work drifting outside our committed quarter scope.
3. Routine updates safe to defer or delegate.`,
    },
  };

  const REPO_NODES = {
    root: {
      path: "AGENTS.md (root)",
      meta: "118 lines · Entry point",
      rot: false,
      note: "Loaded on Turn 1. Gives exact single-test commands, active vs legacy folder boundaries, and links out to subsystem rules instead of dumping a 900-line novel.",
    },
    billing: {
      path: "services/billing/AGENTS.md",
      meta: "42 lines · Domain rules",
      rot: false,
      note: "Opened only when editing billing files. Enforces idempotency keys, mandatory tenant_id scoping, and links directly to ADR-014.",
    },
    adr: {
      path: "docs/adr/014-payment-timeouts.md",
      meta: "1 page · Linked ADR",
      rot: false,
      note: "Explains WHY LegacyBankClient skips HTTP retries (double-charge bug on timeout). Stops agents from 'improving' a vital safety guard away.",
    },
    linter: {
      path: "CI import & migration gates",
      meta: "Deterministic check",
      rot: false,
      note: "Fails the build in 8 seconds if UI code imports DB clients or a migration drops a live column. Deterministic checks always beat prose reminders.",
    },
    wiki: {
      path: "docs/old-onboarding-2024.md",
      meta: "CONTEXT ROT TRAP",
      rot: true,
      note: "DANGER: Agents treat written markdown as absolute gospel. Leaving an outdated 2024 doc in the repo actively poisons new PRs until you delete or mark it superseded.",
    },
  };

  const PR_AUDIT_LINES = [
    { n: 1, code: "export async function exportUsage(req: AuthReq, res: Res) {", bug: false },
    { n: 2, code: "  const { accountId, month } = req.query;", bug: false },
    { n: 3, code: "  const rows = await db.query('SELECT * FROM usage WHERE month = $1', [month]);", bug: true, msg: "Bug 1 caught (Silent Security Failure): Missing authenticated req.tenantId filter! Any tenant could export cross-tenant rows." },
    { n: 4, code: "  return res.status(200).send(toCsv(rows));", bug: false },
    { n: 5, code: "}", bug: false },
    { n: 6, code: "// usage.test.ts (generated in the same prompt)", bug: false },
    { n: 7, code: "vi.spyOn(db, 'query').mockResolvedValue([{ tenant: 'ok', rows: 1 }]);", bug: true, msg: "Bug 2 caught (Tautological Test): Mocking db.query hides the missing tenant filter and turns CI green while shipping a data leak." },
    { n: 8, code: "expect((await exportUsage(req, res)).status).toBe(200);", bug: false },
  ];

  const LADDER_RUNGS = [
    {
      n: 1,
      title: "Rung 1: Canonical patterns in Git",
      catches: "Eliminates copy-paste drift by documenting one standard error, auth, and test pattern in AGENTS.md + linked ADRs.",
    },
    {
      n: 2,
      title: "Rung 2: Deterministic static & migration CI",
      catches: "Catches leaked secrets, strict type mismatches, layer-boundary import violations, and unsafe DROP COLUMN migrations in <15s.",
    },
    {
      n: 3,
      title: "Rung 3: Behavioral tests & product evals",
      catches: "Reviewers read test diffs first to reject mocked-out assertions; customer AI features run 30–100 real regression evals in CI.",
    },
    {
      n: 4,
      title: "Rung 4: Automated ADR pre-review",
      catches: "Pre-review checks flag missing rollback steps, oversized >300-line diffs, or violated ADR invariants before waking a human reviewer.",
    },
    {
      n: 5,
      title: "Rung 5: Risk-tiered merge gates",
      catches: "Tier 1 docs/lockfiles fast-track on green CI; Tier 3 auth, billing, migrations, and infra require mandatory senior CODEOWNERS sign-off.",
    },
  ];

  const TOIL_PIPELINES = {
    vip: {
      name: "VIP escalation triage",
      mmd: `flowchart LR
  T["Linear VIP ticket"] --> S1["Agent (Read-Only): Pull tenant logs & 3 deploys"]
  S1 --> G1{"Script Gate: Valid tenant & SHAs?"}
  G1 -->|Pass| S2["Agent (Sandbox): Draft failing repro test"]
  S2 --> H["Human On-Call: Verify fix & reply"]`,
    },
    oncall: {
      name: "On-call alert context",
      mmd: `flowchart LR
  T["PagerDuty Alert"] --> S1["Agent (Read-Only): Match stack trace + ADRs"]
  S1 --> G1{"Script Gate: Paths exist in HEAD?"}
  G1 -->|Pass| S2["Post 10-line briefing in incident channel"]
  S2 --> H["Human Responder: Rollback or patch"]`,
    },
    docsync: {
      name: "Post-merge API doc sync",
      mmd: `flowchart LR
  T["API Route Merged"] --> S1["Agent (Sandbox): Update OpenAPI & client types"]
  S1 --> G1{"CI Gate: typecheck + link check pass?"}
  G1 -->|Pass| H["Peer Tier-1 review & merge"]`,
    },
    spike: {
      name: "48-hour technical spike",
      mmd: `flowchart LR
  T["5-line Spike Brief"] --> S1["Agent (Sandbox): Build isolated benchmark/flow"]
  S1 --> G1{"48h Clock Expires: Validated?"}
  G1 -->|No| Del["Log 10-line finding & delete branch"]
  G1 -->|Yes| Gate["Production Graduation Gate -> Main"]`,
    },
  };

  /* Lightweight Markdown renderer for opt-in Deep-Dive Drawer & Slide Player */
  function renderMarkdown(md) {
    const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
    const out = [];
    let i = 0;

    function fmt(text) {
      const spans = [];
      let s = text.replace(/`([^`]+)`/g, (_, c) => {
        const key = "\u0000C" + spans.length + "\u0000";
        spans.push("<code>" + esc(c) + "</code>");
        return key;
      });
      s = esc(s);
      s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
      s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
      return s.replace(/\u0000C(\d+)\u0000/g, (_, n) => spans[Number(n)]);
    }

    while (i < lines.length) {
      const raw = lines[i];
      const t = raw.trim();
      if (!t) {
        i++;
        continue;
      }
      if (t.startsWith("<!--")) {
        while (i < lines.length && !lines[i].includes("-->")) i++;
        i++;
        continue;
      }
      if (t.startsWith("```")) {
        const lang = t.slice(3).trim().toLowerCase();
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          buf.push(lines[i]);
          i++;
        }
        i++;
        const code = buf.join("\n");
        if (lang === "mermaid") {
          out.push(
            '<div class="mermaid-card"><div class="mermaid-source" data-mermaid="' +
              esc(code) +
              '"><pre><code>' +
              esc(code) +
              "</code></pre></div></div>"
          );
        } else {
          out.push(
            '<div class="code-frame" style="margin:0.85rem 0;"><div class="code-frame-bar"><span>' +
              esc(lang || "text") +
              '</span><button type="button" class="copy-mini pressable" data-copy="' +
              esc(code) +
              '">Copy</button></div><pre><code>' +
              esc(code) +
              "</code></pre></div>"
          );
        }
        continue;
      }
      const hm = raw.match(/^(#{1,4})\s+(.+)$/);
      if (hm) {
        out.push("<h" + hm[1].length + ">" + fmt(hm[2].trim()) + "</h" + hm[1].length + ">");
        i++;
        continue;
      }
      if (t.startsWith("|") && i + 1 < lines.length && /^\s*\|?[\s:-]+\|/.test(lines[i + 1])) {
        const parse = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        const head = parse(lines[i]);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) {
          rows.push(parse(lines[i]));
          i++;
        }
        let tbl = "<table><thead><tr>" + head.map((h) => "<th>" + fmt(h) + "</th>").join("") + "</tr></thead><tbody>";
        rows.forEach((r) => {
          tbl += "<tr>" + head.map((_, idx) => "<td>" + fmt(r[idx] || "") + "</td>").join("") + "</tr>";
        });
        tbl += "</tbody></table>";
        out.push(tbl);
        continue;
      }
      if (t.startsWith(">")) {
        const q = [];
        while (i < lines.length && lines[i].trim().startsWith(">")) {
          q.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        out.push('<blockquote style="border-left:3px solid var(--accent);padding-left:0.9rem;margin:0.9rem 0;color:var(--ink-secondary);"><p>' + fmt(q.join(" ")) + "</p></blockquote>");
        continue;
      }
      if (/^\s*[-*]\s+/.test(raw)) {
        const items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          items.push("<li>" + fmt(lines[i].replace(/^\s*[-*]\s+/, "").trim()) + "</li>");
          i++;
        }
        out.push("<ul>" + items.join("") + "</ul>");
        continue;
      }
      if (/^\s*\d+\.\s+/.test(raw)) {
        const items = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
          items.push("<li>" + fmt(lines[i].replace(/^\s*\d+\.\s+/, "").trim()) + "</li>");
          i++;
        }
        out.push("<ol>" + items.join("") + "</ol>");
        continue;
      }
      const p = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].trim().startsWith("#") &&
        !lines[i].trim().startsWith("```") &&
        !lines[i].trim().startsWith("|") &&
        !lines[i].trim().startsWith(">") &&
        !/^\s*[-*]\s+/.test(lines[i]) &&
        !/^\s*\d+\.\s+/.test(lines[i])
      ) {
        p.push(lines[i].trim());
        i++;
      }
      if (p.length) out.push("<p>" + fmt(p.join(" ")) + "</p>");
      else i++;
    }
    return out.join("\n");
  }

  /* Helper computations for Charter & Fluency */
  function computeFluency() {
    const dims = ["Repo Context", "Review Gates", "Shared Skills", "Outcome Metrics"];
    const sum = state.fluencyPulse.reduce((a, b) => a + b, 0);
    let stage = "Stage 1: Individual prompting";
    if (sum >= 11) stage = "Stage 4: Domain fluency";
    else if (sum >= 9) stage = "Stage 3: Organizational fluency";
    else if (sum >= 6) stage = "Stage 2: Team fluency";

    let minIdx = 0;
    state.fluencyPulse.forEach((v, i) => {
      if (v < state.fluencyPulse[minIdx]) minIdx = i;
    });
    const priorities = [
      "Ship a <150-line root AGENTS.md, archive stale docs, and speed up local unit tests under 15s.",
      "Cap PRs under 300 lines, inspect test diffs first, and lock auth/billing paths behind CODEOWNERS.",
      "Launch a 20-minute Friday peer workflow demo (one failed run required) and store skills in Git.",
      "Replace % AI-code vanity tracking with PR review wait time, 7-day revert rate, and core customer KPIs.",
    ];
    return { sum, stage, weakestDim: dims[minIdx], priority: priorities[minIdx], dims };
  }

  function buildCustomAgentsMd() {
    const s = STACK_PRESETS[state.stackPreset] || STACK_PRESETS.ts;
    return `# Repository guide for engineers and coding agents

## Setup and verification commands
- Install: \`${s.install}\`
- Run single test file: \`${s.test}\`
- Type check and lint: \`${s.check}\`

## Repository map
- Active code: \`${s.active}\`
- Deprecated legacy (never add or copy patterns): \`${s.legacy}\`
- Linked ADRs: \`docs/adr/README.md\`

## Non-negotiable invariants
- Filter every query against tenant-owned tables by authenticated \`tenant_id\`.
- Never mock the unit under test to turn a failing assertion green.
- Past 25 turns in one thread, write a 15-line \`scratch/handoff.md\` and start a fresh session.

## Protected CODEOWNERS paths (Tier 3 review)
${state.redZone}`;
  }

  function buildCharterMarkdown() {
    const fl = computeFluency();
    const agent = CUSTOM_AGENTS[state.customAgent] || CUSTOM_AGENTS.advisor;
    const pipe = TOIL_PIPELINES[state.toilPreset] || TOIL_PIPELINES.vip;
    const stack = STACK_PRESETS[state.stackPreset] || STACK_PRESETS.ts;
    const reviewPolicy = state.smallPrCap
      ? "Max 2 open PRs/dev, <300 changed lines, " + state.reviewBlocks + "x 30-min daily review blocks"
      : "Unbounded PR size (recommended upgrade: enable <300-line cap + 2x 30m daily review windows)";

    return `# Engineering Manager AI Operating Charter

## 1. Fluency baseline and single 30-day priority
- Assessed stage: ${fl.stage} (${fl.sum}/12)
- Weakest dimension to fix first: ${fl.weakestDim}
- Committed 30-day action: ${fl.priority}

## 2. Verification, WIP, and review norms
- Flow rule: ${reviewPolicy}
- Protected Tier-3 CODEOWNERS paths: \`${state.redZone}\`
- Metrics tracked: median PR review wait, 7-day revert rate, core product KPIs (never % AI-written lines).

## 3. Repository context architecture (${stack.label})
- Root AGENTS.md (<150 lines) + linked ADRs inside \`docs/adr/\`
- Fast verification command: \`${stack.test}\`

## 4. First toil pipeline to automate behind validation gates
- Target workflow: ${pipe.name}

## 5. First custom EM agent activated in manager vault
- Agent role: ${agent.name} (${agent.desc})

## 6. Talent, hiring, and team pacing commitment
- Talent rule: ${state.talentUpgrade === "flawed-pr-and-hypothesis" ? "Require 3-line bug hypothesis before prompting + live 220-line flawed-PR interview round" : "Weekly live diff walkthroughs + open-book agent verification round"}
- Coaching focus: ${state.coachingFocus === "pacing-and-craft" ? "Cap parallel branches at 2 and hold candid 1:1 check-ins on cognitive load and craft" : "Align leadership around explicit prototype-vs-production trade-offs"}
`;
  }

  /* Render each Sticky Interactive Stage (Chapters 1 to 8) */
  function renderStickyStage(idx) {
    if (idx === 0) {
      /* Ch 1: Live Context Window Meter */
      const turns = state.handoffApplied ? 3 : state.turns;
      const rulesPct = 14;
      const filesPct = state.handoffApplied ? 16 : 22;
      const noisePct = state.handoffApplied ? 0 : Math.min(62, Math.max(0, Math.round((turns - 6) * 1.85)));
      const usedPct = Math.min(98, rulesPct + filesPct + noisePct);
      const accuracy = state.handoffApplied ? 96 : Math.max(44, Math.round(97 - Math.max(0, turns - 10) * 1.7));

      return `
        <div class="stage-bar">
          <span>Context Window Telemetry</span>
          <span class="stage-live-dot">${state.handoffApplied ? "Fresh Session" : "Turn " + turns}</span>
        </div>
        <div>
          <div class="kpi-row">
            <div class="kpi-box"><span class="kpi-label">Turn #</span><span class="kpi-val">${turns}</span></div>
            <div class="kpi-box"><span class="kpi-label">Window Used</span><span class="kpi-val ${usedPct > 72 ? "is-bad" : "is-good"}">${usedPct}%</span></div>
            <div class="kpi-box"><span class="kpi-label">Rule Accuracy</span><span class="kpi-val ${accuracy < 70 ? "is-bad" : "is-good"}">${accuracy}%</span></div>
          </div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:1rem 0 0.35rem;">Payload resent by harness on every turn:</p>
          <div class="meter-bar" role="img" aria-label="Context window breakdown">
            <div class="seg-green" style="width:${rulesPct}%">Rules</div>
            <div class="seg-slate" style="width:${filesPct}%">Files</div>
            <div class="seg-terra" style="width:${noisePct}%">${noisePct > 14 ? "Stale logs & retries" : ""}</div>
          </div>
          <div class="range-block">
            <div class="range-head"><span>Scrub conversation length</span><span class="range-val">${turns} turns</span></div>
            <input type="range" min="1" max="42" value="${turns}" data-action="turns-slider">
          </div>
          <div class="segmented-row" style="margin-top:0.75rem;">
            <button type="button" class="btn-primary pressable" style="padding:0.5rem 0.9rem;font-size:0.82rem;" data-action="apply-handoff">Write 15-line handoff.md & reset</button>
            <button type="button" class="ghost-btn pressable" data-action="simulate-rot">Jump to Turn 38 (Rot)</button>
          </div>
          <div class="inspect-note ${!state.handoffApplied && turns > 26 ? "is-danger" : ""}" style="margin-top:0.9rem;">
            ${
              state.handoffApplied
                ? "Fresh session booted cleanly from scratch/handoff.md: dead stack traces dropped to 0%, token burn fell 75%, and AGENTS.md rules sit right at the top of attention."
                : turns > 26
                ? "Context rot active: abandoned diffs and old stderr now dominate the window, causing the model to forget Turn 1 constraints."
                : "Clean early session: instructions and active files dominate the payload."
            }
          </div>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Try scrubbing past turn 30, then hit Handoff.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="0">Read full chapter</button>
        </div>`;
    }

    if (idx === 1) {
      /* Ch 2: SDLC Bottleneck & Amdahl's Law Live Simulator */
      const sp = state.speedup;
      const codeH = +(13 / sp).toFixed(1);
      const mult = 1 + (sp - 1) * 0.68;
      const revH = +(6 * mult * (state.smallPrCap ? 0.78 : 1.45)).toFixed(1);
      const planH = state.smallPrCap ? 10.5 : 7.5;
      const opsH = 9;
      const tot = planH + codeH + revH + opsH;
      const waitH = +(
        (state.reviewBlocks === 2 ? 3.2 : state.reviewBlocks === 1 ? 8.5 : 19) *
        (state.smallPrCap ? 0.85 : 1.75) *
        (1 + (mult - 1) * 0.45)
      ).toFixed(1);
      const srLoad = Math.min(28, +(revH * 1.35).toFixed(1));
      const pct = (v) => Math.max(9, Math.round((v / tot) * 100));
      const clogged = waitH > 8 || srLoad > 14;

      return `
        <div class="stage-bar">
          <span>Live SDLC Flow Simulator (Amdahl's Law)</span>
          <span class="stage-live-dot" style="color:${clogged ? "var(--danger)" : "var(--good)"}">${clogged ? "Queue Clogged" : "Balanced Flow"}</span>
        </div>
        <div>
          <div class="kpi-row">
            <div class="kpi-box"><span class="kpi-label">Coding / Dev</span><span class="kpi-val">${codeH}h</span></div>
            <div class="kpi-box"><span class="kpi-label">First-Review Wait</span><span class="kpi-val ${clogged ? "is-bad" : "is-good"}">${waitH}h</span></div>
            <div class="kpi-box"><span class="kpi-label">Senior Review Load</span><span class="kpi-val ${srLoad > 14 ? "is-bad" : "is-good"}">${srLoad}h/wk</span></div>
          </div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:0.9rem 0 0.3rem;">Weekly engineering hours split:</p>
          <div class="meter-bar">
            <div class="seg-slate" style="width:${pct(planH)}%">Plan</div>
            <div class="seg-green" style="width:${pct(codeH)}%">Code</div>
            <div class="seg-terra" style="width:${pct(revH)}%">Review ${revH}h</div>
            <div class="seg-amber" style="width:${pct(opsH)}%">Ops</div>
          </div>
          <div class="range-block">
            <div class="range-head"><span>Agent coding speedup</span><span class="range-val">${sp}x</span></div>
            <input type="range" min="1" max="4" step="0.2" value="${sp}" data-action="speedup-slider">
          </div>
          <div class="range-block">
            <div class="range-head"><span>Scheduled 30-min daily review blocks</span><span class="range-val">${state.reviewBlocks} / day</span></div>
            <input type="range" min="0" max="2" step="1" value="${state.reviewBlocks}" data-action="review-blocks-slider">
          </div>
          <label class="toggle-line" style="margin-top:0.5rem;">
            <input type="checkbox" data-action="toggle-pr-cap" ${state.smallPrCap ? "checked" : ""}>
            <span>Enforce &lt;300-line PR cap + WIP limit of 2 branches</span>
          </label>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Your settings sync live to your Operating Charter.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="1">Read full chapter</button>
        </div>`;
    }

    if (idx === 2) {
      /* Ch 3: Input Structure Comparison + Custom EM Agents */
      const examples = {
        prose: {
          label: "Freeform Chat (Low consistency)",
          code: `"Can you look over our launch plan for the webhook worker and let me know if anything looks risky?"\n\n-> Result: 500 words of generic praise and surface tips.`,
        },
        md: {
          label: "Structured Markdown (Medium-high)",
          code: `## Review webhook-dispatcher-v2 RFC\n- Skip praise.\n- List missing failure modes, retry storms, and rollback steps.\n- Max 25 words per bullet.`,
        },
        yaml: {
          label: "YAML Task Schema (High repeatability)",
          code: `task: operational_readiness_review\nservice: webhook-dispatcher-v2\nconstraints:\n  peak_rps: 1200\n  downstream_timeout: 15s\nreturn_sections: [authz_gaps, backpressure, rollback_plan]\nskip_praise: true`,
        },
      };
      const ex = examples[state.inputFormat] || examples.yaml;
      const agent = CUSTOM_AGENTS[state.customAgent] || CUSTOM_AGENTS.advisor;

      return `
        <div class="stage-bar">
          <span>Input Determinism & Custom EM Agents</span>
          <span class="stage-live-dot">Vault Ready</span>
        </div>
        <div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:0 0 0.4rem;">1. Compare prompt structure:</p>
          <div class="segmented-row" style="margin-bottom:0.65rem;">
            <button type="button" class="seg-btn pressable ${state.inputFormat === "prose" ? "active" : ""}" data-set-format="prose">Freeform Prose</button>
            <button type="button" class="seg-btn pressable ${state.inputFormat === "md" ? "active" : ""}" data-set-format="md">Markdown</button>
            <button type="button" class="seg-btn pressable ${state.inputFormat === "yaml" ? "active" : ""}" data-set-format="yaml">YAML Schema</button>
          </div>
          <div class="code-frame" style="margin-bottom:1rem;">
            <div class="code-frame-bar"><span>${esc(ex.label)}</span><button type="button" class="copy-mini pressable" data-copy="${esc(ex.code)}">Copy</button></div>
            <pre><code>${esc(ex.code)}</code></pre>
          </div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:0 0 0.4rem;">2. Preview & pick your first Custom EM Agent:</p>
          <div class="segmented-row" style="margin-bottom:0.65rem;">
            ${Object.keys(CUSTOM_AGENTS)
              .map(
                (k) =>
                  `<button type="button" class="seg-btn pressable ${state.customAgent === k ? "active" : ""}" data-set-agent="${k}">${esc(CUSTOM_AGENTS[k].name)}</button>`
              )
              .join("")}
          </div>
          <div class="code-frame">
            <div class="code-frame-bar"><span>${esc(agent.name)} prompt</span><button type="button" class="copy-mini pressable" data-copy="${esc(agent.prompt)}">Copy prompt</button></div>
            <pre><code>${esc(agent.prompt)}</code></pre>
          </div>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Keep HR, comp, and raw 1:1s strictly out of vaults.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="2">Read full chapter</button>
        </div>`;
    }

    if (idx === 3) {
      /* Ch 4: Interactive Repo Knowledge Graph + Live AGENTS.md */
      const node = REPO_NODES[state.selectedRepoNode] || REPO_NODES.root;
      const agentsMd = buildCustomAgentsMd();

      return `
        <div class="stage-bar">
          <span>Context-First Repo Graph & AGENTS.md</span>
          <span class="stage-live-dot">${esc(STACK_PRESETS[state.stackPreset].label)}</span>
        </div>
        <div>
          <p style="font-size:0.78rem;color:var(--ink-muted);margin:0 0 0.45rem;">Click any node to see how an agent reads it on Turn 1:</p>
          <div class="node-btn-grid">
            ${Object.keys(REPO_NODES)
              .map((k) => {
                const n = REPO_NODES[k];
                return `<button type="button" class="node-card pressable ${n.rot ? "is-rot" : ""} ${state.selectedRepoNode === k ? "active" : ""}" data-repo-node="${k}">
                  <span class="node-card-path">${esc(n.path)}</span>
                  <span class="node-card-meta">${esc(n.meta)}</span>
                </button>`;
              })
              .join("")}
          </div>
          <div class="inspect-note ${node.rot ? "is-danger" : ""}" style="margin:0.75rem 0;">${esc(node.note)}</div>
          <div class="segmented-row" style="margin-bottom:0.55rem;">
            ${Object.keys(STACK_PRESETS)
              .map(
                (k) =>
                  `<button type="button" class="seg-btn pressable ${state.stackPreset === k ? "active" : ""}" data-set-stack="${k}">${esc(STACK_PRESETS[k].label)}</button>`
              )
              .join("")}
          </div>
          <div class="code-frame">
            <div class="code-frame-bar"><span>Custom AGENTS.md (${agentsMd.split("\n").length} lines)</span><button type="button" class="copy-mini pressable" data-copy="${esc(agentsMd)}">Copy AGENTS.md</button></div>
            <pre><code>${esc(agentsMd)}</code></pre>
          </div>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Linked ADRs + fast tests beat 900-line manuals.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="3">Read full chapter</button>
        </div>`;
    }

    if (idx === 4) {
      /* Ch 5: Interactive Live Flawed-PR Mini-Audit */
      const foundCount = state.foundPrBugs.length;
      return `
        <div class="stage-bar">
          <span>Interactive Interview Challenge: Spot the 2 Silent Bugs</span>
          <span class="stage-live-dot">${foundCount} / 2 Found</span>
        </div>
        <div>
          <p style="font-size:0.84rem;color:var(--ink-secondary);margin:0 0 0.65rem;">Click the two lines in this AI-generated PR that pass CI while shipping a production data leak:</p>
          <div class="code-frame" style="padding:0.5rem;">
            ${PR_AUDIT_LINES.map((ln) => {
              const isFound = state.foundPrBugs.includes(ln.n);
              const isWrong = state.wrongPrLine === ln.n;
              return `<button type="button" class="pr-code-line ${isFound ? "found-bug" : ""} ${isWrong ? "wrong-click" : ""}" data-pr-line="${ln.n}">
                <span style="opacity:0.45;min-width:1.2rem;">${ln.n}</span>
                <span>${esc(ln.code)}</span>
              </button>`;
            }).join("")}
          </div>
          <div style="margin-top:0.85rem;display:flex;flex-direction:column;gap:0.5rem;">
            ${
              state.foundPrBugs.length
                ? state.foundPrBugs
                    .map((n) => {
                      const item = PR_AUDIT_LINES.find((x) => x.n === n);
                      return `<div class="consequence-card is-best" style="margin:0;">${esc(item.msg)}</div>`;
                    })
                    .join("")
                : `<div class="inspect-note">Hint: inspect the SQL query on line 3 and the unit test setup on line 7. This is the exact live review round replacing closed-book algorithm trivia.</div>`
            }
            ${
              state.wrongPrLine
                ? `<div class="inspect-note is-danger">Line ${state.wrongPrLine} is fine structurally. Look for missing tenant isolation or mocked-out verification.</div>`
                : ""
            }
          </div>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Great interviews test verification & system judgment.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="4">Read full chapter</button>
        </div>`;
    }

    if (idx === 5) {
      /* Ch 6: Interactive 4-Stage Fluency Mountain + 4-Tap Pulse */
      const fl = computeFluency();
      const stageIdx = fl.sum >= 11 ? 3 : fl.sum >= 9 ? 2 : fl.sum >= 6 ? 1 : 0;
      const pinCoords = [
        { x: 62, y: 120 },
        { x: 175, y: 88 },
        { x: 290, y: 54 },
        { x: 405, y: 24 },
      ][stageIdx];

      return `
        <div class="stage-bar">
          <span>Squad AI Fluency Pulse</span>
          <span class="stage-live-dot">${esc(fl.stage)}</span>
        </div>
        <div>
          <div class="svg-stage-box" style="margin-bottom:0.85rem;">
            <svg viewBox="0 0 460 148" style="width:100%;height:auto;display:block;">
              <path d="M 30 132 C 120 128, 130 92, 175 88 C 230 82, 240 58, 290 54 C 350 48, 360 28, 425 22" fill="none" stroke="var(--line-strong)" stroke-width="2.5" stroke-dasharray="5 5"/>
              <path d="M 30 132 C 120 128, 130 92, 175 88 C 230 82, 240 58, 290 54 C 350 48, 360 28, 425 22" fill="none" stroke="var(--accent)" stroke-width="3" stroke-dasharray="480" stroke-dashoffset="${Math.round(480 * (1 - (stageIdx + 1) / 4))}" style="transition:stroke-dashoffset 320ms var(--ease-out);"/>
              <circle cx="${pinCoords.x}" cy="${pinCoords.y}" r="8" fill="var(--accent)" style="transition:cx 260ms var(--ease-out), cy 260ms var(--ease-out);"/>
              <text x="62" y="142" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="monospace">S1 Indiv</text>
              <text x="175" y="142" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="monospace">S2 Team</text>
              <text x="290" y="142" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="monospace">S3 Org</text>
              <text x="405" y="142" text-anchor="middle" font-size="10" fill="var(--ink-muted)" font-family="monospace">S4 Domain</text>
            </svg>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.45rem;">
            ${fl.dims
              .map(
                (dim, dIdx) => `
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;font-size:0.82rem;">
                <span style="font-weight:600;">${esc(dim)}</span>
                <div class="segmented-row">
                  ${["Ad-hoc", "Team std", "Automated"]
                    .map(
                      (lbl, vIdx) =>
                        `<button type="button" class="seg-btn pressable ${state.fluencyPulse[dIdx] === vIdx + 1 ? "active" : ""}" style="padding:0.2rem 0.55rem;font-size:0.72rem;" data-pulse-dim="${dIdx}" data-pulse-val="${vIdx + 1}">${lbl}</button>`
                    )
                    .join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>
          <div class="consequence-card is-best" style="margin-top:0.85rem;">
            <strong>Your single 30-day priority (${esc(fl.weakestDim)}):</strong>
            ${esc(fl.priority)}
          </div>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Saves straight into your Charter below.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="5">Read full chapter</button>
        </div>`;
    }

    if (idx === 6) {
      /* Ch 7: 5-Rung Confidence Ladder + Live Toil Pipeline */
      const activeRung = LADDER_RUNGS.find((r) => r.n === state.ladderRung) || LADDER_RUNGS[2];
      const pipe = TOIL_PIPELINES[state.toilPreset] || TOIL_PIPELINES.vip;

      return `
        <div class="stage-bar">
          <span>Review Confidence Ladder & Toil Pipelines</span>
          <span class="stage-live-dot">Rung ${activeRung.n} / 5</span>
        </div>
        <div>
          <div class="ladder-stack">
            ${LADDER_RUNGS.map(
              (r) => `<button type="button" class="ladder-rung pressable ${state.ladderRung === r.n ? "active" : ""}" data-set-rung="${r.n}">
                <span>${esc(r.title)}</span>
                <span style="font-family:var(--font-mono);font-size:0.7rem;">0${r.n}</span>
              </button>`
            ).join("")}
          </div>
          <div class="inspect-note" style="margin:0.75rem 0;">${esc(activeRung.catches)}</div>
          <p style="font-size:0.76rem;color:var(--ink-muted);margin:0.5rem 0 0.35rem;">Pick a staged toil pipeline for your squad:</p>
          <div class="segmented-row" style="margin-bottom:0.5rem;">
            ${Object.keys(TOIL_PIPELINES)
              .map(
                (k) =>
                  `<button type="button" class="seg-btn pressable ${state.toilPreset === k ? "active" : ""}" data-set-toil="${k}">${esc(TOIL_PIPELINES[k].name)}</button>`
              )
              .join("")}
          </div>
          <div class="mermaid-card" style="margin:0.4rem 0 0;padding:0.65rem;">
            <div class="mermaid-source" data-mermaid="${esc(pipe.mmd)}"><pre><code>${esc(pipe.mmd)}</code></pre></div>
          </div>
        </div>
        <div class="stage-footer-row">
          <span style="font-size:0.76rem;color:var(--ink-muted);">Guardrails unlock 48-hour sandboxed spikes safely.</span>
          <button type="button" class="ghost-btn pressable" data-open-chapter="6">Read full chapter</button>
        </div>`;
    }

    /* Ch 8: Prototype vs Production Iceberg + Exec Trade-off Script */
    const execScript =
      '"With coding agents we can prototype both onboarding flows by Thursday and validate them with six customers next week. Hardening the winner with SSO edge cases, tenant isolation, audit logs, and zero-downtime migration still takes three sprints unless we defer reporting."';
    const oneOnOneScript =
      '"Which parts of your week got better with coding agents, and which parts feel more mentally taxing? Where do you feel pressure to merge faster than feels safe for production?"';

    return `
      <div class="stage-bar">
        <span>Demo vs Production Reality & Coaching Scripts</span>
        <span class="stage-live-dot">${state.icebergMode === "demo" ? "Surface Demo" : "Full Iceberg"}</span>
      </div>
      <div>
        <div class="segmented-row" style="margin-bottom:0.75rem;">
          <button type="button" class="seg-btn pressable ${state.icebergMode === "demo" ? "active" : ""}" data-set-iceberg="demo">What the 5-min demo showed</button>
          <button type="button" class="seg-btn pressable ${state.icebergMode === "prod" ? "active" : ""}" data-set-iceberg="prod">What production requires</button>
        </div>
        <div class="svg-stage-box" style="margin-bottom:0.85rem;">
          <svg viewBox="0 0 460 175" style="width:100%;height:auto;display:block;">
            <line x1="16" y1="58" x2="444" y2="58" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 4"/>
            <text x="24" y="50" font-size="10" fill="var(--accent)" font-family="monospace">WATERLINE (STAKEHOLDER DEMO)</text>
            <polygon points="180,58 230,14 280,58" fill="var(--good-tint)" stroke="var(--good)" stroke-width="2"/>
            <text x="230" y="45" text-anchor="middle" font-size="11" font-weight="600" fill="var(--good)">Happy-path UI</text>
            <g style="opacity:${state.icebergMode === "prod" ? "1" : "0.18"};transition:opacity 240ms var(--ease-out);">
              <polygon points="180,58 280,58 340,162 120,162" fill="var(--accent-tint)" stroke="var(--accent)" stroke-width="2"/>
              <text x="230" y="88" text-anchor="middle" font-size="11" fill="var(--ink-primary)">Authz &amp; Tenant Isolation</text>
              <text x="230" y="110" text-anchor="middle" font-size="11" fill="var(--ink-primary)">Migrations, Retries &amp; Rollback</text>
              <text x="230" y="132" text-anchor="middle" font-size="11" fill="var(--ink-primary)">CI Integration Tests &amp; Alerts</text>
              <text x="230" y="152" text-anchor="middle" font-size="11" font-weight="600" fill="var(--accent)">3:00 AM On-Call Ownership</text>
            </g>
          </svg>
        </div>
        <div class="code-frame">
          <div class="code-frame-bar">
            <span>${state.coachingFocus === "pacing-and-craft" ? "Candid 1:1 Check-In Script" : "Executive Trade-Off Script"}</span>
            <button type="button" class="copy-mini pressable" data-copy="${esc(state.coachingFocus === "pacing-and-craft" ? oneOnOneScript : execScript)}">Copy script</button>
          </div>
          <pre style="white-space:pre-wrap;"><code>${esc(state.coachingFocus === "pacing-and-craft" ? oneOnOneScript : execScript)}</code></pre>
        </div>
      </div>
      <div class="stage-footer-row">
        <span style="font-size:0.76rem;color:var(--ink-muted);">Honest trade-offs build executive and team trust.</span>
        <button type="button" class="ghost-btn pressable" data-open-chapter="7">Read full chapter</button>
      </div>`;
  }

  /* Render Beat 3 (Quick Charter Lock-In per chapter) */
  function renderCharterBeat(idx) {
    if (idx === 0) {
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">Name your repository's Red-Zone directories</h3>
        <p class="beat-body">Paths where coding agents must never merge without senior human sign-off.</p>
        <input type="text" class="input-box" style="width:100%;padding:0.55rem 0.7rem;border-radius:6px;border:1px solid var(--line-strong);background:var(--bg-page);" value="${esc(state.redZone)}" data-action="set-redzone" aria-label="Red zone paths">`;
    }
    if (idx === 1) {
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">Set your squad's review SLA</h3>
        <p class="beat-body">Use the simulator on the right to balance review load, then lock it in.</p>
        <button type="button" class="btn-secondary pressable" data-action="apply-recommended-flow">Apply balanced defaults (&lt;300 lines, 2x 30m review blocks)</button>`;
    }
    if (idx === 2) {
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">Selected EM agent: ${esc(CUSTOM_AGENTS[state.customAgent].name)}</h3>
        <p class="beat-body">Switch between the four agent prompts on the right to pick the first one you will wire to your local manager vault.</p>`;
    }
    if (idx === 3) {
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">Custom AGENTS.md queued for ${esc(STACK_PRESETS[state.stackPreset].label)}</h3>
        <p class="beat-body">Toggle your stack preset on the right to tailor your starter file, then copy it straight into Git.</p>`;
    }
    if (idx === 4) {
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">Pick your next hiring &amp; mentoring upgrade</h3>
        <div class="segmented-row">
          <button type="button" class="seg-btn pressable ${state.talentUpgrade === "flawed-pr-and-hypothesis" ? "active" : ""}" data-set-talent="flawed-pr-and-hypothesis">Flawed-PR interview + bug hypothesis rule</button>
          <button type="button" class="seg-btn pressable ${state.talentUpgrade === "live-walkthroughs" ? "active" : ""}" data-set-talent="live-walkthroughs">Live diff walkthroughs + open-book build round</button>
        </div>`;
    }
    if (idx === 5) {
      const fl = computeFluency();
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">Single 30-day priority locked: ${esc(fl.weakestDim)}</h3>
        <p class="beat-body">Adjust the 4 pulse taps on the right to match your real squad; your Charter auto-updates with one focused target.</p>`;
    }
    if (idx === 6) {
      const pipe = TOIL_PIPELINES[state.toilPreset];
      return `
        <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
        <h3 class="beat-heading">First toil pipeline chosen: ${esc(pipe.name)}</h3>
        <p class="beat-body">Automate one low-risk stage behind a deterministic script gate and measure hours saved across ten real runs.</p>`;
    }
    return `
      <div class="beat-label"><span>Step 03 · Lock into your charter</span></div>
      <h3 class="beat-heading">Choose your Monday conversation focus</h3>
      <div class="segmented-row">
        <button type="button" class="seg-btn pressable ${state.coachingFocus === "pacing-and-craft" ? "active" : ""}" data-set-coaching="pacing-and-craft">1:1 Pacing &amp; Craft Check-in</button>
        <button type="button" class="seg-btn pressable ${state.coachingFocus === "exec-tradeoff" ? "active" : ""}" data-set-coaching="exec-tradeoff">Exec Prototype vs Prod Trade-off</button>
      </div>`;
  }

  /* Render top milestone rail & charter score */
  function renderTopRail() {
    const rail = document.getElementById("chapter-rail");
    const solvedCount = Object.keys(state.scenarios).length;
    const scoreEl = document.getElementById("charter-score");
    const charterBtn = document.getElementById("charter-jump-btn");
    if (scoreEl) scoreEl.textContent = solvedCount + "/8";
    if (charterBtn) charterBtn.classList.toggle("has-progress", solvedCount > 0);
    if (!rail) return;

    rail.innerHTML = CHAPTERS.map((ch, i) => {
      const solved = state.scenarios["ch" + i] !== undefined;
      const active = state.activeChapter === i;
      return `<button type="button" class="rail-pill pressable ${solved ? "is-solved" : ""} ${active ? "is-active" : ""}" data-scroll-to="#chapter-${i + 1}" title="Chapter ${ch.num}: ${esc(ch.short)}">
        <span>${ch.num}</span>
        <span class="rail-pill-text">${esc(ch.short)}</span>
      </button>`;
    }).join("");
  }

  /* Render the Complete Scrollytelling Page */
  function renderPage() {
    const root = document.getElementById("journey-root");
    if (!root) return;

    const solvedCount = Object.keys(state.scenarios).length;
    const fl = computeFluency();
    const charterMd = buildCharterMarkdown();
    const agentsMd = buildCustomAgentsMd();

    let html = `
      <section id="hero" class="hero-section">
        <div id="hero-parallax-layer" class="hero-parallax-layer" aria-hidden="true">
          <svg viewBox="0 0 1200 720" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="arch-grid" width="80" height="80" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 80" fill="none" stroke="var(--line-soft)" stroke-width="1"/>
              </pattern>
            </defs>
            <rect width="1200" height="720" fill="url(#arch-grid)"/>
            <path d="M -40 580 C 260 540, 420 340, 680 280 C 900 230, 1020 120, 1240 90" fill="none" stroke="var(--accent)" stroke-opacity="0.22" stroke-width="2"/>
            <path d="M -40 640 C 300 600, 500 410, 760 350 C 960 305, 1080 210, 1240 180" fill="none" stroke="var(--good)" stroke-opacity="0.18" stroke-width="1.5" stroke-dasharray="6 6"/>
          </svg>
        </div>

        <div id="hero-inner" class="hero-inner">
          <p class="kicker">Interactive Field Journey · 8 Chapters</p>
          <h1 class="hero-title">Lead engineering teams that get stronger with AI.</h1>
          <p class="hero-lead">
            Scroll through the eight real shifts reshaping engineering management alongside Codex, Claude Code, and Antigravity. Make live leadership calls, test bottlenecks, and finish with your own Team Operating Charter.
          </p>
          <div class="hero-actions">
            <button type="button" class="btn-primary pressable" data-scroll-to="#chapter-1">Begin Chapter 01 ↓</button>
            <button type="button" class="btn-secondary pressable" data-open-drawer="slides">26-Slide Deck</button>
            <button type="button" class="btn-secondary pressable" data-open-drawer="master">Master Manual</button>
          </div>
          <div class="hero-roadmap-preview">
            ${CHAPTERS.map(
              (ch, i) => `
              <button type="button" class="hero-mile-chip pressable" data-scroll-to="#chapter-${i + 1}">
                <span class="hero-mile-num">${ch.num} ${state.scenarios["ch" + i] !== undefined ? "· done" : ""}</span>
                <span class="hero-mile-name">${esc(ch.short)}</span>
              </button>`
            ).join("")}
          </div>
        </div>
        <div class="scroll-cue" aria-hidden="true">Scroll to unfold the journey ↓</div>
      </section>`;

    CHAPTERS.forEach((ch, idx) => {
      const chosen = state.scenarios["ch" + idx];
      const chosenOpt = chosen !== undefined ? ch.scenario.options[chosen] : null;

      html += `
        <section id="chapter-${idx + 1}" class="story-chapter" data-chapter-idx="${idx}">
          <div class="chapter-grid">
            <div class="chapter-narrative">
              <div class="chapter-header">
                <span class="chapter-num-tag">Chapter ${ch.num} of 08</span>
                <h2 class="chapter-title">${esc(ch.title)}</h2>
                <p class="chapter-summary">${esc(ch.summary)}</p>
              </div>

              <div class="beat-card">
                <div class="beat-label"><span>Step 01 · The mental model</span></div>
                <h3 class="beat-heading">${esc(ch.shiftHeading)}</h3>
                <p class="beat-body" style="margin-bottom:0;">${esc(ch.shiftBody)}</p>
              </div>

              <div class="beat-card" id="scenario-card-${idx}">
                <div class="beat-label">
                  <span>Step 02 · Make the call</span>
                  ${chosenOpt ? `<span class="solved-tag">${chosenOpt.best ? "Strong call" : "Reviewed"}</span>` : ""}
                </div>
                <h3 class="beat-heading">${esc(ch.scenario.prompt)}</h3>
                <div class="choice-list">
                  ${ch.scenario.options
                    .map((opt, oIdx) => {
                      const cls =
                        chosen === oIdx ? (opt.best ? "is-best" : "is-warn") : "";
                      return `<button type="button" class="choice-btn pressable ${cls}" data-choose-ch="${idx}" data-choose-opt="${oIdx}">
                        <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                        <span>${esc(opt.label)}</span>
                      </button>`;
                    })
                    .join("")}
                </div>
                ${
                  chosenOpt
                    ? `<div class="consequence-card ${chosenOpt.best ? "is-best" : ""}">
                        <strong>${chosenOpt.best ? "Why this scales:" : "Second-order trap:"}</strong>
                        ${esc(chosenOpt.result)}
                      </div>`
                    : ""
                }
              </div>

              <div class="beat-card" id="charter-beat-${idx}">
                ${renderCharterBeat(idx)}
              </div>
            </div>

            <aside class="sticky-stage" id="sticky-stage-${idx}" aria-label="Interactive canvas for chapter ${ch.num}">
              ${renderStickyStage(idx)}
            </aside>
          </div>
        </section>`;
    });

    /* Finish Line: Personal Operating Charter */
    html += `
      <section id="chapter-charter" class="charter-section" data-chapter-idx="8">
        <div class="charter-panel">
          <p class="kicker">Journey Finish Line · Live Artifact</p>
          <h2 class="chapter-title" style="margin-bottom:0.5rem;">Your Engineering Manager Operating Charter</h2>
          <p class="chapter-summary" style="max-width:62ch;">
            Built directly from the choices you made across Chapters 01–08 (${solvedCount}/8 leadership scenarios solved). Copy this charter into your team repo or share it at your next sprint planning.
          </p>

          <div class="charter-grid" id="charter-summary-grid">
            <div class="charter-item"><span class="charter-item-k">Assessed Fluency &amp; Priority</span><span class="charter-item-v">${esc(fl.stage)} · Fix ${esc(fl.weakestDim)}</span></div>
            <div class="charter-item"><span class="charter-item-k">Review &amp; WIP Guardrail</span><span class="charter-item-v">${state.smallPrCap ? "<300 lines · " + state.reviewBlocks + "x daily blocks" : "Enable <300-line cap in Chapter 02"}</span></div>
            <div class="charter-item"><span class="charter-item-k">First Toil Pipeline</span><span class="charter-item-v">${esc(TOIL_PIPELINES[state.toilPreset].name)}</span></div>
            <div class="charter-item"><span class="charter-item-k">First Custom EM Agent</span><span class="charter-item-v">${esc(CUSTOM_AGENTS[state.customAgent].name)}</span></div>
          </div>

          <div class="code-frame" style="margin-bottom:1rem;">
            <div class="code-frame-bar">
              <span>AI-TEAM-CHARTER.md</span>
              <div style="display:flex;gap:0.4rem;">
                <button type="button" class="copy-mini pressable" data-copy="${esc(charterMd)}">Copy Charter</button>
                <button type="button" class="copy-mini pressable" data-download-charter>Download .md</button>
              </div>
            </div>
            <pre><code id="charter-md-code">${esc(charterMd)}</code></pre>
          </div>

          <div class="hero-actions" style="margin-bottom:0;">
            <button type="button" class="btn-primary pressable" data-copy="${esc(agentsMd)}">Copy Custom AGENTS.md</button>
            <button type="button" class="btn-secondary pressable" data-open-drawer="slides">Launch 26-Slide Workshop Deck</button>
            <button type="button" class="btn-secondary pressable" data-open-drawer="templates">Browse All 7 Templates</button>
          </div>
        </div>
      </section>`;

    root.innerHTML = html;
    renderTopRail();
    setupObservers();
    hydrateMermaid();
  }

  /* Surgical partial updates so scrolling never jumps! */
  function refreshChapter(idx) {
    const stageEl = document.getElementById("sticky-stage-" + idx);
    if (stageEl) stageEl.innerHTML = renderStickyStage(idx);

    const beatEl = document.getElementById("charter-beat-" + idx);
    if (beatEl) beatEl.innerHTML = renderCharterBeat(idx);

    const ch = CHAPTERS[idx];
    const scenEl = document.getElementById("scenario-card-" + idx);
    if (ch && scenEl) {
      const chosen = state.scenarios["ch" + idx];
      const chosenOpt = chosen !== undefined ? ch.scenario.options[chosen] : null;
      scenEl.innerHTML = `
        <div class="beat-label">
          <span>Step 02 · Make the call</span>
          ${chosenOpt ? `<span class="solved-tag">${chosenOpt.best ? "Strong call" : "Reviewed"}</span>` : ""}
        </div>
        <h3 class="beat-heading">${esc(ch.scenario.prompt)}</h3>
        <div class="choice-list">
          ${ch.scenario.options
            .map((opt, oIdx) => {
              const cls = chosen === oIdx ? (opt.best ? "is-best" : "is-warn") : "";
              return `<button type="button" class="choice-btn pressable ${cls}" data-choose-ch="${idx}" data-choose-opt="${oIdx}">
                <span class="choice-letter">${String.fromCharCode(65 + oIdx)}</span>
                <span>${esc(opt.label)}</span>
              </button>`;
            })
            .join("")}
        </div>
        ${
          chosenOpt
            ? `<div class="consequence-card ${chosenOpt.best ? "is-best" : ""}">
                <strong>${chosenOpt.best ? "Why this scales:" : "Second-order trap:"}</strong>
                ${esc(chosenOpt.result)}
              </div>`
            : ""
        }`;
    }

    refreshCharterSection();
    renderTopRail();
    hydrateMermaid();
  }

  function refreshCharterSection() {
    const fl = computeFluency();
    const grid = document.getElementById("charter-summary-grid");
    if (grid) {
      grid.innerHTML = `
        <div class="charter-item"><span class="charter-item-k">Assessed Fluency &amp; Priority</span><span class="charter-item-v">${esc(fl.stage)} · Fix ${esc(fl.weakestDim)}</span></div>
        <div class="charter-item"><span class="charter-item-k">Review &amp; WIP Guardrail</span><span class="charter-item-v">${state.smallPrCap ? "<300 lines · " + state.reviewBlocks + "x daily blocks" : "Enable <300-line cap in Chapter 02"}</span></div>
        <div class="charter-item"><span class="charter-item-k">First Toil Pipeline</span><span class="charter-item-v">${esc(TOIL_PIPELINES[state.toilPreset].name)}</span></div>
        <div class="charter-item"><span class="charter-item-k">First Custom EM Agent</span><span class="charter-item-v">${esc(CUSTOM_AGENTS[state.customAgent].name)}</span></div>`;
    }
    const codeEl = document.getElementById("charter-md-code");
    if (codeEl) codeEl.textContent = buildCharterMarkdown();
  }

  /* Opt-In Slide-Over Reference Drawer */
  function renderDrawer() {
    const backdrop = document.getElementById("drawer-backdrop");
    const tabsEl = document.getElementById("drawer-tabs");
    const bodyEl = document.getElementById("drawer-body");
    if (!backdrop || !tabsEl || !bodyEl) return;

    backdrop.hidden = !state.drawerOpen;
    document.body.classList.toggle("drawer-open", state.drawerOpen);
    if (lenis) {
      if (state.drawerOpen) lenis.stop();
      else lenis.start();
    }
    if (!state.drawerOpen) return;
    bodyEl.scrollTop = 0;

    const tabs = [
      { id: "slides", label: "26-Slide Deck" },
      { id: "chapter", label: "Chapter Notes" },
      { id: "master", label: "Master Manual" },
      { id: "templates", label: "Templates (7)" },
    ];
    tabsEl.innerHTML = tabs
      .map(
        (t) =>
          `<button type="button" class="seg-btn pressable ${state.drawerMode === t.id ? "active" : ""}" data-drawer-tab="${t.id}">${t.label}</button>`
      )
      .join("");

    if (state.drawerMode === "slides") {
      const slides = DATA.slides || [];
      const idx = Math.max(0, Math.min(slides.length - 1, state.slideIdx));
      const slide = slides[idx];
      const cli = "npx --yes @marp-team/marp-cli@latest notes/slides.marp.md --pdf -o notes/slides.pdf";
      bodyEl.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.9rem;gap:0.5rem;flex-wrap:wrap;">
          <div style="display:flex;gap:0.4rem;align-items:center;">
            <button type="button" class="ghost-btn pressable" data-slide-step="-1" ${idx === 0 ? "disabled" : ""}>Prev</button>
            <span style="font-family:var(--font-mono);font-size:0.78rem;">Slide ${idx + 1} / ${slides.length}</span>
            <button type="button" class="ghost-btn pressable" data-slide-step="1" ${idx === slides.length - 1 ? "disabled" : ""}>Next</button>
          </div>
          <button type="button" class="ghost-btn pressable" data-copy="${esc(cli)}">Copy Marp PDF export CLI</button>
        </div>
        <div class="slide-box ${slide.isLead ? "is-lead" : ""}">
          <div class="prose">${renderMarkdown(slide.markdown)}</div>
          <div style="font-family:var(--font-mono);font-size:0.7rem;color:#6e7781;padding-top:0.5rem;border-top:1px solid rgba(120,120,120,0.2);display:flex;justify-content:space-between;">
            <span>AI Engineering Manager Workshop</span><span>${idx + 1} / ${slides.length}</span>
          </div>
        </div>
        ${
          slide.notes
            ? `<div class="inspect-note" style="margin-top:0.9rem;"><strong>Speaker note:</strong> ${esc(slide.notes)}</div>`
            : ""
        }`;
    } else if (state.drawerMode === "chapter") {
      const mod = DATA.modules[state.drawerChapterIdx] || DATA.modules[0];
      bodyEl.innerHTML = `
        <div class="segmented-row" style="margin-bottom:1.15rem;">
          ${DATA.modules
            .map(
              (m, i) =>
                `<button type="button" class="seg-btn pressable ${i === state.drawerChapterIdx ? "active" : ""}" data-open-chapter="${i}">0${m.number}</button>`
            )
            .join("")}
        </div>
        <div class="prose">${renderMarkdown(mod.markdown)}</div>`;
    } else if (state.drawerMode === "master") {
      bodyEl.innerHTML = `<div class="prose">${renderMarkdown(DATA.masterNotes ? DATA.masterNotes.markdown : "")}</div>`;
    } else {
      const tpl = DATA.templates.find((t) => t.id === state.drawerTemplateId) || DATA.templates[0];
      bodyEl.innerHTML = `
        <div class="segmented-row" style="margin-bottom:1rem;">
          ${DATA.templates
            .map(
              (t) =>
                `<button type="button" class="seg-btn pressable ${t.id === tpl.id ? "active" : ""}" data-drawer-tpl="${esc(t.id)}">${esc(t.title.slice(0, 26))}</button>`
            )
            .join("")}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.85rem;">
          <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--ink-muted);">${esc(tpl.path)}</span>
          <button type="button" class="btn-secondary pressable" style="padding:0.38rem 0.75rem;font-size:0.8rem;" data-copy="${esc(tpl.markdown)}">Copy full Markdown</button>
        </div>
        <div class="prose">${renderMarkdown(tpl.markdown)}</div>`;
    }

    hydrateMermaid();
  }

  /* Intersection Observer for Progressive Disclosure & Active Chapter Rail */
  function setupObservers() {
    const beats = document.querySelectorAll(".beat-card");
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      beats.forEach((b) => b.classList.add("is-visible"));
    } else {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObs.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
      );
      beats.forEach((b) => revealObs.observe(b));
    }

    if ("IntersectionObserver" in window) {
      const chapterObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = Number(entry.target.getAttribute("data-chapter-idx"));
              if (!isNaN(idx) && idx !== state.activeChapter) {
                state.activeChapter = idx;
                renderTopRail();
              }
            }
          });
        },
        { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
      );
      document.querySelectorAll(".story-chapter").forEach((sec) => chapterObs.observe(sec));
    }
  }

  /* Unified requestAnimationFrame Loop: Lenis + SVG Trail Draw + Hero Parallax */
  function startSmoothLoop() {
    const trail = document.getElementById("trail-active-path");
    const heroLayer = document.getElementById("hero-parallax-layer");
    const heroInner = document.getElementById("hero-inner");

    let trailLen = 800;
    if (trail && typeof trail.getTotalLength === "function") {
      trailLen = trail.getTotalLength();
      trail.style.strokeDasharray = String(trailLen);
      trail.style.strokeDashoffset = String(trailLen);
    }

    if (!prefersReducedMotion && typeof window.Lenis === "function") {
      lenis = new window.Lenis({
        lerp: 0.095,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
    }

    function tick(time) {
      if (lenis) lenis.raf(time);

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
      if (trail) {
        trail.style.strokeDashoffset = (trailLen * (1 - progress)).toFixed(2);
      }

      if (!prefersReducedMotion && scrollY < window.innerHeight * 1.2) {
        if (heroLayer) {
          heroLayer.style.transform = "translate3d(0, " + (scrollY * 0.22).toFixed(1) + "px, 0)";
        }
        if (heroInner) {
          const fade = Math.max(0, 1 - scrollY / (window.innerHeight * 0.85));
          heroInner.style.opacity = fade.toFixed(3);
          heroInner.style.transform = "translate3d(0, " + (scrollY * 0.08).toFixed(1) + "px, 0)";
        }
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  function smoothScrollTo(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    if (lenis && !prefersReducedMotion) {
      lenis.scrollTo(target, { offset: -54 });
    } else {
      target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }

  /* Mermaid SVG Hydration */
  let mmdCount = 0;
  async function hydrateMermaid() {
    if (!window.mermaid) return;
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    window.mermaid.initialize({
      startOnLoad: false,
      theme: dark ? "dark" : "neutral",
      securityLevel: "strict",
      fontFamily: '"Plus Jakarta Sans", -apple-system, sans-serif',
    });
    const nodes = document.querySelectorAll(".mermaid-source[data-mermaid]");
    for (const node of nodes) {
      const code = node.getAttribute("data-mermaid");
      if (!code) continue;
      try {
        mmdCount += 1;
        const res = await window.mermaid.render("mmd-" + mmdCount, code);
        node.innerHTML = res.svg;
      } catch (_) {}
    }
  }

  /* Theme */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = theme === "dark" ? "Light" : "Dark";
    hydrateMermaid();
  }

  /* Delegated Events */
  function bindEvents() {
    document.addEventListener("click", function (e) {
      const scrollBtn = e.target.closest("[data-scroll-to]");
      if (scrollBtn) {
        smoothScrollTo(scrollBtn.getAttribute("data-scroll-to"));
        return;
      }

      const chooseBtn = e.target.closest("[data-choose-ch]");
      if (chooseBtn) {
        const ch = Number(chooseBtn.getAttribute("data-choose-ch"));
        const opt = Number(chooseBtn.getAttribute("data-choose-opt"));
        state.scenarios["ch" + ch] = opt;
        persist();
        refreshChapter(ch);
        return;
      }

      const actionBtn = e.target.closest("[data-action]");
      if (actionBtn) {
        const act = actionBtn.getAttribute("data-action");
        if (act === "apply-handoff") {
          state.handoffApplied = true;
          refreshChapter(0);
          return;
        }
        if (act === "simulate-rot") {
          state.handoffApplied = false;
          state.turns = 38;
          refreshChapter(0);
          return;
        }
        if (act === "apply-recommended-flow") {
          state.smallPrCap = true;
          state.reviewBlocks = 2;
          persist();
          refreshChapter(1);
          return;
        }
      }

      const fmtBtn = e.target.closest("[data-set-format]");
      if (fmtBtn) {
        state.inputFormat = fmtBtn.getAttribute("data-set-format");
        withTransition(() => refreshChapter(2));
        return;
      }

      const agBtn = e.target.closest("[data-set-agent]");
      if (agBtn) {
        state.customAgent = agBtn.getAttribute("data-set-agent");
        persist();
        withTransition(() => refreshChapter(2));
        return;
      }

      const nodeBtn = e.target.closest("[data-repo-node]");
      if (nodeBtn) {
        state.selectedRepoNode = nodeBtn.getAttribute("data-repo-node");
        refreshChapter(3);
        return;
      }

      const stackBtn = e.target.closest("[data-set-stack]");
      if (stackBtn) {
        state.stackPreset = stackBtn.getAttribute("data-set-stack");
        persist();
        refreshChapter(3);
        return;
      }

      const prLineBtn = e.target.closest("[data-pr-line]");
      if (prLineBtn) {
        const n = Number(prLineBtn.getAttribute("data-pr-line"));
        const item = PR_AUDIT_LINES.find((x) => x.n === n);
        if (item && item.bug) {
          if (!state.foundPrBugs.includes(n)) state.foundPrBugs.push(n);
          state.wrongPrLine = null;
          persist();
        } else {
          state.wrongPrLine = n;
        }
        refreshChapter(4);
        return;
      }

      const talentBtn = e.target.closest("[data-set-talent]");
      if (talentBtn) {
        state.talentUpgrade = talentBtn.getAttribute("data-set-talent");
        persist();
        refreshChapter(4);
        return;
      }

      const pulseBtn = e.target.closest("[data-pulse-dim]");
      if (pulseBtn) {
        const d = Number(pulseBtn.getAttribute("data-pulse-dim"));
        const v = Number(pulseBtn.getAttribute("data-pulse-val"));
        state.fluencyPulse[d] = v;
        persist();
        refreshChapter(5);
        return;
      }

      const rungBtn = e.target.closest("[data-set-rung]");
      if (rungBtn) {
        state.ladderRung = Number(rungBtn.getAttribute("data-set-rung"));
        refreshChapter(6);
        return;
      }

      const toilBtn = e.target.closest("[data-set-toil]");
      if (toilBtn) {
        state.toilPreset = toilBtn.getAttribute("data-set-toil");
        persist();
        refreshChapter(6);
        return;
      }

      const iceBtn = e.target.closest("[data-set-iceberg]");
      if (iceBtn) {
        state.icebergMode = iceBtn.getAttribute("data-set-iceberg");
        refreshChapter(7);
        return;
      }

      const coachBtn = e.target.closest("[data-set-coaching]");
      if (coachBtn) {
        state.coachingFocus = coachBtn.getAttribute("data-set-coaching");
        persist();
        refreshChapter(7);
        return;
      }

      const openChBtn = e.target.closest("[data-open-chapter]");
      if (openChBtn) {
        state.drawerOpen = true;
        state.drawerMode = "chapter";
        state.drawerChapterIdx = Number(openChBtn.getAttribute("data-open-chapter"));
        renderDrawer();
        return;
      }

      const openDrawerBtn = e.target.closest("[data-open-drawer]");
      if (openDrawerBtn) {
        state.drawerOpen = true;
        state.drawerMode = openDrawerBtn.getAttribute("data-open-drawer");
        renderDrawer();
        return;
      }

      if (e.target.closest("#open-library-btn")) {
        state.drawerOpen = true;
        renderDrawer();
        return;
      }

      if (e.target.id === "drawer-backdrop" || e.target.closest("#close-drawer-btn")) {
        state.drawerOpen = false;
        renderDrawer();
        return;
      }

      const dTab = e.target.closest("[data-drawer-tab]");
      if (dTab) {
        state.drawerMode = dTab.getAttribute("data-drawer-tab");
        renderDrawer();
        return;
      }

      const dTpl = e.target.closest("[data-drawer-tpl]");
      if (dTpl) {
        state.drawerTemplateId = dTpl.getAttribute("data-drawer-tpl");
        renderDrawer();
        return;
      }

      const slideStep = e.target.closest("[data-slide-step]");
      if (slideStep) {
        const delta = Number(slideStep.getAttribute("data-slide-step"));
        state.slideIdx = Math.max(0, Math.min(DATA.slides.length - 1, state.slideIdx + delta));
        renderDrawer();
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        const txt = copyBtn.getAttribute("data-copy") || "";
        const old = copyBtn.textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt);
        }
        copyBtn.textContent = "Copied";
        setTimeout(() => (copyBtn.textContent = old), 1300);
        return;
      }

      if (e.target.closest("[data-download-charter]")) {
        const blob = new Blob([buildCharterMarkdown()], { type: "text/markdown;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "AI-TEAM-CHARTER.md";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 500);
        return;
      }

      if (e.target.closest("#theme-toggle")) {
        const curr = document.documentElement.getAttribute("data-theme") || "light";
        withTransition(() => applyTheme(curr === "dark" ? "light" : "dark"));
      }
    });

    document.addEventListener("input", function (e) {
      const act = e.target.getAttribute("data-action");
      if (act === "turns-slider") {
        state.handoffApplied = false;
        state.turns = Number(e.target.value);
        refreshChapter(0);
      } else if (act === "speedup-slider") {
        state.speedup = Number(e.target.value);
        persist();
        refreshChapter(1);
      } else if (act === "review-blocks-slider") {
        state.reviewBlocks = Number(e.target.value);
        persist();
        refreshChapter(1);
      } else if (act === "set-redzone") {
        state.redZone = e.target.value;
        persist();
        refreshCharterSection();
      }
    });

    document.addEventListener("change", function (e) {
      if (e.target.getAttribute("data-action") === "toggle-pr-cap") {
        state.smallPrCap = e.target.checked;
        persist();
        refreshChapter(1);
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.drawerOpen) {
        state.drawerOpen = false;
        renderDrawer();
      }
      if (state.drawerOpen && state.drawerMode === "slides") {
        if (e.key === "ArrowRight") {
          state.slideIdx = Math.min(DATA.slides.length - 1, state.slideIdx + 1);
          renderDrawer();
        } else if (e.key === "ArrowLeft") {
          state.slideIdx = Math.max(0, state.slideIdx - 1);
          renderDrawer();
        }
      }
    });
  }

  /* Boot */
  window.hydratePlaybookMermaid = hydrateMermaid;
  const savedTheme = localStorage.getItem(THEME_KEY) ||
    (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  applyTheme(savedTheme);
  renderPage();
  bindEvents();
  window.addEventListener("load", startSmoothLoop);
  if (document.readyState === "complete") startSmoothLoop();
})();
