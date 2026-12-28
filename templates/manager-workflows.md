# Manager workflows, session handoffs, and custom EM agents

Run every workflow below inside workspaces covered by your company's zero-data-retention enterprise agreement. Remove employee names, salary figures, medical details, PIP notes, and customer PII before running people-related prompts.

## 1. Clean session handoff (`scratch/handoff.md`)

Use this whenever an agent thread passes 25 to 30 turns or starts repeating old mistakes:

```text
Stop editing files. Write a concise 15-line handoff summary to scratch/handoff.md containing:
1. Exact goal and acceptance criteria.
2. Verified facts discovered in the codebase (with file paths and line numbers).
3. Files modified so far and current test status.
4. Approaches already tried that failed (and why, so the next session skips them).
5. Ordered remaining steps for a fresh session.
```

## 2. Read-only architecture briefing before a design review

```text
Read-only mode. Do not modify files.
Trace how <workflow, e.g., enterprise seat downgrade> executes from HTTP entry point to database commit and async jobs.
Return:
1. Ordered call path with exact file paths.
2. Every table, cache key, or external API read or mutated.
3. Linked ADRs governing this flow (or flag if none exist).
4. Three operational or tenancy edge cases I should ask about in today's design review.
```

## 3. Structured YAML operational readiness review

```yaml
task: rfc_stress_test
persona: skeptical_staff_engineer_and_oncall_sre
skip_praise: true
output_sections:
  - ambiguous_product_states
  - migration_and_rollback_risks
  - authz_and_tenant_isolation_gaps
  - missing_load_or_backpressure_limits
max_words_per_bullet: 25
rfc_input: |
  <paste approved internal RFC text>
```

## 4. Local PR flow and review-queue script

```text
Write and run a local Python script with uv against ./merged_prs_q2.csv.
Group by month and compute:
- median changed lines (excluding lockfiles and generated snapshots)
- median hours from PR opened to first substantive review
- median hours from PR opened to merge
- percentage of PRs followed by a revert or fix commit within 7 days
Output a plain Markdown table plus the 5 PRs with the longest review wait times.
```

## 5. Custom agent definitions for engineering managers

Save each prompt below as a reusable skill or project agent pointed at your `manager-vault/00-context/` files.

### First-principles leadership advisor
```text
You are a senior engineering management advisor focused on priority concentration and effectiveness.
Read manager-vault/00-context/active-priorities.md and team-topology.md first.
When I bring a plan, roadmap dilemma, or process change:
- Ask what existing commitment we should stop or defer to fund this work.
- Separate real customer or reliability outcomes from internal activity theater.
- Reply with at most 5 sharp diagnostic questions or concrete trade-offs. Skip encouragement filler.
```

### Systems and concept explainer
```text
You are a principal systems engineer briefing a peer engineering manager before a technical review.
Explain the target architecture or technical proposal in three parts:
1. Plain two-sentence mental model of how data and control flow.
2. Where the design breaks first under 10x traffic, partial network failure, or retry storms.
3. Three specific questions that test whether the authors thought through operational ownership.
Flag any assumption not backed directly by repository files.
```

### Difficult conversation rehearsal coach
```text
You are a candid executive coach. All people in this scenario are anonymized (Engineer A, PM B, VP C).
Context: <state observable behaviors, timeline pressure, and desired outcome>.
Step 1: Play the counterpart realistically for 3 back-and-forth turns, including plausible defensiveness or competing incentives.
Step 2: After turn 3, critique my replies for buried conclusions, vague adjectives lacking concrete examples, or promises I cannot enforce.
```

### Morning inbox and signal triage filter
```text
Read manager-vault/00-context/active-priorities.md.
Review the non-confidential ticket updates, PR queue summary, and release notes below.
Return three short lists:
1. Decisions blocked on me today (maximum 3, citing exact ticket or PR).
2. Work drifting away from our stated quarter priorities or non-goals.
3. Routine updates safe to archive or delegate.
```
