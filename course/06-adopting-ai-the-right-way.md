# Module 6: Promote healthy AI adoption for developers

Top-down AI mandates follow a predictable arc. An executive buys licenses in January, announces a target like "75% of code written by AI by Q3," and projects a token-usage leaderboard at the monthly all-hands. Within eight weeks, developers let agents pad files with verbose boilerplate to stay off the bottom of the chart, stop admitting when generated code caused an incident, and tune out every training message.

Sustainable adoption grows from reducing everyday developer toil, building shared team workflows in public, picking one bottleneck at a time, and measuring real business outcomes.

## Assess your team's AI fluency and pick one priority

Before rolling out new rules, diagnose where your squad sits across the four fluency stages introduced in Module 1:

| Fluency stage | What you observe day to day | Single highest-impact next step |
| --- | --- | --- |
| Stage 1: Individual | Ad-hoc personal prompting; wild variance in PR quality; growing codebase duplication | Check a concise root `AGENTS.md` into your main repo and run weekly 20-minute peer demos |
| Stage 2: Team | Shared repo rules and PR norms exist, yet neighboring squads reinvent the same workflows | Package 3 proven workflows (triage, migration check, test scaffold) into a discoverable shared folder |
| Stage 3: Organizational | Shared skills exist across teams, yet nobody tracks whether they improve cycle time or reliability | Tie adoption reviews directly to review wait time, defect escape rate, and customer metrics |
| Stage 4: Domain | Agents plug into structured tickets, ADRs, and domain evals | Prune stale context quarterly and automate low-risk pipeline steps behind deterministic gates |

Resist the urge to fix documentation, CI speed, skill sharing, and custom agents in the same sprint. Alignment collapses when a team tries to change six habits at once. Pick one priority for the next four weeks, finish it cleanly, verify that developers feel the difference, and only then pick the next one.

## Standardize to scale through everyday workflows

Shared skills fail when they live in a forgotten Confluence page. Make reusable prompts, scripts, and agent skills easy to distribute, document, and discover right inside Git alongside the code they operate on.

Introduce agents through high-friction team routines where everyone feels the relief immediately:

- Developer support and internal Q&A rotations: give the rotating support engineer a read-only repo and runbook skill that traces how endpoints behave and drafts cited answers in minutes.
- On-call triage: automate gathering recent deploy diffs, matching Sentry stack traces, and linked ADRs when an alert fires so the human responder starts with facts instead of hunting across six tabs.
- Boilerplate migrations and doc sync: standardize one shared workflow for updating OpenAPI schemas, changelog drafts, and typed clients.

Pair standardization with psychological safety and learning in public. Run a 20-minute Friday workflow share where one engineer demos a real ticket from that week. Require every presenter to show one prompt or agent run that failed and how they caught it. When staff engineers and managers openly show their bad prompts and dead ends, cautious teammates stop feeling embarrassed about their own learning curve.

## Coaching skeptics, speedrunners, and fence-sitters

Developers on the same squad respond differently to agent tooling, and each group needs distinct coaching.

The thoughtful skeptic is frequently a strong senior engineer who cares deeply about maintainability and watched an early model invent fake APIs. Put their standards to work instead of arguing philosophy. Ask them to co-author your `CODEOWNERS` gates, architecture lint rules, and PR verification checklist, then invite them to try Claude Code or Codex on one tedious chore they genuinely dislike, such as dependency upgrades or log parsing.

The over-reliant speedrunner opens 1,000-line pull requests before lunch and treats passing unit tests as proof of correctness. Keep their momentum while tightening accountability: enforce your 300-line PR ceiling, ask them to walk through failure modes live during review, and hold post-merge regressions to the exact same ownership bar as hand-written code.

The overwhelmed fence-sitter uses editor autocomplete lightly and tunes out daily model news. Narrow their surface area. Pick one approved tool, one repo workflow, and one 30-minute pairing session with a calm peer on a real sprint ticket.

## What to measure: business outcomes over AI theater

Activity volume tells you nothing about value. Track metrics that reflect customer impact, system stability, decision quality, and responsible resource spend:

```mermaid
flowchart TD
    Theater["Vanity theater (avoid)<br/>% AI lines, prompt leaderboards, raw PR count"] -.->|Creates bloat & gaming| Debt["Review gridlock & production incidents"]
    Outcomes["Healthy team scorecard (track)<br/>Cycle time, review wait, 7-day revert rate, core product KPIs, token cost per outcome"] --> Value["Faster validated delivery & stable on-call"]
```

State openly to your engineers that individual token usage, prompt counts, and AI-generated line percentages will never enter performance reviews. Use seat-activation numbers strictly to spot licensing or setup blockers.

## Six principles for effective AI use

Anchor your team's working agreement on six durable rules:

1. Respect human time: send concise one-page specs and small, clean diffs. Never dump 2,000 words of unedited AI prose on teammates in Slack, docs, or PR descriptions.
2. Own everything you ship: an agent's name never goes on an incident postmortem. If your name is on the merge commit, you own how every line behaves in production.
3. Optimize for reliability: favor boring, predictable designs and deterministic validation gates over clever one-shot generation tricks.
4. Use canonical patterns: stick to one standard way of handling auth, errors, logging, and data access in each repo so neither humans nor agents face needless ambiguity.
5. Reduce non-standard implementations: delete bespoke "snowflake" wrappers and dead experiments continuously to keep codebase entropy low.
6. Focus on customer value over building for its own sake: generating a feature in an afternoon does not justify shipping it if users do not need it and your team has to maintain it for years.

## Field exercise: score your fluency stage and publish a one-page team norm

Run a 30-minute retro segment this week:

1. Have each engineer independently vote on which AI fluency stage (1 to 4) describes your team today, compare notes on why, and agree on one single workflow or repo improvement for the next 30 days.
2. Publish a one-page team AI agreement in your repo covering approved tools and data red lines, the Six Principles above, which delivery metrics you track, and the schedule for your first 20-minute Friday workflow demo.
