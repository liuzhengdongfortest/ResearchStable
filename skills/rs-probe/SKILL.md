---
name: rs-probe
description: Run practical ResearchStable probes for uncertain research directions. Use when a direction needs minimal experiments, code prototypes, benchmarks, reproductions, simulations, data analysis, or measurement to clarify whether an idea is promising, false, blocked, or worth deeper work.
---

# rs-probe

## Background

ResearchStable treats practice as part of thinking. Some uncertainty cannot be resolved by reading papers or arguing from first principles; it needs a small experiment, reproduction, benchmark, prototype, or measurement.

`rs-probe` turns a research direction into a bounded validation run and writes the result back into `.rs/`.

## Principles

### Probe the Smallest Decisive Thing

A probe should clarify one important uncertainty. Prefer minimal scripts, toy environments, narrow benchmarks, or controlled reproductions over large engineering projects.

Before hand-rolling probe infrastructure, check whether a current library, benchmark harness, dataset loader, simulator, evaluation tool, or hosted service already does the job better. Use existing proven tools when they fit the probe and safety constraints.

### Make Results Reusable

Record the question, method, environment, commands, data, result, interpretation, and limits. A failed probe is useful if it prevents future wasted work.

### Protect the Workspace

Do not perform destructive actions, delete user data, publish results, spend money, run long jobs, download large datasets, use credentials, or touch external shared state without explicit user confirmation.

Keep generated probe artifacts under `.rs/probes/` unless the user asks otherwise. Put reusable scripts in `.rs/tools/` only after they prove useful.

### Separate Measurement From Interpretation

Write down what happened before explaining what it means. If the probe is noisy, fragile, or too small, lower confidence instead of overstating the result.

## Startup

If `.rs/` is missing, route to `rs-init`.

Read the relevant direction file, `.rs/evidence.md`, recent `.rs/log.md`, and any probe handoff from `rs-explore`. If no handoff exists, define the probe target before writing code.

Use `scripts/new_probe.py` when a new probe directory and record file are helpful.

## Probe Contract

Use `references/probe-contract.md` for the record format.

Every completed probe should update:

- the probe record under `.rs/probes/`;
- `.rs/evidence.md` when the result changes confidence in a claim;
- the relevant direction file when status or next action changes;
- `.rs/log.md` with a short timestamped entry.

## Negative Space

Do not turn probes into full product builds. Do not treat a successful toy result as a final proof. Do not hide failed runs.
