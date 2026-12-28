# Module 3: Apply AI to your own management work

Coding agents remove old management constraints around cold-start blank pages, unfamiliar programming languages, and ad-hoc data scripting. At the exact same time, they multiply the volume of specs, PRs, Slack threads, and proposals landing on your desk every day.

Managers who never touch Codex, Claude Code, or Antigravity end up guessing about both sides of that equation. Using these tools on your own weekly work builds honest intuition while helping you distill noisy inputs into clear goals, sharper questions, and better decisions. Remember the boundary throughout: agents distill information and challenge assumptions; you own every decision about priorities, roadmaps, hiring, and people.

## Talking with LLMs: structure drives consistency

Freeform chat prompts work fine for casual brainstorming and fail miserably on repeatable management workflows. The structure of your input directly controls how deterministic and checkable the output becomes:

| Input format | Best management use | Consistency |
| --- | --- | --- |
| Freeform prose | Open-ended role-play, rough problem exploration | Low; varies widely run to run |
| Structured Markdown headings | RFC critiques, incident timelines, 1:1 prep checklists | Medium-high; enforces clear sections |
| YAML / XML / JSON templates | Pulling ticket fields, scoring rubric checks, multi-repo audits | High; machine-parseable and repeatable |

When you catch yourself typing the same three paragraphs into an agent twice in one month, convert that prompt into a saved template with explicit input slots and output constraints. If your own thoughts start messy, run a two-step pass: dump raw voice notes or bullet fragments first, ask the model to organize them into your structured YAML or Markdown schema, verify every field by eye, and then run the real analysis.

## Set up a manager knowledge vault

Every new agent session starts with amnesia. If you re-explain your team topology, active OKRs, service ownership, and internal acronyms every morning, you waste twenty minutes and still get generic advice.

Build a local Markdown folder (an Obsidian vault or private local git directory stored inside an enterprise-approved boundary) that acts as an onboarding packet for your personal management agents:

```text
manager-vault/
├── 00-onboarding/
│   ├── team-topology.md        # Squads, owned services, on-call rotations (no HR/comp data)
│   ├── active-priorities.md    # Current quarter bets, explicit non-goals, hard dates
│   └── glossary-acronyms.md    # Internal terms, legacy service names, domain jargon
├── 01-projects/
│   └── checkout-v2/
│       ├── brief.md            # Context, goals, acceptance criteria, references
│       ├── open-questions.md   # Clarifying questions resolved before execution
│       └── research-plan.md    # Step-by-step agent research tasks
└── 02-weekly-signals/
    └── 2026-w14-digest.md      # Distilled PR, incident, and roadmap notes
```

Treat one rule with extreme care: agents treat anything written in your vault as gospel. If `active-priorities.md` still lists a cancelled Q1 migration, every planning critique will optimize for a dead goal. Keep vault files short, date-stamp priority docs, and prune stale notes every Friday afternoon. Never put compensation numbers, medical details, PIP drafts, or raw 1:1 transcripts in files exposed to general agent tools.

## Planning complex work as saved projects

Complex management tasks (scoping a platform migration, preparing a quarterly headcount trade-off doc, auditing cross-team reliability) fall apart when crammed into one giant prompt. Structure them as saved multi-step projects inside your vault instead:

```mermaid
flowchart LR
    Brief["1. Write project brief<br/>(context, goal, acceptance bar)"] --> Ask["2. Ask agent for 5 clarifying<br/>questions before any drafting"]
    Ask --> Plan["3. Save step-by-step<br/>research & analysis plan"]
    Plan --> Run["4. Run focused subagents or<br/>scripts against code & CSVs"]
    Run --> Refine["5. Distill into 1-page<br/>human-edited decision memo"]
```

Forcing the agent to interview you with five clarifying questions *before* proposing a plan surfaces missing constraints immediately and keeps you in the driver's seat.

## Four practical workflows for engineering managers

### 1. Staying technically current in read-only mode
Before an architecture review, run Claude Code, Codex, or Antigravity in read-only mode against the repository: trace how a billing webhook travels from HTTP ingress to database commit, list services coupled to a deprecated table, or summarize two weeks of merged PRs by subsystem. Use that context to ask sharper questions in the review, never to micromanage your tech lead's implementation.

### 2. Operational data scripting and inbox distillation
Export last quarter's Linear/Jira tickets, PagerDuty pages, or GitHub PR timestamps to CSV, and have a local coding agent write and run a 30-line `uv` Python script to compute review wait times, carryover rates, or repeat alert noise. Use the same distillation habit on Monday mornings to compress noisy Slack release channels and bug queues into three decisions that need your attention today.

### 3. Custom agents for leadership judgment
Instead of using one generic chat window for everything, define four small, specialized agent roles (saved as reusable skills or system prompts) that challenge your thinking from distinct angles:

- A first-principles management advisor focused on time allocation, delegation, and asking "what should we stop doing if we start this?"
- A technical explainer that translates unfamiliar infra, data, or distributed-systems proposals into plain architectural trade-offs, failure modes, and cost curves before you walk into a staff review.
- A skeptical executive coach that role-plays a defensive stakeholder, VP, or direct report so you can practice delivering a scope cut or candid feedback over three live turns and tighten vague phrasing.
- A signal triage assistant that scans non-confidential ticket queues, PR digests, and project updates against your vault's `active-priorities.md` and flags drift or blocked dependencies.

### 4. People work and strict trust red lines

| People task | High-trust AI use | Trust-destroying misuse |
| --- | --- | --- |
| Performance reviews | Auditing your own dated notes for vague claims or recency bias | Generating review prose from bullet stubs or asking AI to rank engineers |
| Tough 1:1 conversations | Rehearsing pushback with anonymized roles ("Engineer A") | Pasting confidential HR, comp, or medical notes into unapproved tools |
| Hiring loops | Stress-testing interview rubrics for concrete behavioral signals | Automated resume rejection or AI scoring of candidate transcripts |
| Team comms | Cutting filler from your own draft memo so the core decision leads | Sending smooth, generic AI-sounding announcements that erase your voice |

Apply one gut check before hitting enter on any people-related prompt: if your direct report stood behind your desk and read the exact prompt on your screen, would they still trust you? If the answer is no, close the tab.

## Field exercise: build a minimal vault and run one custom agent

Spend 40 minutes this week setting up two durable management habits:

1. Create a local `manager-vault/` folder containing three short files (`team-topology.md`, `active-priorities.md`, `glossary-acronyms.md`, kept strictly free of HR/PII data) inside an enterprise-approved workspace.
2. Run one live upcoming decision (an RFC critique, a Q-planning trade-off, or a tough scope pushback) through the saved-project loop: ask the agent to read your priorities file, ask you five clarifying questions first, and challenge your preferred plan before you write the final one-page decision note in your own words.
