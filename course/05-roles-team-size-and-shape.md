# Module 5: Roles, team size, and team shape

Every six months a viral thread predicts two-person unicorns replacing entire engineering departments by next quarter. Reorganizing your teams around social-media predictions wrecks delivery and drives out the exact people you need most. Base org decisions on structural shifts already visible inside working squads using Codex, Claude Code, and Antigravity.

## Growing talent without letting core skills atrophy

Coding agents compress mechanical toil while raising the bar on systems judgment across every level of the engineering ladder:

| Level | Shrinking toil | Growing expectation | Atrophy risk to guard against |
| --- | --- | --- | --- |
| Junior | Hand-typing repetitive CRUD, basic fixtures, simple UI wiring | Tracing unfamiliar codebases, debugging failures, defending every line of a diff | Shipping generated patches they cannot diagnose during an outage |
| Mid-level | Waiting two sprints on another layer for routine cross-stack plumbing | End-to-end feature delivery, edge-case test design, operational ownership | Wide shallow output across stacks without deep mental models in any service |
| Senior | Writing boilerplate migrations, scaffolding, and routine review nitpicks | Module contracts, repo guardrails, scoping ambiguous problems, mentoring verification | Getting buried under 25 hours a week of messy PR reviews |
| Staff and Principal | Heroic solo rewrites of legacy subsystems | Context-first architecture, canonical org patterns, cross-squad technical strategy | Becoming disconnected from how agents interact with day-to-day repo debt |

Protect your junior pipeline deliberately. Early-career engineers used to build intuition by spending their first year grinding through small bug tickets and unit tests. Agents clear those tickets in ten minutes. Freezing junior hiring solves this quarter's mentoring load and guarantees a senior shortage three years out.

Change how juniors practice instead of removing entry-level roles. Require juniors to reproduce and trace bugs manually before prompting for a patch. Run 15-minute live diff walkthroughs where the junior explains every branch, query plan, and failure path without reading from an agent transcript. Put them onto on-call shadowing and postmortem reviews earlier. Offload tedious setup toil, never offload understanding how the system breaks.

```mermaid
flowchart LR
    Ticket["Scoped bug or feature"] --> Trace["1. Human traces code & writes hypothesis"]
    Trace --> Draft["2. Agent drafts patch & edge-case tests"]
    Draft --> Critique["3. Author audits diff & deletes bloat"]
    Critique --> Defend["4. Live or written walkthrough of failure paths"]
    Defend --> Merge["5. Merge with full on-call ownership"]
```

## Hiring when resumes look flawless and interview tools cheat

Polished resumes and take-home projects no longer separate strong candidates from weak ones because everyone runs applications through language models. Meanwhile, real-time overlay tools silently feed answers during standard LeetCode screen shares.

Memorized framework trivia and closed-book puzzle grinding test the exact capabilities software commoditized. Redesign your hiring loop around foundational systems understanding, trade-off judgment, debugging curiosity, and honest AI collaboration:

- Run a live flawed-PR review round. Hand the candidate a 220-line pull request containing four realistic defects: a missing `tenant_id` filter, a race condition on concurrent updates, an unnecessary helper duplicating shared code, and a unit test that mocks away the broken database call. Listen to how they read unfamiliar code and prioritize risk.
- Run an unfamiliar-repo debugging round. Give them a small broken service with logs and failing integration behavior. Watch how they form hypotheses, narrow the fault, and verify a fix instead of guessing randomly.
- Allow a coding agent openly in one practical build round. Grade how the candidate frames constraints, catches bad generated assumptions, writes verification tests, and explains trade-offs when requirements shift mid-session.

Hire for curiosity, clear systems mental models, and intellectual honesty when something fails. Those traits compound regardless of which model ships next quarter.

## Team shape and closer EM-to-tech-lead partnership

Coordination cost scales faster than headcount. An eight-engineer squad spends hours slicing epics into tiny dependent tickets and untangling merge conflicts. When coding agents expand how much surface area one engineer can cover across frontend, backend, and data scripts, smaller squads of three to five engineers often out-ship larger teams because handoffs drop sharply.

Engineering managers and technical leaders also move closer together under this shift. Pure status-tracking management adds zero value when tools summarize ticket movement automatically. Effective EMs stay close enough to architecture, CI health, and operational bottlenecks to partner directly with staff engineers on repo context and delivery pipelines, while tech leads take active ownership of team fluency and review culture.

Deep specialists remain essential, though their day-to-day focus moves from writing every line of one layer toward owning platform primitives, design systems, database performance budgets, and high-blast-radius reviews across several small squads.

## Working agreements with product and design

Product managers and designers now bring clickable prototypes built with coding agents directly to kickoff meetings. Handled well, interactive prototypes replace weeks of abstract spec debates. Handled poorly, an executive sees a Thursday prototype and demands a Monday customer launch.

Write down an explicit three-rule agreement with PM and Design counterparts:

1. Prototypes exist to test user workflows and product hypotheses fast.
2. Production software requires tenant isolation, authz, observability, backward-compatible migrations, accessibility, and automated CI tests.
3. Engineering decides after validation whether to salvage code from a prototype or build cleanly from the validated spec.

## Field exercise: redesign one interview round and one junior habit

Meet with your tech lead and recruiting partner for 45 minutes this month:

1. Score every stage of your current interview loop on whether it measures memorized syntax versus systems debugging, trade-off judgment, and verification skill. Replace your weakest trivia round with a live flawed-PR review or AI-enabled debugging session.
2. Add one non-negotiable learning habit for junior and mid-level engineers next sprint, such as writing a three-line root-cause hypothesis on bug tickets before generating any code patch.
