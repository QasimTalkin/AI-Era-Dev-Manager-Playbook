---
marp: true
title: AI for Engineering Managers
description: Practical SDLC playbook for building effective engineering teams with coding agents
paginate: true
size: 16:9
style: |
  section {
    background-color: #fbf9f5;
    color: #16191d;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    font-size: 26px;
    line-height: 1.42;
    padding: 54px 68px;
  }
  section.lead {
    background-color: #14171a;
    color: #f8f6f1;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  section.lead h1 {
    color: #f8f6f1;
    font-size: 54px;
    border-bottom: 3px solid #c84b31;
    padding-bottom: 18px;
  }
  section.lead p {
    color: #cbd2d9;
    font-size: 28px;
  }
  h1 {
    font-size: 40px;
    color: #14171a;
    margin: 0 0 18px 0;
    letter-spacing: -0.02em;
  }
  h2 {
    font-size: 28px;
    color: #c84b31;
    margin: 0 0 12px 0;
    font-weight: 600;
  }
  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 21px;
    margin-top: 14px;
  }
  th {
    background-color: #eae5dc;
    color: #14171a;
    text-align: left;
    padding: 10px 14px;
    border-bottom: 2px solid #14171a;
  }
  td {
    padding: 10px 14px;
    border-bottom: 1px solid #d6d0c4;
  }
  code {
    background-color: #eeeae1;
    color: #9c2f1b;
    padding: 2px 7px;
    border-radius: 4px;
    font-size: 0.88em;
  }
  pre {
    background-color: #181b20;
    color: #f1efe9;
    padding: 18px 22px;
    border-radius: 6px;
    font-size: 19px;
  }
  pre code {
    background: transparent;
    color: inherit;
    padding: 0;
  }
  blockquote {
    border-left: 4px solid #c84b31;
    padding-left: 18px;
    margin: 18px 0;
    color: #333a42;
  }
---

<!-- _class: lead -->

# AI for engineering managers

Building high-trust, reliable software teams alongside Codex, Claude Code, and Antigravity.

<!-- Speaker note: Open by grounding the room. Engineering management got harder because hype and anxiety both rose at once. Good software still comes from disciplined teams solving verified user problems. -->

---

## Act 1: foundations

# Quiet the loudest voices first

- Social feeds swing between "departments vanish by Q4" and "agents only write broken toys."
- Neither extreme helps you run sprint planning on Monday morning.
- Software fundamentals hold steady: clear interfaces, fast verification, operational ownership, and customer focus.
- Small weekly process upgrades beat sweeping quarterly mandates every time.

<!-- Speaker note: Give managers permission not to pretend they know the 5-year future. Steady curiosity and incremental improvement win. -->

---

## Act 1: foundations

# Four stages of AI fluency

| Stage | Scope | What defines day-to-day work |
| --- | --- | --- |
| Stage 1 | Individual | Ad-hoc personal prompting; rising codebase duplication |
| Stage 2 | Team | Shared `AGENTS.md`, linked ADRs, common review verification bar |
| Stage 3 | Organization | Reusable skills distributed, documented, discovered, and measured |
| Stage 4 | Domain | Pull-based ticket queues, repo knowledge graphs, custom domain agents |

> Move half a stage at a time. Trying to align six habits at once stalls all six.

---

## Act 1: foundations

# Shipping faster vs delivering business value

- Typing code occupied roughly one-third of an engineer's week before coding agents.
- Cutting coding time in half shifts the constraint straight to scoping and code review.
- Merging 40 PRs in a week creates maintenance liability if half solve the wrong problem.
- Think spreadsheets in 1985: manual arithmetic vanished, raising the bar on financial judgment and scenario design.

---

## Act 1: foundations

# Coding agents amplify existing engineering intent

```text
Clean repo + canonical patterns + crisp spec   -->  Rapid, reliable modules
Messy repo + 3 competing patterns + vague spec -->  Machine-speed tech debt
```

- Agents follow whatever patterns already sit in the directory they open.
- Deleting dead code and consolidating duplicate helpers directly improves agent output.
- Agents assist with research and drafts; humans own every architectural and product call.

---

## Act 1: foundations

# The verification asymmetry

- Generating 500 lines of plausible code takes two minutes.
- Checking every tenant filter, retry edge case, and failure mode by eye still takes 40 minutes.
- When generation outpaces verification 10x, hidden defects accumulate in PR queues and 3:00 AM incidents.
- Management priority: invest at least as much in verification speed as generation speed.

---

<!-- _class: lead -->

