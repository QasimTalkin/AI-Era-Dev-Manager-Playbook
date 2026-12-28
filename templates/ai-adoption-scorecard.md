# AI fluency and business outcome scorecard

Track whether Codex, Claude Code, and Antigravity are improving customer delivery and operational stability without creating hidden review gridlock. Evaluate every metric at the squad or org level, never as an individual leaderboard.

## Part 1: team AI fluency stage check (run quarterly)

Score your squad honestly across the four stages and pick one single priority for the next 30 days:

- [ ] Stage 1 (Individual): developers prompt in personal tabs; PR quality varies widely; duplicate utilities appear across folders.
- [ ] Stage 2 (Team): root `AGENTS.md` (<150 lines), linked `docs/adr/`, strict CI boundaries, and a <300-line PR norm operate across the repo.
- [ ] Stage 3 (Organizational): reusable team skills and pipeline checks are distributed, documented, discovered, and measured across squads.
- [ ] Stage 4 (Domain): shaped tickets flow through pull-based pipelines backed by domain evals and custom workflow agents.

Chosen single priority for the next 30 days: `________________________________________`

## Part 2: delivery, stability, and business value baseline

| Metric | Pre-AI baseline | Month 1 | Month 3 | Healthy signal |
| --- | --- | --- | --- | --- |
| Median PR open-to-first-review (hours) | | | | Under 4 business hours |
| Median PR open-to-merge cycle time (hours) | | | | Steady or declining |
| Median changed lines per PR (excluding lockfiles) | | | | Under 300 lines |
| 7-day post-merge revert or hotfix rate (%) | | | | Flat or declining |
| Production incidents caused by changes merged in prior 7 days | | | | Flat or declining |
| Core squad business KPI (`<e.g., checkout conversion / p95 latency>`) | | | | Moving toward target |
| Monthly AI seat + token spend per recurring toil hour removed | | | | Positive return on toil cut |
| Active weekly tool usage across squad (%) | | | | Enablement blocker check only |

## Part 3: metrics banned by policy

State publicly in your engineering handbook that these numbers are never tracked for individual evaluation:

- Percentage of code lines authored by AI
- Prompt counts, token volume, or completion-acceptance rate per developer
- Raw pull request count or lines committed per engineer

## Part 4: monthly five-minute squad pulse

Run these four anonymous questions before monthly retro:

1. Which task or workflow saved you the most real hours with coding agents this month?
2. Where did generated code create extra review fatigue, debugging rework, or subtle bugs?
3. Which context gap (slow local tests, stale docs, vague tickets, missing fixtures) hurt agent accuracy most?
4. On a 1 to 5 scale, how sustainable does our current branch WIP and review load feel?
