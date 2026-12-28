# Guardrails, review confidence ladder, and PR checklist

Use this sheet to protect production stability and keep review queues moving as PR speed rises with Codex, Claude Code, and Antigravity.

## Repository guardrails audit

- [ ] Coding agents run strictly against local containers or isolated sandboxes with synthetic seed data and zero production write keys.
- [ ] Pre-commit and CI secret scanners block API keys, credentials, and `.env` files.
- [ ] Targeted unit tests and strict type checks run locally in under 15 to 30 seconds so agents self-correct before opening a PR.
- [ ] ESLint, Ruff, or custom AST rules enforce module import boundaries automatically in CI.
- [ ] Schema migration linters block unsafe column drops or table locks without an expand-and-contract sequence.
- [ ] `CODEOWNERS` locks `auth/`, `billing/`, `migrations/`, and `infra/` behind named senior reviewers.
- [ ] Customer-facing AI features run a versioned eval dataset (30 to 100 real cases plus past regressions) in CI on every prompt or model update.

## Risk-tiered merge policy

| Tier | Scope | Verification and merge rule |
| --- | --- | --- |
| Tier 1: low risk | Docs, comments, lockfile patch bumps, isolated non-mocked test additions | Green CI + link/test checks; fast-track peer sign-off or scoped auto-merge |
| Tier 2: standard | Product features, UI flows, bounded refactors under 300 lines | Automated ADR pre-check + one peer human review reading tests first |
| Tier 3: high blast radius | Auth, tenant scoping, billing, crypto, DB migrations, infra | Mandatory `CODEOWNERS` senior review + staging verification + explicit rollback command |

## GitHub pull request template (`.github/pull_request_template.md`)

```markdown
## Behavior change and intent
<!-- 2 to 4 plain sentences written by the author, never an unedited AI file-by-file dump. -->

## Verification and edge cases
- [ ] Happy path verified locally or in staging
- [ ] Failure, timeout, and empty states tested: <name specific cases>
- [ ] Confirmed new tests fail when the underlying fix is reverted (no mocked-out assertions)

## Blast radius and rollback
- Risk tier: <Tier 1 / Tier 2 / Tier 3>
- Protected paths touched (`auth`, `billing`, `migrations`, `infra`): <none / list>
- Exact rollback step if production alerts fire: <revert commit / toggle flag X / migration note>
```

## Five-step human reviewer checklist

1. Read the test diff first. Reject tests that stub out the database query or domain function under test.
2. Verify authentication and `tenant_id` scoping on every touched endpoint, query, and background worker.
3. Scan for codebase entropy: duplicated utilities, unnecessary third-party packages, or deviations from canonical repo patterns.
4. Check operational edge cases: network timeouts, duplicate webhook retries, partial batch failures, and null payloads.
5. Confirm the author can explain non-obvious branches directly without deferring to "that's what the agent generated."
