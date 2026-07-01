---
name: rs-close
description: Close or archive a ResearchStable direction, probe cycle, or research round. Use when the user wants to mark a route as dead, preserve a resolved finding, distill reusable lessons, move durable knowledge into `.rs/notes/` or `.rs/tools/`, or cleanly end a cycle without losing evidence.
---

# rs-close

## Background

ResearchStable needs memory, not clutter. Closing is how the project keeps valuable conclusions while preventing old directions from pretending they are still active.

Closure does not mean the whole research objective is solved. It means a route, cycle, or finding has reached a stable enough state to archive, distill, or remove from the active front.

## Principles

### Preserve Before Moving On

Do not delete research state. Move active directions into dead ends or stable notes only after recording why.

### Distill Durable Lessons

Write reusable conclusions into `.rs/notes/` when they will help future work. Promote reusable scripts or workflows into `.rs/tools/` only when they have survived actual use.

### Keep Active Fronts Honest

Update `.rs/fronts.md` so it reflects what is still worth pursuing. Remove or demote closed routes from active fronts.

### Require Confirmation for Destructive Actions

If closure would delete files, overwrite substantial content, discard data, or publish/share anything, ask for explicit second confirmation before doing it.

## Startup

Read the target direction, relevant probes, `.rs/evidence.md`, `.rs/dead-ends.md`, `.rs/fronts.md`, and recent `.rs/log.md`.

Identify whether the target should be:

- archived as a dead end;
- preserved as a stable finding;
- converted into a reusable note;
- converted into a reusable tool;
- left active because evidence is still insufficient.

## Output Shape

```text
Closed item:
Closure reason:
Evidence and probes used:
State changes:
Durable lessons:
Remaining follow-up:
```

## Negative Space

Do not perform new research, run new probes, or make broad synthesis unless closure depends on a small amount of missing context. Use `rs-explore`, `rs-probe`, or `rs-synth` first when the route is not ready to close.
