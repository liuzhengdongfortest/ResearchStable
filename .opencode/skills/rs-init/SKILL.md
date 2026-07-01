---
name: rs-init
description: Initialize or repair the `.rs/` state workspace for a single-goal ResearchStable project. Use when starting ResearchStable in a repository, when `.rs/` is missing, or when the project needs the standard brief, map, fronts, directions, probes, evidence, dead-ends, log, notes, and tools structure.
---

# rs-init

## Background

ResearchStable needs a persistent research state before exploration can be useful. `rs-init` creates that state without pretending the research goal is already clear.

One repository represents one long-term research objective. Do not create `.rs/programs/`.

## Principles

### Preserve User State

Never overwrite meaningful existing `.rs/` content. If a file exists, keep it and only add missing sections when clearly safe. If a repair could change user-authored text, show the intended change first.

### Scaffold for Evolution

The initial files should be useful even when the goal is still rough. Use placeholders that invite future refinement: north star, hard constraints, rejected assumptions, current intuition, directions, evidence, dead ends, and log.

### Keep It Lightweight

Initialization is not research. Do not fill maps, evidence, or directions with guesses. Record unknowns explicitly and route the next step to `rs-explore`.

## Required State

Create or repair:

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

Use `references/initial-state.md` for starter file content.

## Workflow

1. Check whether `.rs/` exists.
2. Create missing directories.
3. Create missing files from the starter templates.
4. Preserve existing files.
5. Add a timestamped entry to `.rs/log.md` describing initialization or repair.
6. Tell the user the next useful skill is usually `rs-explore`.

## Negative Space

Do not conduct frontier research, create direction rankings, run experiments, or close research questions. `rs-init` only creates the research workspace.
