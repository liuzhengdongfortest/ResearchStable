# Research Source Strategy

Use this reference when `rs-explore` needs to investigate a research direction with current external information.

## Principle

Do not treat "search the web" as one action. ResearchStable exploration should move through source layers, because each layer catches different evidence and different failure modes.

The goal is not to cite many sources. The goal is to find sources that change direction choice, probe design, confidence, or dead-end status.

## Source Layers

### 0. Problem Abstraction Pass

Use this layer before searching for solutions to open-ended competitions, planning problems, optimization tasks, scheduling, games, search/control problems, routing, allocation, resource management, or programs that compete against other programs.

Start by translating the concrete contest into a research/search shape:

- objective function: what is maximized or minimized?
- constraints: time, memory, API limits, hidden information, legal moves, hardware, data access;
- state and action space: what decisions are made, at what frequency, with what observability?
- adversary or environment: deterministic, stochastic, strategic, adaptive, multi-agent, self-play, online?
- evaluation metric: leaderboard score, win rate, regret, cost, latency, robustness, sample efficiency;
- known problem families: online algorithms, planning, reinforcement learning, bandits, game theory, combinatorial optimization, integer programming, constraint programming, dynamic programming, Monte Carlo tree search, heuristic search, evolutionary search, auction/resource allocation, scheduling, routing, mechanism design, control, or simulation optimization.

Then search in this order:

1. exact or optimal algorithms for the abstracted problem family;
2. contest-specific writeups, winning solutions, postmortems, and benchmark leaders;
3. close analogues in papers, code, solvers, and industry practice;
4. general-purpose solvers or libraries that can model the problem;
5. only then new strategy design or custom heuristics.

Write the abstraction into the relevant direction file before committing to a solution route.

### 1. Canonical Scholarly Graph

Use this layer to establish prior art, citation neighborhoods, author clusters, and field vocabulary.

Good starting points:

- Semantic Scholar Academic Graph API: papers, authors, citations, venues, recommendations, and datasets.
- OpenAlex API: open catalog of works, authors, sources, institutions, topics, and semantic search.
- Crossref REST API: DOI and publication metadata.
- Field-specific indexes such as PubMed/PMC via NCBI E-utilities for biomedical topics.

Use this layer to ask:

- What is the established name for this idea?
- Which papers are central or highly connected?
- Which authors, labs, venues, or topic clusters recur?
- What older work might current terminology be hiding?

### 2. Newest Preprints and Open Review

Use this layer when the field moves quickly or the user cares about current frontier practice.

Good starting points:

- arXiv search/API and category pages for recent preprints.
- OpenReview for submissions, reviews, decisions, comments, and venue-specific discussion.
- Conference websites and proceedings for accepted papers not yet well indexed elsewhere.

Use this layer to ask:

- What appeared recently that could change the map?
- Which ideas are being criticized in reviews?
- Which rejected or withdrawn submissions still contain useful attempts?
- Which claims are too new to have independent confirmation?

### 3. Code, Benchmarks, and Reproducibility Artifacts

Use this layer to decide whether an idea can be tested, reproduced, or borrowed into a probe.

Good starting points:

- Authors' GitHub/GitLab repositories and project pages.
- Hugging Face Papers, models, datasets, Spaces, and leaderboards.
- Benchmark-specific leaderboards such as HELM, LMSYS Chatbot Arena, MTEB, Open LLM Leaderboard, MLPerf, or domain-specific equivalents.
- Papers with Code historical data archives when useful, but do not assume the old site is a maintained real-time source.
- Emerging replacements or mirrors only after checking their methodology and source freshness.

Use this layer to ask:

- Is there runnable code?
- Are results tied to a clear benchmark, dataset, metric, and evaluation protocol?
- Are the claimed improvements meaningful or benchmark-gamed?
- Can this become a minimal `rs-probe`?

### 4. Practitioner and Industry Signals

Use this layer to catch ideas that have not yet become papers, implementation details omitted from papers, and operational failures.

Good starting points:

- Engineering blogs from credible labs and companies.
- Release notes, model cards, dataset cards, technical reports, and postmortems.
- GitHub issues, pull requests, discussions, and commit history.
- Hacker News, LessWrong, X/Twitter threads, Reddit, Discord/Slack/forum traces, and personal blogs, when treated as weak or lead-generating evidence.

Use this layer to ask:

