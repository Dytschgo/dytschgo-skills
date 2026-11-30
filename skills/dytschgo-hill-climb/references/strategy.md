# Strategy and deliverables

## Current state and mandatory tracks

Verify workspace identity first: project name, Git root and remote (or docs-only workspace), pinned revision, and whether uncommitted changes are in scope. If the directory clearly mismatches the named product, surface that before deep work.

Map users, jobs, value, and constraints from code, docs, history, tests, and available usage and incident data. Mark inferred needs.

Inventory in-scope code and cover four first-class tracks for every runnable product (explain exclusions explicitly, such as a docs-only workspace):

1. **Product, UX & design.** Core user journeys, accessibility, visual clarity, workflow friction, and removals/simplifications.
2. **Testing & verification.** Real-boundary integration and end-to-end coverage, negative controls proving tests catch planted faults, CI runtime, and flake/retry rate.
3. **Performance & resources.** Real or representative synthetic workload latency (p95/p99), startup/build/bundle size, memory/payload budgets, and profiling hotspots.
4. **Architecture, reliability, security & ops.** Data integrity, crash/rollback recovery, technical debt, dependency/supply-chain hygiene, releases, and developer workflows.

Give every applicable track at least one observed baseline measurement (or named external blocker) and at least one locally executable ready candidate before delivery.

## Target state and ambition levels

Seek order-of-magnitude gains by skipping steps, automating workflows, removing constraints, identifying unmet needs, and revisiting architecture. Compare keeping, simplifying, or replacing the current design when credible. Require demonstrated advantage before recommending a rewrite.

Tag opportunities as validated, hypothesis, or moonshot. Cite evidence for validated opportunities. Give hypotheses and moonshots an affordable test and a condition for abandoning the idea. Pair any human-study hypothesis in Levels 3–5 with a **code-testable local breakthrough** (prototype, architecture shift, or benchmarked 10× gain) so ambitious levels stay executable without waiting on external participant cohorts.

Define **entry and exit** criteria for all six levels using product-specific benchmarks, thresholds, and guardrails. Document sequence exceptions.

| Level | Entry | Exit |
| --- | --- | --- |
| 0 — Baseline | Scope, workspace identity, and core journeys identified | Reviewable four-track coverage, reproducible baselines, documented gaps, versioned rubric |
| 1 — Foundation | Blocking weaknesses and guardrails named | Agreed thresholds met for defects, debt, test boundaries, and complexity with core behavior intact |
| 2 — Excellence | Stable foundation and representative benchmarks | Product-specific usability, performance, testing, reliability, and engineering standards met |
| 3 — Differentiation | Supported unmet need or competitive gap | Evidence of meaningful user or workflow value over alternatives |
| 4 — Exceptional | Validated constraint limiting high-value outcome | Sustained benchmark breakthrough (order-of-magnitude where plausible) |
| 5 — Delusional | Falsifiable transformative hypothesis with bounded cost and impact | Representative local prototype or experiment demonstrates new value at the declared threshold |

## Portfolio and sequence

Consider new and existing capabilities, UX and visual design, simplification, removal of features or dependencies, debt, architecture, performance, resource use, reliability, security, testing maturity, developer productivity, operations, automation, and experiments.

Give each candidate a stable ID, track tag, and readiness status (`ready-local`, `needs-approval`, or `blocked-external`). Record its title, problem, codebase evidence, affected components, and expected user or business outcome. Include approach, alternatives, prerequisites, effort, risk, and complexity. State the hypothesis, predicted gain and score change with confidence and ranges where uncertain, acceptance criteria, benchmarks, regression risks, and rollback path.

Rank by outcome, engineering leverage, strategic value, confidence, effort, risk, and dependencies. Map prerequisites, overlaps, and conflicts so non-conflicting candidates can execute in parallel waves. Identify quick wins, simplifications, foundations, high-impact moves, risky experiments, moonshots, and declined ideas with reasons. Keep consequential bets on the roadmap. Name the first ready execution wave and what could change its rank.

## Delivery checklist

A concise, reviewable report with linked data covers the requested deliverables:
- **Decision summary** (top of report): baseline score/interval, #1 measured bottleneck per track, first ready execution wave, and what `"go"` authorizes (continuous local execution across ready candidates vs separate external gates).
- Executive product assessment and four-track current-state analysis.
- Evidence-based baseline scorecard and product-specific scoring methodology.
- Target-state vision and entry/exit criteria for all six levels (with code-testable Level 3–5 bets).
- Improvement backlog, prioritized roadmap, and parallel-wave dependency/sequencing analysis.
- Benchmarking/validation framework, execution/review protocol, and risk/regression guardrails.
- Definition of excellence and stopping/reopen criteria (end outcomes/guardrails, budget/evidence limits, restart triggers).

For ongoing runs, use versioned JSON/YAML (models, candidates) and CSV/JSONL (observations, decisions), linked by model version, pinned revision, benchmark ID, and candidate ID, retaining raw evidence and review decisions.
