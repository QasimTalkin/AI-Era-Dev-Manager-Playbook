# Module 4: Context and processes that make AI effective

Two teams can run the exact same model inside Codex, Claude Code, or Antigravity and get opposite results. One team throws out broken diffs all week and calls coding agents unreliable. The other merges clean pull requests and trims hours of routine work every sprint.

Results depend far more on the repository and work-tracking environment than on clever prompting. A coding agent arrives in your codebase like a sharp new engineer on day one: it carries broad general programming knowledge, yet knows zero about your tenant isolation rules, legacy payment quirks, or why `v1_billing` must never be touched.

## Knowledge vs context

General knowledge lives inside the model weights. Every frontier model already knows Postgres indexing, React hooks, Python type hints, and HTTP retry semantics. You rarely need to explain how REST works.

Context lives outside the model, inside your organization: your repository conventions, Architecture Decision Records (ADRs), current roadmap priorities, Jira or Linear ticket boundaries, Slack decisions, and production constraints. Without that context, an agent falls back on generic internet averages and writes code that compiles cleanly while violating your real system.

Context also degrades faster than code. Engineers call this context rot: an outdated architecture doc from 2024 or a stale paragraph in `AGENTS.md` damages output far more than a missing doc, because coding agents treat written repository instructions as absolute truth. Pruning obsolete docs and deleting dead code is now direct quality work for agent performance.

## Context-first repository architecture

Instead of dumping a 900-line manual at the repository root, design your repo as a small, navigable knowledge graph. Keep the root entry point concise so agents load the essentials fast, then link out to focused subsystem rules and linked ADRs that the agent opens only when touching those folders.

```mermaid
flowchart TD
    Root["Root AGENTS.md / CLAUDE.md (under 150 lines)"] --> Cmds["Exact build, lint, and single-test commands"]
    Root --> Map["Active vs deprecated folder map"]
    Root --> SubA["services/billing/AGENTS.md"]
    Root --> SubB["apps/web/AGENTS.md"]
    Root --> ADRIndex["docs/adr/README.md (linked ADR graph)"]
    SubA --> ADR1["ADR-014: No automatic retries on LegacyBankClient"]
    SubA --> ADR2["ADR-021: Mandatory tenant_id scoping"]
    ADRIndex --> ADR1
    ADRIndex --> ADR2
    Cmds --> CI["Deterministic CI gates (types, lint, fast unit tests)"]
```

Keep the root `AGENTS.md` (and point `CLAUDE.md` to the same file so tool rules never drift) under 150 lines. Put four concrete things at the top:

- Exact commands to install dependencies, run one targeted test file, run the type checker, and run the linter.
- A short map separating active directories from legacy folders that must never be copied.
- Non-negotiable domain and security invariants that syntax alone cannot express (such as mandatory `tenant_id` filtering or payment gateway idempotency rules).
- Tooling conventions agents miss by default (package manager choice, error-handling helpers, migration naming rules).

Store Architecture Decision Records right inside `docs/adr/` in the repository instead of hiding them in closed wikis. Cross-link related ADRs so an agent tracing a billing handler discovers why an odd-looking guard clause exists before trying to "simplify" it away.

## Deterministic checks beat prose rules

Agents drift past prose instructions during long multi-file edits. Compilers, strict type checkers, custom lint rules, and fast tests fail the build immediately and feed the exact error back into the agent's next turn.

Whenever you find yourself adding a third sentence to `AGENTS.md` begging agents to follow a pattern, convert it into an automated check:

- Add ESLint or Ruff import-boundary rules so UI packages cannot import database clients directly.
- Enable strict type checking (`tsc --noEmit`, `pyright`) and schema validation on API inputs.
- Add migration linters that block destructive column drops unless split across an expand-and-contract rollout.
- Keep targeted unit test runs under 15 seconds. When a local test finishes in 6 seconds, Codex or Claude Code runs it five times, catches its own edge-case bugs, and delivers a clean diff. When tests need a 12-minute container rebuild, agents skip verification and guess.

