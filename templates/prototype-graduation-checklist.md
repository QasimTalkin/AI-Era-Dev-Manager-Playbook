# Spike brief and prototype graduation checklist

Rapid prototyping works when product, design, and engineering agree ahead of time where experimental code lives, when the clock stops, and what engineering gates stand between a slick Thursday demo and Monday customer traffic.

## Pre-spike brief (complete before opening an agent session)

```markdown
# Spike: <concise name>

- Hypothesis or question to answer: <one falsifiable product or technical question>
- Owner(s): <engineer / PM / designer>
- Hard time-box: <e.g., 16 working hours, decision demo Thursday 15:00>
- Sandbox boundary: <experiments/ repo, ephemeral preview URL, or expiring off-by-default flag>
- Evaluation evidence: <e.g., 5 customer walkthroughs or p95 query latency under 40ms at 500k rows>
- Default action at expiry: archive a 10-line findings note and delete the spike branch
```

## Decision at hour 48

Choose one path explicitly when the time-box ends:

1. Disproved or low value: capture what you learned in 10 lines, celebrate saving six weeks of wrong roadmap work, and delete the branch.
2. One bounded follow-up: run a single 24-hour extension only when testing exposed a narrower technical bottleneck worth measuring.
3. Validated for production: open a scoped delivery ticket and clear every item on the graduation gate below before touching live users.

## Production graduation gate

No prototype code merges to `main` or serves live customer requests until all seven checks clear:

- [ ] Build-vs-salvage call recorded: tech lead and author explicitly chose between a clean test-first rewrite from the learned spec (usually faster) or refactoring the spike.
- [ ] Auth and tenancy enforced: authentication, role permissions, `tenant_id` scoping, and strict input schemas match canonical repo patterns.
- [ ] Failure recovery wired: downstream timeouts, idempotency keys, rate limits, and graceful error states are handled explicitly.
- [ ] Safe data path: schema migrations follow expand-and-contract rules with a verified rollback script.
- [ ] Real CI coverage: behavioral integration tests and edge-case assertions run in CI without mocking away core logic.
- [ ] Production telemetry: structured logs, latency and error metrics, and alert thresholds are live before traffic arrives.
- [ ] Named on-call owner: a squad accepts long-term maintenance and pager ownership for every merged module.
