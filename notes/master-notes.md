# Master course notes: AI for engineering managers

A complete field manual for engineering managers, tech leads, and directors running software teams alongside coding agents such as Codex, Claude Code, and Antigravity.

## Part 1: Foundations for a noisy era

### 1. Starting from honest ground
Engineering management got noticeably harder over the last two years. One side of your feed claims three engineers with agents will replace a 60-person department by autumn. Another side dismisses every model after watching one bad import hallucinate. Caught between executive urgency and engineer skepticism, plenty of managers worry privately that they are falling behind.

Step back from the extremes. Good software still comes from disciplined teams solving verified customer problems with clean engineering fundamentals. Coding agents offer no magic shortcut around unclear requirements, brittle architecture, or weak operational ownership. Nobody knows what org charts look like five years from now. What holds up week after week is approaching the tools with curiosity, speaking plainly about uncertainty, tightening context and processes, and shipping small incremental improvements every Friday.

### 2. The four stages of AI fluency
Organizations rarely jump straight from individual chat tabs to autonomous delivery. Capability compounds across four stages:

```mermaid
flowchart LR
    S1["Stage 1: Individual<br/>Personal prompt crafting"] --> S2["Stage 2: Team<br/>Shared repo context & review bars"]
    S2 --> S3["Stage 3: Organization<br/>Discoverable shared skills & outcome metrics"]
    S3 --> S4["Stage 4: Domain<br/>Knowledge graphs, pull queues & custom agents"]
```

- Stage 1 (Individual fluency): engineers prompt in private chat windows or local editors. Output quality swings wildly from person to person, and codebase entropy rises because three developers solve identical problems three incompatible ways.
- Stage 2 (Team fluency): the squad manages context in Git (`AGENTS.md`, linked ADRs, lint rules), enforces consistent review gates, centralizes proven workflows, and prunes duplicated code.
- Stage 3 (Organizational fluency): multiple teams publish, document, discover, and measure reusable skills and validation pipelines across shared platforms.
- Stage 4 (Domain fluency): work-tracking systems, domain architecture rules, operational runbooks, and custom agents connect cleanly so well-scoped tasks flow through pull-based pipelines with deterministic checks.

### 3. Measuring fluency and picking one priority
When teams assess their fluency honestly, most discover they sit between Stage 1 and early Stage 2. The classic management mistake is launching six initiatives at once: rewriting every wiki doc, building four custom bots, overhauling CI, and mandating new Jira templates in the same week. Everything stalls.

Score your team across four practical habits around shared workflows:

| Habit | Question to answer honestly | Concrete Stage 2 target |
| --- | --- | --- |
| Distributing | How does a working workflow travel from one laptop to the whole squad? | Checked into `.agents/skills/` or `templates/` inside the repo |
| Documenting | Can a teammate run the workflow cold without DMing the author? | Ten-line README stating inputs, command, and expected output |
| Discovering | Do engineers find existing workflows before writing a duplicate? | Indexed in root `AGENTS.md` and demoed in a 20-minute Friday share |
| Measuring | Do we know whether the workflow cut toil or added rework? | Linked to cycle time, review wait time, or on-call triage duration |

Pick one single bottleneck that moves your squad half a stage forward over the next 30 days, finish it, and leave the other five ideas on ice until next month.

### 4. Does AI make you more productive, or just busier?
Shipping faster, building more features, and creating business value routinely get lumped together even though they pull in different directions. Merging 40 pull requests in a week feels exhilarating until you realize half of them added unrequested surface area your on-call rotation now owns forever.

Typing code stopped being the primary constraint in software delivery. Product judgment, system architecture, clean measurement, and staying close to end users determine whether engineering effort pays off. Generated code often compiles cleanly, passes superficial unit tests, and looks polished while solving the wrong problem or violating a subtle production invariant.

### 5. Amplifying human intent across the full SDLC
Coding agents amplify whatever intent and patterns already exist on your team. Feed clear architectural boundaries and crisp acceptance criteria into Codex or Claude Code and you get clean, testable modules rapidly. Feed fuzzy intent into a messy repository and you accelerate technical debt.

Software engineering spans the entire software development lifecycle: planning, designing interfaces, writing code, testing, reviewing, deploying, observing in production, and maintaining systems over years. Think about how electronic spreadsheets changed accounting and finance in the 1980s. Spreadsheets eliminated days of adding columns by hand; in response, businesses expected analysts to model richer scenarios, audit assumptions, and guide strategic choices. Agents shift engineering teams the same way: less time wrestling boilerplate syntax, far greater emphasis on directing agents well, exercising architectural judgment, and owning business outcomes.