## Fix the process when output fails

When an agent hands back a flawed pull request, most developers manually edit the diff, merge it, and move on. Two days later, a teammate hits the exact same failure mode.

Treat repeated agent mistakes as process bugs:

```mermaid
flowchart LR
    Mistake["Agent repeats a mistake in PR review"] --> Q1{"Can a linter, type rule, or test catch it?"}
    Q1 -->|Yes| Gate["Add automated check to CI"]
    Q1 -->|No| Q2{"Is an ADR or AGENTS.md rule missing or stale?"}
    Q2 -->|Yes| Context["Update AGENTS.md or docs/adr/ in the same PR"]
    Q2 -->|No| Spec["Tighten ticket acceptance template"]
```

Fixing the input or guardrail takes five extra minutes once and prevents the error across every future session on the team.

## Shaping work tracking into pull-based queues

Unstructured two-line Jira tickets used to survive because an engineer walked over to PM, clarified edge cases in Slack, and absorbed constraints over two days of typing. Hand that same vague ticket to a coding agent and you get 500 lines of plausible wrong behavior in 15 minutes.

Structure work-tracking systems (Linear, Jira, Airtable) and Slack search norms so both humans and agents pull clear, bounded tasks. Compare a vague ticket against a shaped ticket:

```markdown
# Vague ticket (produces rework)
Add CSV export to the reports page so enterprise customers can download usage data.
```

```yaml
# Shaped ticket (ready for human or agent execution)
title: Add scoped CSV export for monthly usage reports
owner: billing-web
context:
  code_entry: apps/web/src/reports/UsageTable.tsx
  api_route: services/api/src/routes/reports.ts
  related_adr: docs/adr/021-tenant-scoping.md
constraints:
  - Filter strictly by authenticated tenant_id on the server
  - Cap export at 50,000 rows and stream response to avoid API memory spikes
  - Format timestamps in ISO-8601 UTC; strip internal account_notes column
out_of_scope:
  - Scheduled email exports
  - PDF formatting
verification:
  - Unit test confirms cross-tenant rows never appear in output
  - Integration test verifies streaming response for 10,000 synthetic rows
```

Moving acceptance criteria and non-goals into a repeatable template turns sprint planning into a reliable input for both humans and agents. Apply the same discipline to pull request templates: ban unedited 40-line AI PR summaries that list every renamed variable while burying risk. Require three short human-verified notes in every PR: what behavior changed, which failure states were tested, and how to roll back safely.

## Four layers of team context to fund

| Context layer | Failure symptom when missing | Concrete quarterly investment |
| --- | --- | --- |
| Codebase legibility | Agents copy deprecated utilities sitting next to active code | Delete dead modules quarterly and mark legacy paths clearly |
| Linked repo ADRs | Agents remove protective workarounds they mistake for dead code | Keep one-page linked ADRs in `docs/adr/` inside the repo |
| Structured tickets | Agents invent product behavior on ambiguous edge cases | Require constraints, non-goals, and test criteria before sprint pickup |
| Local reproducibility | Agents cannot verify APIs, queries, or UI flows on their own | Maintain one-command local boot, seeded synthetic DBs, and read-only schema tools |

## Field exercise: cold-start and context-rot audit

Open your team's primary repository in a clean Codex, Claude Code, or Antigravity session with zero Slack access. Ask four read-only questions:

1. How do I run a single unit test file, the type checker, and the linter here?
2. Which folders are deprecated, and where should a new API endpoint live?
3. What security, tenancy, or data-integrity invariants must every pull request obey?
4. Summarize our three oldest documentation files and flag anything that contradicts the current code.

Review the answers with your tech lead. Every hallucinated command, missed invariant, or stale doc the agent trusted is live context rot. Open one small PR this week that trims or creates a root `AGENTS.md`, deletes one misleading legacy file, and moves one repeated code-review complaint into an automated linter rule.
