---
name: rs-synth
description: Synthesize a ResearchStable stage into current conclusions, confidence, route ranking, and next moves. Use when `.rs/` has accumulated directions, evidence, probes, or dead ends and the user needs to know what is currently most credible or worth doing next.
---

# rs-synth

## Background

Exploration creates a lot of state. `rs-synth` periodically compresses that state into a decision-grade view without pretending the research is finished.

The goal is convergence for action: what is strongest now, what is weak, what is blocked, and what should happen next.

## Principles

### Rank Routes by Usefulness

Rank directions by expected contribution to the main objective, evidence strength, feasibility, probe results, risk, and fit with the user's constraints. Do not rank by how easy they are to explain.

Before recommending a route, check whether the current tool, product, library, or open-source ecosystem offers a better path than the route the agent would naturally choose. If the tool landscape is stale or unknown, route back to `rs-explore` for a tool/ecosystem scan instead of pretending the ranking is mature.

### Preserve Uncertainty

Confidence is part of the conclusion. Separate supported claims, plausible inferences, speculation, and unknowns.

### Use Negative Evidence

Dead ends, failed probes, contradictions, and missing data should affect synthesis. Do not only summarize successful material.

### Produce Next Moves

Every synthesis should leave the project easier to continue: choose the next exploration topic, probe, route to close, or optimization target.

## Startup

Read:

- `.rs/brief.md`
- `.rs/fronts.md`
- `.rs/evidence.md`
- `.rs/dead-ends.md`
- relevant `.rs/directions/`
- relevant `.rs/probes/`
- recent `.rs/log.md`

Read `.rs/map.md` when route ranking depends on the external field.

## Output Shape

Use this shape unless the user asks for something else:

```text
Current best picture:
Direction ranking:
Evidence that matters:
Current tool/ecosystem check:
Contradictions and dead ends:
Unknowns that still block progress:
Recommended next moves:
State updates:
```

Update `.rs/fronts.md`, `.rs/evidence.md`, and `.rs/log.md` when the synthesis changes the working state.

## Negative Space

Do not write a literature review, paper discussion section, or comprehensive project history. Do not close a direction unless the user asked for closure or the conclusion is already confirmed.