### 6. Effective management under high information volume
Agents remove old friction around starting new projects, working across unfamiliar languages, and drafting routine documents. At the same time, they flood Slack channels, issue trackers, and doc folders with ten times more text.

Effective managers resist drowning in ticket velocity. Use agents as distillation engines that compress sprawling inputs into clear trade-off summaries, explicit goals, and concrete next steps so human meetings focus strictly on decisions.

## Part 2: AI foundations for engineering leaders

### 7. Models, tokens, vectors, and probabilistic inference
Managers need accurate mental mechanics so technical discussions stay grounded in real engineering trade-offs.

Language models break text and source code into tokens (word fragments, identifiers, symbols). During inference, those tokens map into high-dimensional numeric vectors, and the model predicts the next token sequence probabilistically based on statistical structure learned during training. Because internal weights span billions of parameters without human-readable rules, models act as black boxes: small phrasing changes or noisy context shifts can alter the output path unexpectedly.

Apply three practical rules from how inference works:

1. Match model class to task phase: pay for slower, deeper reasoning models during architecture planning, RFC stress-testing, and root-cause diagnosis; switch to faster, cheaper execution models once the plan is locked down into small, test-verified file edits.
2. Budget tokens intentionally: reading an entire monorepo blindly on every turn burns budget and dilutes attention. Point agents at exact entry files and targeted search tools (`rg`, `fd`).
3. Reduce hallucinations structurally: ground claims in retrieved repo files, compiler outputs, and schema definitions instead of asking the model to recall your stack from memory.

### 8. Context windows, stateless turns, and the agent harness
Every LLM call is completely stateless. The model remembers nothing from five seconds ago. What creates the experience of an interactive coding agent is the harness (Codex, Claude Code, Antigravity): a deterministic control loop running on the machine or cloud container that collects system rules, tool schemas, prior turns, file contents, and command outputs, and resends that entire payload on every single turn.

```mermaid
sequenceDiagram
    participant EM as Engineer / Manager
    participant H as Agent Harness
    participant Env as Local Repo & CLI Tools
    participant M as Stateless Model

    EM->>H: Structured task + constraints
    H->>Env: Load AGENTS.md + target files
    H->>M: Turn 1 payload (system + tools + files + task)
    M-->>H: Request tool call (edit + pytest)
    H->>Env: Apply edit & run pytest (1 failure)
    H->>M: Turn 2 payload (Turn 1 payload + diff + pytest stderr)
    M-->>H: Refined edit + final verification call
```

Because every turn appends history onto the context window, long sessions suffer accuracy decay. By turn 35, stale error logs, abandoned approaches, and superseded file snippets crowd out active constraints. Whenever an agent starts looping or forgetting a rule from turn 2, stop the thread. Have the agent write a compact `handoff.md` capturing current state, verified decisions, touched files, and remaining steps, then start a brand-new session reading only that handoff.

### 9. Talking with LLMs: structure beats prose
Input format governs output reliability. Freeform paragraphs invite creative variation; structured schemas constrain the model into repeatable slots.

Compare a loose prose prompt against a structured YAML task prompt for reviewing an operational readiness plan:

```text
# Freeform input (inconsistent results)
Can you look over our launch plan for the new webhook worker and tell me if we missed anything around scaling or errors?
```

```yaml
# Structured template input (consistent, checkable output)
task: operational_readiness_review
service: webhook-dispatcher-v2
constraints:
  peak_throughput: "1,200 events/sec"
  delivery_sla: "at-least-once within 60s"
  downstream_quirk: "customer endpoints timeout up to 15s"
return_sections:
  - missing_failure_modes
  - queue_backpressure_risks
  - rollback_gaps
  - blocking_questions_for_author
style_rules:
  - bullet points under 25 words each
  - zero introductory praise
```

Whenever a prompt proves useful twice, save it as a Markdown, YAML, JSON, or XML template. Use a quick first pass to convert your own messy spoken notes into that template before kicking off heavy execution.

### 10. Shaping work tracking into pull-based workflows
Agents struggle in organizations where real requirements hide across four unlinked Slack threads, a stale Google Doc, and a three-word Linear title.

Establish clear hygiene rules across Slack, Linear, Jira, and Airtable:

- Treat chat threads as ephemeral discussion; capture the resulting decision immediately on the canonical ticket or ADR.
- Break quarterly roadmaps down into small, self-contained tickets carrying explicit file entry points, constraints, non-goals, and automated verification steps.
- Tag well-shaped, bounded tickets (`agent-ready` or `green-zone`) so engineers or background cloud agents (such as Codex tasks or Antigravity workflows) can pull and draft them reliably without three rounds of Slack archaeology.

