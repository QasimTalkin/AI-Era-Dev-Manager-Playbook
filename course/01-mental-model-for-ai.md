# Module 1: Build a practical mental model for AI

Engineering management got harder over the last two years. Loud voices on social media insist every developer will be replaced by next quarter, while skeptics dismiss coding agents after one hallucinated import. Managers stuck in the middle feel pressure to transform delivery overnight without breaking production.

Calm down the noise first. Good software is still built by disciplined teams, clear thinking, and steady engineering fundamentals. Coding agents are not magic shortcuts, and nobody knows what the industry looks like five years out. What works right now is approaching the tools with honest curiosity, understanding the mechanics underneath them, and making small weekly improvements to how your team works.

## Four stages of AI fluency

Most teams stall because they confuse individual prompt tricks with organizational capability. Fluency grows across four distinct stages:

```mermaid
flowchart LR
    S1["Stage 1: Individual prompting<br/>Ad-hoc chat and copy-paste"] --> S2["Stage 2: Team fluency<br/>Shared AGENTS.md, review norms, low entropy"]
    S2 --> S3["Stage 3: Org fluency<br/>Centralized skills, discovery, outcome metrics"]
    S3 --> S4["Stage 4: Domain fluency<br/>Custom agents, repo knowledge graphs, pull pipelines"]
```

At Stage 1, developers prompt in isolation. One engineer saves four hours a week while the person next to them pastes broken snippets into PRs, and codebase entropy climbs because every session invents different patterns.

At Stage 2, the team shares context in version control (`AGENTS.md`, ADRs, lint rules), agrees on review verification bars, and treats codebase consistency as shared infrastructure.

At Stage 3, multiple squads share reusable skills, templates, and internal guardrails so teams stop reinventing workflows from scratch.

At Stage 4, workflows connect directly to your business domain: structured tickets, domain-specific validation suites, and custom agents tuned to your architecture and operational runbooks.

## How models, tokens, and inference work

Managers do not need to train transformers, yet you do need clear vocabulary for engineering trade-offs, cost reviews, and debugging bad agent runs.

Models read and write tokens (chunks of words, code identifiers, and punctuation). Internally, tokens map to vectors in high-dimensional space, and inference predicts the next plausible token sequence probabilistically from patterns learned during training. Because outputs are probabilistic and weights are opaque, every frontier model behaves as a black box: the exact same prompt can produce a clean patch on Monday and miss an edge case on Tuesday.

Use that mechanic to guide model selection and cost control with your team:

- Use heavier reasoning models when planning architecture, reviewing an RFC, decomposing an ambiguous epic, or untangling a multi-service race condition.
- Use faster, lower-cost execution models for bounded edits where compilers and unit tests verify the output immediately (renaming fields, generating table-driven tests, translating schemas).
- Watch token burn on runaway loops. An agent re-reading 80,000 tokens of raw build logs across 25 turns racks up cost while losing accuracy.

## Context windows, turns, and the harness

A raw language model is completely stateless. It remembers nothing between calls. What makes Codex, Claude Code, or Antigravity feel stateful is the harness: the surrounding software loop that assembles instructions, conversation history, tool schemas, file reads, and terminal outputs on every single turn and sends the entire bundle back into the model's context window.

```mermaid
sequenceDiagram
    participant Dev as Engineer
    participant Harness as Agent Harness (Codex / Claude Code / Antigravity)
    participant Repo as Repo, Shell, and Tools
    participant LLM as Stateless Model

    Dev->>Harness: Task prompt + constraints
    Harness->>Repo: Read AGENTS.md, files, git status
    Harness->>LLM: System prompt + tool defs + full turn history + file contents
    LLM-->>Harness: Tool call (edit file, run test)
    Harness->>Repo: Execute test suite (fails on line 42)
    Harness->>LLM: Previous bundle + new tool output
    LLM-->>Harness: Corrected patch + summary
```

Every turn appends more tokens to that window. As a conversation stretches past 30 or 40 turns, failed attempts, dead-end stack traces, and outdated file snapshots pollute the window. Accuracy drops even when you have not hit the hard token ceiling.

Teach your team the session handoff habit. Whenever an agent session gets long, circular, or muddled, stop arguing with the thread. Ask the agent to write a 15-line handoff file (`scratch/handoff.md`) listing verified facts, files changed, remaining tasks, and dead ends to avoid. Open a fresh session, feed it only `handoff.md`, and watch accuracy snap back immediately.

## Where coding agents succeed vs where they fail silently

Agent reliability depends on two structural conditions: whether ground truth sits inside files the harness can inspect right now, and whether an automated check tells the harness immediately when an edit broke something.

| Work type | Reliability | Concrete example |
| --- | --- | --- |
| Bounded edits with fast feedback | High | Migrating 18 HTTP handlers to Zod schemas with passing unit tests |
| Format and schema translation | High | Turning an OpenAPI spec into typed TypeScript clients and test fixtures |
| Codebase tracing and orientation | High | Mapping every service writing to `orders.status` before a schema migration |
| Undocumented business invariants | Low (silent failure) | Adding retries to a legacy bank client that double-charges on timeout |
| Self-authored test verification | Low (silent failure) | Mocking out the broken database query so the new test turns green |
| Cross-quarter architecture | Low (gradual drift) | Duplicating date helpers across four services instead of extending shared code |

## Matching tools to blast radius

Group tools by execution loop and blast radius instead of weekly benchmark rankings:

- Inline editor completions carry minimal blast radius because a developer reads every line as they type.
- Local CLI and IDE agents (Claude Code, Codex CLI) read across packages, run shell commands, and iterate against local test suites. Keep production credentials out of local `.env` files they can touch.
- Multi-surface and cloud agent workspaces (Codex cloud tasks, Antigravity) run isolated branches, background tasks, browser verification, and parallel subagents. Use them heavily on well-scoped tickets backed by strict CI checks, and keep production database writes, IAM mutations, and billing configs behind explicit human execution.

## The verification asymmetry

Drafting 500 lines of plausible code now takes two minutes. Verifying that those 500 lines obey every tenant boundary, concurrency rule, and latency target still takes a careful engineer 30 to 45 minutes if checked solely by eye. When generation speeds up 10x and verification stays flat, unreviewed complexity piles up in PR queues and 3:00 AM incidents.

## Field exercise: map green/red zones and practice one session handoff

Block 45 minutes with your squad this week and pull six completed tickets from the last two sprints (a bug fix, a feature, a refactor, a migration, a UI change, and an incident follow-up).

1. Sort each ticket into Green (repo context + fast tests let an agent draft safely), Yellow (agent scaffolds options while an engineer drives design), or Red (heavy tribal context or high security/data-loss blast radius).
2. Write down the top two missing repo signals that pushed tickets into Yellow or Red.
3. During your own agent work this week, practice cutting off one long thread at turn 15 by generating a short `handoff.md` and finishing the task in a clean session.
