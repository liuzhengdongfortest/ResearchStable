# ResearchStable State Model

One repository represents one long-term research objective. `.rs/` is the living state for that objective.

## Files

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

## brief.md

Purpose: define the durable research program.

Recommended sections:

- North Star
- Hard Constraints
- Rejected Assumptions or Paradigms
- Current Intuitions
- Judgment Criteria
- Open Unknowns

## map.md

Purpose: describe the current external world map.

Track fields, vocabulary, important papers, repositories, datasets, benchmarks, industry practice, standards, failure cases, and live source locations. Update when new literature or practice changes the terrain.

## fronts.md

Purpose: show the active research front.

Track the few directions most worth attention now, why they matter, current confidence, next action, and owner skill (`rs-explore`, `rs-probe`, `rs-synth`, or `rs-close`).

## directions/

Purpose: store living candidate routes. A direction is not a task; it is a route that may evolve across many probes and exploration rounds.

Each direction should state hypothesis, rationale, evidence, probe history, risks, status, and next move.

## probes/

Purpose: store practical validation runs. Each probe should have a record file and any supporting scripts or result artifacts needed to understand what happened.

## evidence.md

Purpose: maintain claim-level evidence.

Use rows like:

```text
Claim:
Evidence:
Source or probe:
Confidence:
Limits:
What would change this:
```

## dead-ends.md

Purpose: preserve rejected or deprioritized routes with reasons. Dead ends can be reopened if new facts arrive, but they should not remain in active fronts.

## log.md

Purpose: timestamped research timeline. Keep entries short and useful for resuming.

## notes/

Purpose: durable research lessons, field notes, reusable explanations, or method notes.

## tools/

Purpose: scripts or workflows that proved reusable after probes.
