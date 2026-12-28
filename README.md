# AI for engineering managers

A practical SDLC course, interactive scrollytelling GitHub Pages journey, Marp workshop deck, and operational template kit for engineering managers, tech leads, and senior developers building teams alongside coding agents like Codex, Claude Code, and Antigravity.

Coding agents compressed the cost of drafting code, tests, migrations, and documentation. Shipping reliable software still stalls on choosing the right problem, keeping repositories legible as PR velocity doubles, verifying code humans did not type, growing junior engineers without skill atrophy, and leading teams calmly when expectations move faster than habits.

## What lives in this repository

- Eight-module self-paced course (`course/01` through `course/08`) with Mermaid architecture and workflow diagrams, concrete before/after ticket and repo examples, and weekly 45-minute squad field exercises.
- Full four-part master manual ([notes/master-notes.md](notes/master-notes.md)) covering AI fluency stages, LLM mechanics (tokens, vectors, stateless turns, context windows, and the agent harness), structured input design, manager knowledge vaults, toil pipelines, review confidence ladders, hiring upgrades, the Six Principles, and custom EM agents.
- 26-slide Marp workshop deck and extraction guide ([notes/slides.marp.md](notes/slides.marp.md) and [notes/marp-journey.md](notes/marp-journey.md)) ready to present or export to HTML, PDF, and PowerPoint.
- Seven copy-paste team templates (`templates/`) ready to drop into Git repositories, Obsidian vaults, and sprint rituals on Monday morning.
- Interactive scrollytelling GitHub Pages journey ([index.html](index.html)) with smooth Lenis momentum scrolling, a scroll-drawn SVG progress trail, sticky interactive canvases across all eight chapters (live context-window rot and handoff reset, SDLC bottleneck simulator, repo knowledge graph, flawed-PR bug hunt, fluency climber, confidence ladder, and production iceberg), real management call scenarios, a live Team Operating Charter builder, and an opt-in slide-over reference library.

## Eight-module course syllabus

1. [Build a practical mental model for AI](course/01-mental-model-for-ai.md): the four stages of AI fluency, tokens and probabilistic inference, stateless turns and the agent harness, session handoffs, and verification asymmetry.
2. [How engineering work and time shift](course/02-how-engineering-work-shifts.md): shipping faster vs delivering business value, Amdahl's law across the SDLC, amplifying repo patterns, and breaking recurring toil into validated pipelines.
3. [Apply AI to your own management work](course/03-ai-for-your-own-management-work.md): structured Markdown/YAML inputs, setting up a local manager knowledge vault, saved multi-step project plans, four custom EM agents, and strict people-data boundaries.
4. [Context and processes that make AI work](course/04-context-and-processes.md): knowledge vs context, fighting context rot, context-first repo knowledge graphs (`AGENTS.md` + linked ADRs), deterministic CI gates, and shaped pull-based ticket queues.
5. [Roles, team size, and team shape](course/05-roles-team-size-and-shape.md): preventing skill atrophy across Junior to Principal levels, hiring when resumes and closed-book quizzes are gamed, EM and tech-lead convergence, and PM/Design prototype contracts.
6. [Promote healthy AI adoption for developers](course/06-adopting-ai-the-right-way.md): assessing fluency and picking one 30-day priority, standardizing dev support and on-call workflows, coaching skeptics and speedrunners, outcome metrics, and the Six Principles for Effective AI Use.
7. [Build guardrails and encourage prototyping](course/07-guardrails-and-prototyping.md): the five-step review confidence ladder, risk-tiered merge gates, versioned product AI evals, 48-hour sandboxed spikes, and the production graduation gate.
8. [Lead your team through uncertainty](course/08-leading-through-uncertainty.md): addressing replacement anxiety, craft grief, and parallel-agent cognitive fatigue, learning in public, managing executive roadmap expectations, and protecting sustainable pace.

## Operational templates

- [Team `AGENTS.md` and ADR knowledge-graph starter](templates/agents-md-starter.md): <150-line root repo guide plus linked ADR template.
- [AI fluency and business outcome scorecard](templates/ai-adoption-scorecard.md): quarterly Stage 1 to 4 diagnostic, delivery health baseline, excluded vanity metrics, and monthly squad pulse.
- [Guardrails, review confidence ladder, and PR checklist](templates/guardrails-and-pr-checklist.md): repo safety audit, Tier 1/2/3 merge policy, GitHub PR template, and test-diff-first reviewer checklist.
- [Spike brief and prototype graduation checklist](templates/prototype-graduation-checklist.md): pre-spike hypothesis contract and seven-point production readiness gate.
- [Manager workflows, session handoffs, and custom EM agents](templates/manager-workflows.md): `handoff.md` prompt, read-only codebase briefing, YAML RFC stress test, PR CSV script, and four custom EM agent definitions.
- [Manager knowledge vault and project planning starter](templates/knowledge-vault-starter.md): Obsidian/Markdown folder blueprint (`team-topology.md`, `active-priorities.md`, `glossary-acronyms.md`, and saved project brief).
- [Workflow pipeline audit and sketch worksheet](templates/workflow-pipeline-audit.md): 45-minute squad exercise to replace recurring toil one validated stage at a time.

## Master notes, Marp slides, and scratchpad

- [notes/master-notes.md](notes/master-notes.md): end-to-end four-part reference manual unifying every concept, worked example, and diagram.
- [notes/marp-journey.md](notes/marp-journey.md): visual four-phase manager journey plus CLI recipes to build HTML, PDF, and PPTX decks or convert Mermaid blocks to SVG slides.
- [notes/slides.marp.md](notes/slides.marp.md): 26-slide Marp source deck (`npx --yes @marp-team/marp-cli@latest notes/slides.marp.md -o notes/slides.html`).
- [notes/scratchpad.md](notes/scratchpad.md): personal working log for fluency scores, weekly experiments, anonymized 1:1 themes, and future AI-native developer playbook cards.
- [notes/art.excalidraw](notes/art.excalidraw) and [notes/readme.md](notes/readme.md): editable Excalidraw architecture canvas and notes index.

## Interactive journey and GitHub Pages deployment

Open [index.html](index.html) directly in a browser (or run `python3 -m http.server 8000`) to experience the guided eight-chapter journey, interactive canvases, charter generator, and workshop slide player.

To publish on GitHub Pages:

1. Push `main` to GitHub (`git push origin main`).
2. In your GitHub repository, open `Settings -> Pages`.
3. Under `Build and deployment`, choose `Deploy from a branch`, select `main` and `/ (root)`, and click `Save`.

Whenever you edit markdown files under `course/`, `templates/`, or `notes/`, refresh the bundled site payload before committing:

```bash
uv run python scripts/build-site-data.py
```