### 11. Context beats raw knowledge, and context rot kills accuracy
Think of a coding agent as a fast junior engineer who aced every computer science textbook yet started at your company twenty seconds ago. They do not lack programming knowledge; they lack local context. When their PR misses an internal convention, manually rewriting their code solves today's ticket and teaches tomorrow's session nothing. Fix the upstream context or lint check so the entire system gets smarter.

Watch out for context rot at the same time. Outdated onboarding notes, deprecated service diagrams, and half-abandoned wiki pages actively poison agent sessions because models treat written context files as authoritative instructions. Schedule monthly 30-minute cleanup sweeps to archive dead docs and keep active context sharp. Remember the decision boundary too: agents synthesize Slack threads, code, and Jira queues to surface options, while humans retain sole authority over priorities, roadmap trade-offs, and promotions.

### 12. Building a manager knowledge vault and saved project plans
Give your own management workflows durable context by maintaining a local Markdown vault (in Obsidian or a private repo folder inside your approved enterprise boundary):

```mermaid
flowchart TD
    Vault["manager-vault/"] --> Onboard["00-context/<br/>team-map.md, priorities-q2.md, acronyms.md"]
    Vault --> Proj["01-projects/payment-ledger-migration/<br/>brief.md, questions.md, plan.md"]
    Vault --> Agents["02-custom-agents/<br/>advisor.md, explainer.md, coach.md, triage.md"]
    Onboard --> Session["Fresh Agent Session"]
    Proj --> Session
    Agents --> Session
```

Run multi-week leadership initiatives as saved project folders instead of disposable chat threads:

1. Write `brief.md` with background, target outcome, constraints, acceptance criteria, and links to source files.
2. Prompt the agent to read `00-context/` plus `brief.md` and ask you five pointed clarifying questions before proposing any plan.
3. Save the agreed research and execution steps into `plan.md`.
4. Dispatch focused runs (or parallel subagents) against individual steps, updating `plan.md` as facts come back so you can pause on Tuesday and resume cleanly next Monday.

## Part 3: effective AI-assisted teams

### 13. Standardize to scale with empathy
Teams scale fluency fastest when they weave agents into shared operational routines instead of leaving everyone to tinker alone. Start with developer-support rotations and on-call handoffs, where consistent runbooks and clean repo patterns save immediate stress for the whole squad.

Keep psychological safety front and center. Learning in public only works when senior engineers and managers normalize showing dead-end prompts, reverted branches, and caught mistakes without ridicule.

### 14. Context-first codebase architecture
Design repositories so both humans and agents navigate from high-level entry points down to exact constraints without wading through noise:

- Root `AGENTS.md` (under 150 lines) lists build/test commands, directory ownership, deprecated paths to ignore, and global invariants.
- Subsystem `AGENTS.md` files inside major packages hold domain-specific rules right next to the code.
- Linked Architecture Decision Records in `docs/adr/` cross-reference each other and cite the modules they govern, forming an explicit in-repo knowledge graph.
- Regular debt reduction removes competing duplicate patterns so agents see one clear canonical implementation to imitate.

### 15. Pipelines over demos: audit and sketch your team's toil
Shiny one-prompt demos impress visitors and crumble under production edge cases. Reliable teams break recurring toil into staged pipelines with defined inputs, outputs, and deterministic validation gates.

Walk your squad through a 45-minute pipeline audit and sketch exercise on a real chore (VIP customer escalations, technical spikes, bug triage, or meeting-note action sweeps):

```mermaid
flowchart LR
    VIP["Input: VIP escalation ticket + account ID"] --> S1["Stage 1 (Agent)<br/>Pull recent tenant errors, deploy diff & SLA tier"]
    S1 --> G1{"Gate 1 (Script)<br/>Tenant ID & timestamps verified?"}
    G1 -->|Pass| S2["Stage 2 (Agent)<br/>Draft root-cause hypotheses + repro command"]
    G1 -->|Fail| HumanRaw["Route raw ticket to on-call lead"]
    S2 --> S3["Stage 3 (Human Engineer)<br/>Verify hypothesis, ship fix & approve customer note"]
```

Map every step currently performed by humans, define the exact input and output contract between stages, and automate one low-risk data-gathering or validation stage first. Measure time saved before touching stage two.

### 16. Review is the bottleneck
As agents double PR creation speed, code review and stability verification immediately constrain team throughput. Build review capacity systematically instead of nagging reviewers to read faster:

1. Document canonical patterns in `AGENTS.md` and `docs/adr/`.
2. Move mechanical rules out of human review into CI linters, strict types, import boundaries, and migration checks.
3. Require fast behavioral integration tests (and inspect test diffs first so agents never mock out the real defect).
4. Configure automated pre-review checks to flag missing ADR constraints or untested edge cases before requesting human eyes.
5. Define explicit risk tiers: allow low-risk doc fixes or patch lockfile updates with passing tests to merge rapidly, while locking `auth/`, `billing/`, `migrations/`, and `infra/` behind mandatory senior `CODEOWNERS` approval.

