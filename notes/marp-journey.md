# Engineering manager learning journey and Marp slide guide

This guide maps the end-to-end journey from ad-hoc individual prompting to running a high-trust, AI-fluent engineering organization, and explains how to turn both this journey and [slides.marp.md](slides.marp.md) into presentation decks for leadership workshops, tech-lead offsites, or squad lunch-and-learns.

## The four-phase manager journey

```mermaid
flowchart TD
    P1["Phase 1: Grounding & mechanics (Week 1)<br/>Quiet the noise, understand tokens/context/harness, map green vs red zones"] --> P2["Phase 2: Personal workflow & repo context (Week 2)<br/>Build manager vault, shape structured inputs, ship root AGENTS.md + linked ADRs"]
    P2 --> P3["Phase 3: Team pipelines & review gates (Week 3)<br/>Sketch toil pipelines, climb the review confidence ladder, enforce graduation gates"]
    P3 --> P4["Phase 4: Talent, empathy & org metrics (Week 4)<br/>Redesign interviews, coach skeptics & speedrunners, track business outcomes"]
```

### Phase 1: grounding and mechanics
Managers start by resetting expectations. Coding stopped being the bottleneck; problem selection, architecture, and verification now govern delivery speed. You learn how tokens, vectors, stateless context windows, and the agent harness interact, and why writing a 15-line `handoff.md` beats arguing with a degraded 40-turn session.

```mermaid
flowchart LR
    Noise["Long 40-turn thread<br/>(stale errors + context rot)"] -->|Stop & distill| Handoff["15-line handoff.md<br/>(verified facts + open tasks)"]
    Handoff -->|Clean context window| Fresh["Fresh agent session<br/>(high accuracy & low token cost)"]
```

### Phase 2: personal workflow and context-first repos
Before coaching your team, you build firsthand fluency. You set up a local Markdown knowledge vault (`team-topology.md`, `active-priorities.md`, `glossary-acronyms.md`), switch repeatable tasks from loose prose to YAML or Markdown templates, and wire four custom leadership agents (advisor, technical explainer, rehearsal coach, signal triage). In parallel, you upgrade your squad's repository into a navigable knowledge graph with a concise root `AGENTS.md` and cross-linked ADRs in `docs/adr/`.

### Phase 3: toil pipelines and review bottlenecks
Instead of building fragile one-prompt demos, your squad decomposes recurring operational toil (on-call triage, VIP escalations, doc sync, technical spikes) into multi-stage pipelines with deterministic validation gates. Because higher PR speed shifts pressure straight onto code review, you climb the five-step review confidence ladder:

```mermaid
flowchart LR
    C1["1. Canonical patterns"] --> C2["2. CI types & linters"]
    C2 --> C3["3. Behavioral tests & evals"]
    C3 --> C4["4. Automated pre-review"]
    C4 --> C5["5. Risk-tiered merge gates"]
```

### Phase 4: people, talent, and business outcomes
You close the loop on organizational design: redesigning interviews around live flawed-PR reviews and open-book debugging, protecting junior engineering intuition from skill atrophy, leading openly through career anxiety and cognitive fatigue, applying the Six Principles for Effective AI Use, and reporting business impact instead of token theater.

## Slide deck blueprint (26 slides across 4 acts)

Ready-to-present slides live in [slides.marp.md](slides.marp.md), structured so you can present the full 60-minute workshop or pull a single 15-minute act for a staff meeting:

| Slide range | Workshop act | Core takeaway for the room |
| --- | --- | --- |
| Slides 1 to 6 | Act 1: The new bottleneck | Coding is fast; verification, judgment, and AI fluency stages decide outcomes |
| Slides 7 to 13 | Act 2: How the machinery behaves | Stateless turns, the harness, context rot, structured inputs, and manager vaults |
| Slides 14 to 20 | Act 3: Repo graphs, pipelines, and review | `AGENTS.md` + linked ADRs, staged toil pipelines, review tiers, prototype gates |
| Slides 21 to 26 | Act 4: Talent, empathy, and six principles | Hiring signals, junior growth, cognitive pacing, custom EM agents, action plan |

## How to build and export Marp slides

[slides.marp.md](slides.marp.md) uses standard Marp Markdown with an embedded editorial CSS theme (warm paper background, high-contrast slate ink, burnt-terracotta accents, zero external font dependencies required offline).

### 1. Preview live in your browser
Run Marp CLI directly with `npx` from the repository root:

```bash
npx --yes @marp-team/marp-cli@latest --server notes/
```

Open `http://localhost:8080/slides.marp.md` to preview slides with speaker presenter view (`p` key).

### 2. Export standalone HTML, PDF, or PowerPoint
```bash
# Self-contained interactive HTML deck
npx --yes @marp-team/marp-cli@latest notes/slides.marp.md -o notes/slides.html

# Print-ready PDF deck
npx --yes @marp-team/marp-cli@latest notes/slides.marp.md --pdf -o notes/slides.pdf

# Editable PowerPoint (.pptx) deck
npx --yes @marp-team/marp-cli@latest notes/slides.marp.md --pptx -o notes/slides.pptx
```

### 3. Turning Mermaid diagrams from this file into slide visuals
Marp renders clean Markdown tables, code blocks, and SVG images natively. When you want to drop any Mermaid diagram from this file or [master-notes.md](master-notes.md) onto a new Marp slide as crisp vector art:

```bash
# Convert a Mermaid block saved in diagram.mmd into a transparent SVG
npx --yes @mermaid-js/mermaid-cli@latest -i notes/diagram.mmd -o notes/diagram.svg -b transparent
```

Reference the SVG inside `slides.marp.md` with standard Marp image sizing:

```markdown
![w:960 center](diagram.svg)
```

### 4. Extracting a custom 10-slide lightning talk
Each slide in `slides.marp.md` is separated by `---` and carries speaker notes inside HTML comments (`<!-- ... -->`). To cut a 15-minute executive briefing, keep slides `1, 3, 5, 8, 14, 17, 19, 22, 24, 26`. To run a 30-minute tech-lead workshop on repo hygiene and code review, keep slides `1, 4, 8, 10, 14, 15, 16, 17, 18, 26`.
