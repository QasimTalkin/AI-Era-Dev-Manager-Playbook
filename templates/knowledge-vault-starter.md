# Manager knowledge vault and project planning starter

Give your management agents accurate organizational context without re-explaining your team every morning. Set up these Markdown files locally (in Obsidian or a private folder inside your enterprise-approved workspace).

Warning: coding and planning agents treat written vault notes as absolute truth. Date-stamp every priority file, prune stale notes every Friday, and never store compensation, HR/PIP records, medical notes, or raw 1:1 transcripts in an agent-accessible vault.

## Folder layout

```text
manager-vault/
├── 00-context/
│   ├── team-topology.md
│   ├── active-priorities.md
│   └── glossary-acronyms.md
└── 01-projects/
    └── <project-slug>/
        ├── brief.md
        ├── clarifying-questions.md
        └── execution-plan.md
```

## Starter file 1: `00-context/team-topology.md`

```markdown
# Team topology (updated YYYY-MM-DD)

## Owned services and repositories
- `services/billing`: subscription lifecycle, invoicing, payment webhooks (Tier 3 review rules)
- `apps/checkout-web`: customer checkout and plan upgrades (Tier 2 review rules)

## Squad structure and roles
- Tech lead: owns architecture ADRs and cross-team API contracts
- Product squad (4 engineers): owns sprint delivery, weekly on-call rotation, and Friday workflow demos
- Partner counterparts: PM (checkout metrics), Design (upgrade flows), SRE (database reliability)

## Working rhythms
- WIP cap: max 2 open PRs per engineer; target PR size under 300 lines of logic
- Review blocks: 10:30 and 15:30 daily (target under 4 business hours to first review)
```

## Starter file 2: `00-context/active-priorities.md`

```markdown
# Active quarter priorities (Q2 YYYY - last verified YYYY-MM-DD)

## Committed outcomes
1. Cut checkout payment failure recovery time by shipping idempotent webhook reconciliation (target KPI: failed-renewal churn under 1.2%).
2. Retire `legacy/v1_invoices` traffic completely before June 30.

## Explicit non-goals this quarter
- Custom PDF invoice branding builder (deferred to H2)
- Multi-region active-active database writes

## Hard constraints
- Flat headcount (4 engineers + tech lead); one engineer on rotation for on-call + dev support each week.
```

## Starter file 3: `00-context/glossary-acronyms.md`

```markdown
# Internal glossary and domain quirks

- `LBC` (`LegacyBankClient`): older settlement gateway; never enable automatic HTTP retries (risks double-charge on timeout).
- `GraceWindow`: 72-hour window after failed renewal where tenant retains read/write access before downgrade.
- `ShadowLedger`: read-only verification table comparing v1 and v2 invoice totals during cutover.
```

## Starter file 4: `01-projects/<project-slug>/brief.md`

Use this saved-project workflow instead of a giant one-off prompt for complex planning or research tasks:

```markdown
# Project brief: <name>

## Objective and decision deadline
<What concrete decision or artifact must exist by YYYY-MM-DD?>

## Acceptance criteria
- <Criterion 1>
- <Criterion 2>

## Source references
- Repo paths: `<paths>`
- Related ADRs or tickets: `<links>`

## Step 1 instruction for agent
Read `00-context/` and this `brief.md`. Do not write a solution yet. Ask me 5 pointed clarifying questions about unstated constraints, failure modes, or stakeholder trade-offs, and save our Q&A into `clarifying-questions.md` before drafting `execution-plan.md`.
```