### 17. Measuring what matters
Ban vanity AI metrics across your organization: percentage of AI-authored lines, individual token leaderboards, raw PR totals, and demo counts all reward bloat and theater.

Evaluate AI investments strictly against business and engineering health signals:

- Customer satisfaction and core product metrics (conversion, task completion, retention, user-reported defects).
- Delivery flow and stability (median PR open-to-merge time, review queue wait time, 7-day revert rate, change failure rate).
- Decision quality (faster, evidence-backed build-versus-kill calls via cheap 48-hour prototypes).
- Responsible resource stewardship (compute and seat spend weighed honestly against hours of toil removed).

### 18. Leading through change and growing engineering talent
Address replacement anxiety directly in 1:1s without making payroll promises you do not control. Share your own mistakes openly, protect focus blocks against parallel-agent cognitive burnout, and anchor career conversations on durable problems that demand human judgment.

Adapt hiring and talent development simultaneously:

- Resumes and take-homes now arrive polished by LLMs, and live coding overlays cheat standard algorithm quizzes. Shift interviews toward live reviews of flawed pull requests, debugging unfamiliar broken services, architectural trade-off discussions, and open-book agent build sessions where candidates must verify and defend every choice.
- Across Junior, Mid, Senior, Staff, and Principal levels, offload mechanical setup toil while actively guarding against skill atrophy. Juniors trace bugs by hand before prompting and defend every line of their diffs; seniors and staff engineers own context architecture, guardrails, and system simplicity instead of drowning as human linters.

## Part 4: effective organizations and leadership practice

### 19. Moving core metrics and converging leadership roles
Faster coding tools do not change why engineering exists: delivering reliable customer and business impact. As implementation friction drops, the line between engineering managers and technical leaders narrows. Managers stay closer to system architecture, pipeline quality, and verification data, while staff leads co-own team fluency, domain context, and cross-functional problem selection. Judge individuals and squads on customer impact and system reliability, never on how loudly they use AI.

### 20. Six principles for effective AI use
Adopt six organization-wide norms that pair high delivery speed with clear accountability:

1. Respect human time: write crisp one-pagers and small focused PRs; never flood peers with unedited walls of generated text.
2. Own shipped changes: whoever merges the commit owns production behavior, on-call pages, and postmortem follow-ups.
3. Optimize for reliability: prefer predictable systems, clear rollback paths, and deterministic checks over clever prompt magic.
4. Use canonical patterns: converge on one well-tested pattern per concern (auth, logging, DB access, retries) so humans and agents share one clear model.
5. Reduce non-standard implementations: delete bespoke wrappers, dead feature flags, and one-off abstractions continuously.
6. Focus on value over building for its own sake: cheap code creation makes saying "no" to low-value features more important than ever, because maintenance cost never dropped to zero.

### 21. Custom agents for engineering managers
Build a small personal bench of four focused management agents inside your approved workspace, wired to read your `manager-vault/00-context/` files:

#### First-principles leadership advisor
```text
Role: Senior management advisor grounded in executive effectiveness.
Context: Read manager-vault/00-context/active-priorities.md and team-topology.md.
Rules:
- Challenge busywork. Ask "If we stopped doing this entirely, what customer or reliability metric would suffer?"
- Push for concentration of effort on one primary bottleneck at a time.
- Return at most 5 sharp questions or concrete trade-off options. Zero motivational filler.
```

#### System and concept explainer
```text
Role: Principal systems architect explaining unfamiliar technical domains to an engineering manager.
Rules:
- Explain the proposal or subsystem at three levels: 2-sentence plain mental model, operational failure modes at 10x load, and 3 concrete questions to ask in tomorrow's design review.
- Name every assumption you cannot verify directly from the repository files provided.
```

#### Executive and 1:1 rehearsal coach
```text
Role: Candid leadership coach and conversation counterpart (all names anonymized).
Rules:
- Play the counterpart realistically for 3 turns, pushing back on scope cuts, timeline expectations, or behavioral feedback.
- After turn 3, step out of character and critique where my statements lacked observable examples, buried the main decision, or sounded defensive.
```

#### Inbox and signal triage assistant
```text
Role: Morning operational signal filter.
Context: Read manager-vault/00-context/active-priorities.md.
Input: Non-confidential PR digest, ticket queue export, and release channel notes.
Output markdown sections:
1. Decisions blocked on me today (max 3 items, with source link).
2. Scope or priority drift against active-priorities.md.
3. Noise safe to defer or delegate.
```