# Act 2: How the machinery works

Tokens, stateless turns, the agent harness, structured inputs, and manager vaults.

---

## Act 2: AI foundations

# Models, tokens, and probabilistic inference

- Models process tokens mapped into high-dimensional vectors and predict next tokens probabilistically.
- Every frontier model behaves as a black box: identical prompts can diverge across runs.
- Pair deeper reasoning models with planning, RFC stress-testing, and root-cause triage.
- Pair faster execution models with bounded edits verified immediately by compilers and tests.
- Point agents at specific files (`rg`, `fd`) to avoid burning budget and diluting context.

---

## Act 2: AI foundations

# Stateless models and the agent harness

```text
Turn N payload = System rules + Tool schemas + Full turn history + File reads + CLI stderr
```

- The model remembers nothing between turns; the harness (Codex, Claude Code, Antigravity) resends the bundle each turn.
- Past turn 30, dead-end stack traces and old file snapshots degrade accuracy (context rot inside the window).
- Recovery move: stop arguing with a muddled thread, generate a 15-line `handoff.md`, and open a clean session.

---

## Act 2: AI foundations

# Input structure drives output consistency

| Input format | Best use case | Repeatability |
| --- | --- | --- |
| Freeform prose | Open brainstorming, conversation role-play | Low |
| Markdown sections | RFC reviews, postmortem timelines, 1:1 prep | Medium-high |
| YAML / JSON / XML | Ticket shaping, multi-repo audits, rubric checks | High |

Save any prompt you run twice as a structured template. Use a fast pass to structure messy notes before running analysis.

---

## Act 2: AI foundations

# Knowledge vs context (and context rot)

- Models arrive with broad computer science knowledge and zero local organizational context.
- Outdated docs damage agent runs worse than missing docs because agents treat written files as truth.
- When an agent misses a rule, fix the upstream context or linter rule alongside the diff.
- Keep priority docs date-stamped and prune obsolete wiki pages and dead modules monthly.

---

## Act 2: AI foundations

# Build a manager knowledge vault

```text
manager-vault/
  00-context/       team-topology.md, active-priorities.md, glossary.md
  01-projects/      checkout-v2/ (brief.md, questions.md, plan.md)
  02-custom-agents/ advisor.md, explainer.md, coach.md, triage.md
```

- Gives every new management session immediate, accurate organizational grounding.
- Plan multi-step initiatives as saved folders: ask the agent for 5 clarifying questions before generating a plan.
- Red line: keep compensation, HR notes, medical info, and raw 1:1 transcripts out of agent vaults.

---

## Act 2: AI foundations

# Four custom agents for engineering managers

1. First-principles advisor: challenges busywork and asks what we should stop doing to fund a new priority.
2. Systems explainer: breaks unfamiliar infra proposals into failure modes at 10x load and three review questions.
3. Rehearsal coach: role-plays tough scope pushback or anonymized 1:1 feedback over three turns, then critiques vagueness.
4. Signal triage filter: distills morning ticket and PR queues against `active-priorities.md` into three real decisions.

---

<!-- _class: lead -->

# Act 3: Effective engineering teams

Context-first repositories, toil pipelines, review confidence ladders, and rapid spikes.

---

## Act 3: effective teams

# Context-first repository architecture

```text
Root AGENTS.md (<150 lines: build/test cmds, active vs legacy map, global invariants)
  ├── services/billing/AGENTS.md (domain-specific payment & idempotency rules)
  └── docs/adr/README.md         (cross-linked ADR knowledge graph in Git)
```

- Keep root instructions short enough that humans and agents read every line.
- Store linked ADRs inside `docs/adr/` so agents discover why protective guards exist before refactoring them away.
- Convert repeated prose warnings into ESLint/Ruff import boundaries, strict types, and fast (<15s) local unit tests.

---

## Act 3: effective teams

# Shape work tracking into pull-based queues

```yaml
title: Add scoped CSV export for monthly usage reports
entry_files: [apps/web/src/reports/UsageTable.tsx, services/api/src/routes/reports.ts]
constraints: [Filter by authenticated tenant_id, Stream up to 50k rows, UTC ISO-8601]
out_of_scope: [Scheduled email delivery, PDF layout]
verification: [Unit test blocks cross-tenant rows, 10k-row streaming integration test]
```

Capture Slack decisions back onto the canonical ticket immediately so engineers and cloud agents pull complete context.

---

## Act 3: effective teams

# Build staged pipelines, skip shiny demos

