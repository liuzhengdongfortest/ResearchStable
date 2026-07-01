# Probe Contract

A probe is a bounded practical validation run under `.rs/probes/`.

## Directory

Use:

```text
.rs/probes/YYYY-MM-DD-<slug>/
  probe.md
  scripts/
  results/
```

## probe.md Template

```markdown
# Probe: <Name>

## Research Link

Direction:
Claim or uncertainty:

## Why This Probe Matters

What decision this probe should clarify.

## Minimal Method

The smallest experiment, benchmark, reproduction, prototype, simulation, or analysis that can clarify the uncertainty.

## Safety and Resource Bounds

Runtime:
Hardware:
Data:
External services:
Destructive risk:

## Commands

```text
TBD
```

## Raw Result

What happened before interpretation.

## Interpretation

What the result suggests, with confidence.

## Limits

Why this probe might be misleading or insufficient.

## State Updates

- Evidence:
- Direction:
- Fronts:
- Dead ends:

## Next Move

Continue probing | return to rs-explore | synthesize | close.
```

## Completion Rule

A probe is complete only when the record says what happened, what it means, what it does not prove, and where the result was written back.
