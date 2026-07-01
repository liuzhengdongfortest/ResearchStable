# ResearchStable

ResearchStable is a single-goal, long-running research workflow packaged as reusable agent skills.

It is built for research programs where the goal is not to produce polished papers, but to make real progress: explore current knowledge, compare tools and methods, form directions, run probes, preserve dead ends, and keep iterating as evidence changes.

## Skills

- `rs`: guide and route the ResearchStable workflow
- `rs-init`: initialize a `.rs/` research state workspace
- `rs-explore`: discuss, investigate, abstract problems, compare current tools, and form directions
- `rs-probe`: run minimal experiments, reproductions, benchmarks, or prototypes
- `rs-synth`: converge current evidence into route rankings and next moves
- `rs-close`: archive routes and distill durable lessons

## Quick Install

Install the full suite with garbage collection for stale skills:

```powershell
npx github:OWNER/REPO install --agent '*' --scope global --yes
```

Replace `OWNER/REPO` with this repository, for example `your-name/ResearchStable`.

See [INSTALL.md](./INSTALL.md) for Codex plugin, Claude Code plugin, OpenCode, and suite installer options.

## Core Idea

ResearchStable assumes AI memory is stale and solution choices are often weak unless grounded in current evidence. Before inventing a plan, `rs-explore` pushes the agent to:

- abstract the task into known problem families;
- search for optimal or near-optimal known methods;
- check papers, open reviews, code, benchmarks, solvers, and tool ecosystems;
- look for failures, critiques, and dead ends;
- only then design a new approach or hand off a practical probe.