```text
[Alert / Ticket] -> [Stage 1: Agent gathers commits & logs] -> {Script Gate} -> [Stage 2: Agent drafts repro] -> [Stage 3: Human fix]
```

- Audit recurring squad toil: on-call triage, dev-support Q&A, VIP escalations, doc sync, meeting sweeps.
- Break the workflow into 4 to 5 stages with explicit input/output schemas and deterministic validation gates.
- Automate one tedious human stage at a time and measure toil saved before expanding.

---

## Act 3: effective teams

# Review is the bottleneck: the confidence ladder

1. Document canonical patterns in `AGENTS.md` and `docs/adr/`.
2. Enforce strict types, import boundaries, secret scanners, and migration linters in CI.
3. Read test diffs first so agents never pass builds by mocking out the broken service.
4. Run automated pre-review checks against ADR invariants before waking up human reviewers.
5. Separate merge tiers: fast-track low-risk docs/patches; lock `auth/`, `billing/`, `migrations/`, and `infra/` behind `CODEOWNERS`.

---

## Act 3: effective teams

# Rapid spikes and the prototype graduation gate

- Agents turn two-week speculative debates into 48-hour empirical experiments.
- Run spikes in isolated sandboxes with one falsifiable question and a hard expiry clock.
- Celebrate deleting prototypes that disprove bad roadmap bets early.
- Block direct prototype-to-prod merges until four gates clear: clean rewrite-vs-refactor call, authz/tenancy, CI tests + telemetry, named on-call owner.

---

## Act 3: effective teams

# Measure business outcomes, skip AI theater

| Drop (creates bloat and gaming) | Track at team level (reflects real health) |
| --- | --- |
| Percentage of lines written by AI | Median PR review wait time and open-to-merge cycle time |
| Individual token or prompt leaderboards | 7-day post-merge revert rate and change failure rate |
| Raw pull request count per engineer | Customer satisfaction, core business KPIs, toil hours removed |

---

<!-- _class: lead -->

# Act 4: Talent, empathy, and org principles

Growing engineers, hiring for judgment, managing upward, and sustainable pace.

---

## Act 4: talent and culture

# Growing talent without skill atrophy

- Freezing junior hiring solves this quarter's mentoring load and creates a senior shortage in three years.
- Juniors trace bugs manually first, write a 3-line hypothesis before prompting, and defend every diff line live.
- Mid-level engineers gain cross-stack reach while building deep operational mastery in a home domain.
- Protect senior and staff engineers from burning 25 hours a week as human linters via small PR caps (<300 lines) and scheduled review blocks.

---

## Act 4: talent and culture

# Hiring when resumes and quizzes are gamed

- LLMs polish every resume and real-time overlays cheat closed-book algorithm puzzles.
- Round 1 upgrade: live review of a 220-line flawed PR (missing `tenant_id`, race condition, mocked-out test).
- Round 2 upgrade: unfamiliar broken service debugging with real logs and hypothesis tracking.
- Round 3 upgrade: open-book build round with a coding agent permitted, graded on scoping, verification, and trade-offs.

---

## Act 4: talent and culture

# Leading through anxiety, craft grief, and fatigue

- Never make payroll promises you do not control; separate known facts, honest unknowns, and durable skills.
- Acknowledge craft grief plainly when builders miss deep manual coding flow, and reconnect pride to architecture and product impact.
- Share your own failed prompts and abandoned threads in Friday demos so learning in public feels safe.
- Cap active WIP at two branches per engineer to prevent multi-agent context-switching burnout.

---

## Act 4: talent and culture

# Six principles for effective AI use

1. Respect human time: send crisp one-pagers and small diffs, never walls of unedited prose.
2. Own everything you ship: your name on the merge commit means full 3:00 AM production accountability.
3. Optimize for reliability: predictable designs and deterministic checks beat clever generation tricks.
4. Use canonical patterns: one standard way per concern lowers entropy for humans and agents alike.
5. Reduce non-standard implementations: delete dead flags and bespoke wrappers continuously.
6. Focus on customer value over building for its own sake: cheap code still carries full maintenance cost.

---

## Monday morning rollout

# Four-week manager action plan

- Week 1: run the green/yellow/red ticket audit and measure review wait times across your last 15 PRs.
- Week 2: stand up your 3-file manager vault, ship a <150-line root `AGENTS.md`, and add one CI boundary lint rule.
- Week 3: score your team's AI fluency stage, pick one workflow priority, and launch a 20-minute Friday demo (failures included).
- Week 4: run one 48-hour sandboxed spike with graduation gates and hold candid 1:1 check-ins on pace and growth.