- What are practitioners actually trying?
- What breaks in real use?
- Which implementation tricks matter but are underdocumented?
- Which claims are hype and need a probe before trust?

### 5. Tool and Ecosystem Scan

Use this layer before choosing an approach, building an internal tool, selecting a benchmark, or accepting an AI-proposed plan.

Good starting points:

- Current package registries and catalogs: npm, PyPI, crates.io, conda-forge, Docker Hub, Hugging Face, GitHub topics.
- Product and hosted-tool landscapes: official docs, pricing pages, changelogs, comparison pages, public roadmaps, release notes.
- Community signal with caution: GitHub stars and forks, issue velocity, maintainer activity, recent releases, Discord/forum activity, Reddit/Hacker News threads.
- Benchmark/tool adoption evidence: papers using the tool, leaderboard references, reproducibility artifacts, integrations, and citations.
- Solver ecosystems: OR-Tools, MiniZinc, SCIP, HiGHS, COIN-OR, Z3, Pyomo, JuMP, Ray/RLlib, Stable-Baselines3, Nevergrad, Optuna, BoTorch, domain-specific competition frameworks, and current alternatives found during search.

Use this layer to ask:

- Does a better current tool already exist?
- Is the proposed build path solving a problem that the ecosystem has already solved?
- Which tool is actively maintained and compatible with the project's constraints?
- What are the hidden costs: lock-in, hardware, licensing, API limits, data leakage, reproducibility, or maintenance?
- Is the agent choosing this tool because it is actually best, or because it is familiar from training data?

Prefer current external evidence over model memory. Treat "I know a library for that" as a lead, not a decision.

### 6. Adversarial and Negative Search

Use this layer before promoting a direction.

Search for:

- failure, limitation, critique, negative result, replication failure;
- "does not work", "ablation", "reproducibility", "bug", "withdrawn";
- benchmark leakage, dataset contamination, shortcut learning, evaluation flaw;
- competing older names for the same idea.

Use this layer to ask:

- What would make this direction false or unhelpful?
- Has someone already tried and abandoned it?
- Is the evidence only positive because the search was biased?

## Source Quality Tiers

Treat sources by what they can prove:

- **Strong evidence**: primary paper with method/detail, official dataset/benchmark documentation, reproducible code plus results, open review with substantive critique, independent replication.
- **Medium evidence**: credible technical report, well-maintained repo, benchmark page with clear methodology, author blog that exposes enough detail to test.
- **Weak evidence**: social media, forums, trend pages, secondary summaries, unsourced leaderboards, marketing pages.

Weak evidence can create leads. It should not settle a direction without stronger support or a probe.

## Research Pass Pattern

For a serious direction, prefer this pass pattern:

1. **Abstraction pass**: map the concrete task into known problem families, objectives, constraints, and evaluation metrics.
2. **Vocabulary pass**: find names, synonyms, older terms, and adjacent communities.
3. **Anchor pass**: identify canonical papers, authors, repos, and benchmarks.
4. **Freshness pass**: search recent preprints, open reviews, and active repos.
5. **Implementation pass**: inspect code, issues, benchmark scripts, configs, and hardware assumptions.
6. **Tool/ecosystem pass**: search for current tools, libraries, products, solvers, and maintained implementations before choosing or building.
7. **Stress pass**: look for failures, critiques, negative results, and alternate explanations.
8. **Probe pass**: decide the smallest practical validation that would change belief.

## Write-Back Rules

Update `.rs/map.md` when source discovery changes the field map.

Update `.rs/fronts.md` when source discovery changes direction priority.

Update the relevant direction file when new evidence, contradiction, or probe idea appears.

Update `.rs/evidence.md` for claims that matter to direction choice.

Update `.rs/dead-ends.md` when evidence strongly deprioritizes a route.

Update `.rs/log.md` with the search pass and the main state change.

## Anti-Patterns

- Do not use arXiv alone as proof. It is a freshness source, not a validation system.
- Do not use social popularity as evidence of correctness.
- Do not let benchmark leaderboards replace reading the evaluation protocol.
- Do not ignore old work because the new paper uses new terminology.
- Do not let the agent invent or hand-roll a solution before checking current tools and market practice.
- Do not solve open-ended planning or competition tasks directly before abstracting them into known problem families and searching for optimal or near-optimal known methods.
- Do not treat familiar libraries as best-in-class without a freshness check.
- Do not produce a beautiful survey if the next useful action is a probe.
