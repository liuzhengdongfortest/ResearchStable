---
name: rs-explore
description: Core ResearchStable exploration loop for long-term research goals. Use when the user wants to discuss ideas, investigate current research or industry practice, find promising directions, collide hypotheses with evidence, plan probes, or update `.rs/` after new facts change the research map.
---

# rs-explore

## Background

`rs-explore` is the center of ResearchStable. It exists because hard research does not move in a straight line from question to answer. It moves through repeated cycles of conversation, investigation, direction design, practical testing, and state revision.

The output is not a polished report. The output is a better research state.

## Principles

### Treat the User as Research Partner

The user's taste, rejection of paradigms, technical hunches, constraints, and discomfort with existing approaches are research material. Preserve them, test them, and collide them with external evidence rather than flattening them into a conventional question.

### Investigate the Frontier, Not Just Sources

Look for papers, code, benchmarks, datasets, failures, negative results, replication attempts, industry practice, open issues, and tool limitations. When literature or practice may have changed, browse or verify current sources.

Use `references/source-strategy.md` whenever the work depends on current literature, active repositories, benchmark practice, or internet-native ideas. Do not rely on memory for fast-moving research areas.

Before choosing a solution path, tool, framework, benchmark, dataset, or implementation strategy, run an external tool and ecosystem scan. Assume model memory is stale and that the current market or open-source ecosystem may contain a better tool than the agent would invent.

For open-ended optimization, planning, competition, scheduling, game, search, control, routing, allocation, or agent-vs-agent problems, do not start by inventing a strategy. First abstract the problem into known problem families and search for optimal algorithms, theoretical results, solvers, benchmark winners, and close analogues. Only design a new approach after the known and adjacent solution space has been checked.

### Convert Ideas Into Directions

A direction is a living route that might advance the main objective. It should contain a hypothesis, rationale, evidence, risks, probe ideas, and a current status. Use `references/direction-record.md` when creating or updating one.

### Hand Off Uncertainty to Probes

When a direction cannot be decided by reading or reasoning, write a concrete probe handoff for `rs-probe`: what to test, why it matters, minimum viable method, success/failure signals, and safety constraints.

### Keep the Loop Open

After probes or new research arrive, update `.rs/map.md`, `.rs/fronts.md`, direction files, `.rs/evidence.md`, `.rs/dead-ends.md`, and `.rs/log.md` as appropriate. Do not treat a single exploration pass as final.

## Startup

If `.rs/` is missing, route to `rs-init`.

Read:

- `.rs/brief.md`
- `.rs/fronts.md`
- `.rs/evidence.md`
- `.rs/dead-ends.md`
- recent `.rs/log.md`

Then read relevant direction and probe files. Read `.rs/map.md` when the task involves field structure, recent developments, or route comparison.

## Exploration Loop

Use these moves in whatever order advances the state:

- **Clarify**: identify the current intuition, constraint, or decision that matters.
- **Abstract**: translate the concrete task into known problem families, objective functions, constraints, information pattern, action space, adversary model, and evaluation metric.
- **Investigate**: gather current evidence from primary or high-signal sources.
- **Stress**: search for contradictions, failures, limits, and alternative explanations.
- **Design directions**: create or revise candidate routes.
- **Choose next pressure point**: decide whether to keep exploring, start `rs-probe`, synthesize with `rs-synth`, or archive with `rs-close`.
- **Write back**: update the relevant `.rs/` files.

When investigating, run source passes rather than one undifferentiated web search:

- canonical literature;
- newest preprints and open reviews;
- code, benchmarks, and reproducibility artifacts;
- current tools, libraries, products, and ecosystem practice;
- practitioner and industry signals;
- adversarial searches for failures, critiques, and dead ends.

## Output Shape

Prefer compact stateful output:

```text
What changed:
Best current direction(s):
Evidence or contradiction:
Probe handoff, if needed:
State files updated:
Next move:
```

## Negative Space

Do not write paper-style literature reviews, optimize prose quality, or create long background sections by default. Do not invent facts to make the map look complete. Do not run experiments directly; hand practical validation to `rs-probe` unless the work is trivial and clearly within the current exploration turn.
