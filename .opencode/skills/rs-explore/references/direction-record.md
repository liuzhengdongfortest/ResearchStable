# Direction Record

A direction is a living research route under `.rs/directions/`.

Use a lowercase hyphenated filename:

```text
.rs/directions/<direction-slug>.md
```

## Template

```markdown
# <Direction Name>

## Status

active | probing | paused | dead-end | stable-finding

## Hypothesis

What might be true or useful if this route works?

## Problem Abstraction

For competition, optimization, planning, control, search, scheduling, game, or agent-vs-agent problems, record the objective, constraints, state/action space, information pattern, adversary/environment model, evaluation metric, known problem family, and known optimal or near-optimal methods checked.

## Why It Matters

How this direction could advance the main research objective.

## Fit With Brief

Relevant constraints, rejected assumptions, and judgment criteria from `.rs/brief.md`.

## Evidence

- Claim:
  Evidence:
  Confidence:
  Limits:

## Contradictions and Risks

- TBD.

## Probe Ideas

- TBD.

## Probe History

- TBD.

## Next Move

Continue exploring | run probe | synthesize | close | pause.

## Change Log

- YYYY-MM-DD: Created.
```

## Status Rules

- `active`: worth exploring now.
- `probing`: waiting on or running practical validation.
- `paused`: not active, but not disproven.
- `dead-end`: rejected or deprioritized with recorded reason.
- `stable-finding`: useful conclusion preserved for future work.
