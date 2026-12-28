# Module 7: Build guardrails and encourage prototyping

When code generation accelerates, code review becomes the primary choke point across engineering. Teams without automated guardrails end up trapped between two failure modes: either senior reviewers block everything out of justified caution, or unverified prototypes slip straight into `main` and wake up on-call engineers all weekend.

Guardrails and rapid experimentation reinforce each other. Clear automated boundaries protect production reliability while freeing developers to test bold product and technical hypotheses in isolated sandboxes within hours.

## Review is the bottleneck: build confidence incrementally

When PR volume doubles, asking human reviewers to "just read more carefully" fails within two sprints. Build verification confidence up a deliberate five-step ladder so machines catch mechanical defects before a human reviewer ever opens the diff:

```mermaid
flowchart BT
    L1["1. Document canonical patterns<br/>Concise AGENTS.md + linked ADRs"] --> L2["2. Encode deterministic rules<br/>Strict types, import boundaries, secret & migration linters"]
    L2 --> L3["3. Strengthen behavioral tests & evals<br/>Fast integration tests + versioned AI eval datasets"]
    L3 --> L4["4. Tune automated pre-review<br/>Agent checks diff against ADR checklist & flags missing edge cases"]
    L4 --> L5["5. Define explicit merge tiers<br/>Low-risk docs/deps fast-tracked; auth/billing/infra gated by CODEOWNERS"]
```

Decide explicitly as a team which changes belong in each review tier:

- Tier 1 (fast-track or automated merge after green CI): lockfile patch bumps with passing integration suites, typo and doc fixes verified against link checkers, isolated test additions that do not alter production code.
- Tier 2 (standard single-peer human review + automated pre-check): routine product endpoints, UI components, and bounded refactors under 300 lines inside well-tested modules.
- Tier 3 (mandatory senior `CODEOWNERS` review, zero auto-merge ever): authentication, tenant authorization, billing and ledger mutations, cryptography, destructive or multi-step schema migrations, and production infrastructure configs.

## Five engineering guardrails to wire into every repository

| Guardrail | Defect class blocked | Concrete setup |
| --- | --- | --- |
| Sandboxed local execution | Accidental writes to live DBs, queues, or third-party billing APIs | Run Codex, Claude Code, and Antigravity against local containers with synthetic seed data and zero prod write keys |
| Pre-merge static & migration gates | Leaked secrets, layer violations, unsafe `DROP COLUMN` deploys | Enforce secret scanners, ESLint/Ruff import boundaries, and migration safety linters in CI |
| Test-first diff review | Agents mocking out the broken service to force a green test run | Inspect test diffs before implementation code; require tests that fail when the bug returns |
| `CODEOWNERS` directory locks | Unnoticed regressions in high-blast-radius subsystems | Gate `auth/`, `billing/`, `migrations/`, and `infra/` behind named senior reviewers |
| Versioned product AI evals | Silent quality regressions when prompts or models change | Run 30 to 100 real input/output cases (including past bug regressions) in CI before shipping AI feature updates |

Treat every escaped bug as a missing guardrail. Spend five minutes at the end of every incident or staging rollback asking which lint check, schema constraint, integration test, or eval row would have blocked that diff automatically, then ship the check in the same week.

## Making rapid prototyping a disciplined engineering habit

Before coding agents, testing two competing UX flows or benchmarking a new storage engine meant two weeks of scaffolding work. Teams tried to avoid that cost by debating 15-page speculative docs in conference rooms.

Agents flip the cost of empirical learning. One engineer can build two clickable workflows against synthetic data or benchmark DuckDB against Postgres on realistic query shapes in a single afternoon. Promote structured experiments so your squad trades opinion battles for real measurements:

- Start every spike with one falsifiable question ("Will support agents resolve tickets faster with keyboard macros or an inline summary drawer?" or "Can SQLite FTS5 search 500k audit rows under 35ms p95?").
- Set a hard clock (four hours to 48 hours maximum). Demo what you learned when the timer expires regardless of polish.
- Isolate experimental code physically in an `experiments/` sandbox repo, an ephemeral preview deployment, or an expiring feature flag that defaults off.
- Celebrate throwing prototypes away. Deleting a two-day spike that disproved a weak product idea saves six weeks of roadmap build and years of maintenance drag.

## Crossing the prototype graduation gate

Trouble starts five minutes after a successful Thursday demo when a stakeholder asks, "It already works on your laptop, why can't we turn it on for customers Monday?"

Prototypes skip authz, tenant boundaries, rate limits, accessibility, retry safety, and telemetry on purpose. Merging spike code straight into production smuggles every one of those shortcuts onto your pager rotation.

```mermaid
flowchart LR
    Spike["48-hour isolated spike"] --> Verdict{"Hypothesis validated?"}
    Verdict -->|No| Delete["Write 10-line learning note & delete branch"]
    Verdict -->|Yes| Choice{"Salvage or clean rewrite?"}
    Choice --> Gate["Production graduation gate<br/>Authz + tenancy + migrations + CI tests + logs/alerts + named owner"]
    Gate --> Prod["Ship behind staged rollout"]
```

Require every validated prototype to pass four explicit checks before serving live traffic:

1. Deliberate build choice: decide calmly whether refactoring the spike or rewriting cleanly from the validated spec costs less long-term maintenance. Clean rewrites with tests usually win.
2. Security and data safety: add authentication, `tenant_id` scoping, input validation, rate limits, timeouts, idempotency, and backward-compatible migrations.
3. Observability and real tests: wire structured logs, error/latency metrics, alerts, and non-mocked integration tests into CI.
4. Explicit ownership: assign a squad and on-call rotation that understands every file being merged.

## Field exercise: configure one review tier rule and run a 48-hour spike

Complete two concrete upgrades over the next sprint:

1. Guardrail upgrade: add or tighten `.github/CODEOWNERS` on your highest-risk directories and instruct reviewers to read test diffs first on every PR this sprint.
2. Structured spike: pick one debated product or architecture question on your backlog, fill out a five-line pre-spike brief (question, 48-hour cap, sandbox branch, evaluation method, kill/graduate rule) before anyone opens Codex, Claude Code, or Antigravity, and hold the decision demo on the dot at hour 48.
