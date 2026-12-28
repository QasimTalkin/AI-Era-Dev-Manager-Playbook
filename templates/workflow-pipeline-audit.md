# Workflow pipeline audit and sketch worksheet

Shiny one-prompt AI demos crumble on real operational edge cases. Use this 45-minute squad worksheet to break a recurring team chore into a staged pipeline with clear input contracts, deterministic validation gates, and selective agent automation.

## Step 1: pick one recurring toil workflow

Good first candidates share high weekly repetition, structured digital inputs, and low blast radius if a draft needs human editing:

- [ ] On-call alert context assembly (deploy diffs, runbook links, recent tenant logs)
- [ ] VIP or customer-support escalation triage
- [ ] Technical spike scaffolding and benchmark harness setup
- [ ] Post-merge API documentation and changelog sync
- [ ] Meeting-note or incident-channel action sweep

Target workflow chosen: `________________________________________`
Current weekly human hours spent: `______`

## Step 2: map current stages and contracts

Fill out every stage as the workflow runs today before automating anything:

| Stage # | Action performed | Exact input required | Exact output produced | Current owner (Human / Script) | Failure blast radius (Low / Med / High) |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

## Step 3: choose one stage to convert first

Pick a single Low- or Medium-risk stage (usually context gathering, log correlation, repro-test drafting, or schema diff formatting) and design its deterministic validation gate:

- Stage selected to automate first: `Stage #___`
- Structured input schema (YAML / JSON / CLI flags):
  `________________________________________________________________`
- Agent action and read-only tool permissions granted:
  `________________________________________________________________`
- Deterministic validation gate before output advances (script check, compiler, schema validator, test failure check):
  `________________________________________________________________`
- Fallback when validation fails (route raw input cleanly to human without blocking):
  `________________________________________________________________`
- Human decision gate retained downstream:
  `________________________________________________________________`

## Worked example: VIP escalation triage pipeline

```mermaid
flowchart LR
    T["Trigger: Linear ticket tagged vip-escalation"] --> S1["Stage 1 (Agent - Read Only)<br/>Fetch tenant error logs, last 3 deploys & ADR rules"]
    S1 --> G1{"Validation Gate (Script)<br/>Valid tenant_id, log links & commit SHAs?"}
    G1 -->|Fail| Raw["Post raw ticket alert directly to on-call engineer"]
    G1 -->|Pass| S2["Stage 2 (Agent - Sandbox Branch)<br/>Draft failing reproduction test + 2 root-cause hypotheses"]
    S2 --> G2{"Validation Gate (CI)<br/>Repro test compiles & fails cleanly on main?"}
    G2 -->|Pass| S3["Stage 3 (Human On-Call)<br/>Verify root cause, ship patch & send customer update"]
    G2 -->|Fail| S3
```

Measure median triage-to-diagnosis minutes across ten real escalations before automating a second stage.
