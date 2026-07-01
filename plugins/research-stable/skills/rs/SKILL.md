---
name: rs
description: ResearchStable guide for a single-goal, long-running research workflow stored in `.rs/`. Use when the user asks what ResearchStable is, which rs skill to use, how the `.rs/` state works, or how to continue a research project that prioritizes discovering workable answers over writing papers.
---

# rs - ResearchStable Guide

## Background

ResearchStable exists for research programs that are too large, uncertain, and evolving to be treated as one closeable question. A project has one long-term research objective, and `.rs/` is the living research state for that objective.

The goal is not to produce polished articles. The goal is to make research progress: clarify the objective, investigate live knowledge, collide evidence with the user's ideas, run practical probes, preserve dead ends, and keep iterating until a route becomes strong enough to build on.

## Core Model

Use one `.rs/` root per repository:

```text
.rs/
  brief.md
  map.md
  fronts.md
  directions/
  probes/
  evidence.md
  dead-ends.md
  log.md
  notes/
  tools/
```

Read `references/state-model.md` when you need the file contract.

## Principles

### Advance Research State

Success means the research state moves forward. A useful turn may produce a new direction, retire a weak route, create a probe plan, update evidence confidence, or change the map because new facts arrived.

Do not optimize for completeness, literary quality, or paper structure unless the user explicitly asks for them.

### Keep One Long Objective

Do not create nested programs. The repository is the research program. Use directions, fronts, probes, and notes to manage sub-lines of work.

### Separate Moves From Skills

Checking facts, verifying by experiment, and reshaping the problem are research moves inside the same loop. Do not split the system by "lookup vs validation vs breakthrough"; split by durable responsibility:

- `rs-explore`: discuss, investigate, create or update directions, and decide what needs probing.
- `rs-probe`: run minimal experiments, reproductions, benchmarks, or prototypes.
- `rs-synth`: converge a stage into current conclusions and next moves.
- `rs-close`: archive a direction or cycle and distill durable lessons.

### Preserve Evidence Shape

Keep evidence, inference, speculation, and action separate. Weak evidence is allowed; hidden weak evidence is not. Preserve contradictions and failed routes because they are part of the research state.

### Use Fresh Sources When Facts Move

Browse or otherwise verify current literature, repositories, datasets, releases, benchmarks, policy, and industry practice when the answer may have changed.

## Skill Routing

Use `rs-init` when `.rs/` is missing or structurally incomplete.

Use `rs-explore` when the user wants to push the research forward through discussion, frontier investigation, direction selection, or probe planning.

Use `rs-probe` when a claim or direction needs practical validation through code, benchmark, reproduction, prototype, data analysis, or measurement.

Use `rs-synth` when the project has accumulated enough material that the user needs a stage-level answer, ranking, or next-action decision.

Use `rs-close` when a direction, probe cycle, or research round should be archived, written into dead ends, or distilled into durable notes/tools/facts.

## Startup Protocol

If `.rs/` exists, read `brief.md`, `fronts.md`, `evidence.md`, `dead-ends.md`, and recent `log.md` entries before recommending the next skill. Read direction or probe files only when they are relevant to the current request.

If `.rs/` does not exist, route to `rs-init`.

If the user asks a research question directly and `.rs/` exists, prefer action over taxonomy: choose the skill that will move the current state forward and explain the choice briefly.

## Negative Space

ResearchStable is not a paper-writing pipeline, a citation formatter, a literature review generator, or a single-shot deep research report. Those can happen downstream, but they are not the center of this system.
