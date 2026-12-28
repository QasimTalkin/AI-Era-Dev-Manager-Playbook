# Team `AGENTS.md` and ADR knowledge-graph starter

Copy the fenced template below to your repository root as `AGENTS.md` (and symlink or reference it from `CLAUDE.md` so Claude Code, Codex, and Antigravity share one source of truth). Keep the root file under 150 lines and push subsystem details into nested folders and linked ADRs.

```markdown
# Repository guide for engineers and coding agents

## Setup and verification commands
- Install dependencies: `<e.g., pnpm install or uv sync>`
- Run a single test file: `<e.g., pnpm vitest run path/to/file.test.ts or uv run pytest path/to/test.py>`
- Run full test suite: `<e.g., pnpm test>`
- Type check: `<e.g., pnpm typecheck>`
- Lint and import boundaries: `<e.g., pnpm lint>`

Run targeted unit tests and the type checker before opening or updating any pull request.

## Repository map and knowledge graph
- `apps/web/`: customer-facing React application (active; see `apps/web/AGENTS.md`)
- `services/api/`: core HTTP API and domain services (active; see `services/api/AGENTS.md`)
- `packages/shared/`: canonical validation schemas, auth helpers, and error types (active)
- `docs/adr/README.md`: index of linked Architecture Decision Records governing domain rules
- `legacy/`: deprecated v1 code; never add features or copy patterns from this directory

## Non-negotiable invariants
- Filter every query against tenant-owned tables by authenticated `tenant_id` (see `docs/adr/021-tenant-scoping.md`).
- Never log access tokens, session cookies, secrets, or customer PII.
- Do not add automatic retries to `LegacyBankClient`; timeouts require idempotency reconciliation (`docs/adr/014-payment-timeouts.md`).
- Keep database migrations backward-compatible with the currently deployed version (expand, migrate, contract).

## Risk-tiered review paths (`CODEOWNERS`)
Changes touching `services/api/auth/`, `services/api/billing/`, `migrations/`, or `infra/` require mandatory senior sign-off and must never bundle unrelated refactors.

## Coding and pull request norms
- Extend canonical utilities in `packages/shared/` instead of creating duplicate local helpers.
- Never mock the unit under test to turn a failing assertion green.
- Cap behavioral PRs around 300 changed lines of logic; split mechanical renames and lint sweeps into separate PRs.
- When a session exceeds 25 turns or loops on errors, write a 15-line `handoff.md` and continue in a fresh session.
```

## Linked ADR template (`docs/adr/000-template.md`)

```markdown
# ADR-NNN: <short decision title>

- Status: accepted (YYYY-MM-DD)
- Governs paths: `<e.g., services/api/billing/**>`
- Supersedes / related: `<e.g., ADR-011>`

## Context and production constraint
<3 to 5 sentences stating the real operational or business constraint.>

## Decision
<Exact rule engineers and coding agents must follow.>

## Automated enforcement
<Linter rule, schema check, or integration test enforcing this decision.>
```

## Context-rot maintenance rule

Review `AGENTS.md` and `docs/adr/README.md` once a month. Archive superseded ADRs explicitly (`Status: superseded by ADR-032`) so coding agents never enforce dead constraints, and promote repeated prose warnings into CI linter rules whenever possible.
