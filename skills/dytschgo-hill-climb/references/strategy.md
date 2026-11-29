# Strategy and deliverables

## Current state

Map users, jobs, value, and constraints from code, docs, history, tests, and available usage and incident data. Mark inferred needs.

Inventory in-scope code. Trace core journeys, failures, and recovery across entry points, boundaries, dependencies, data models and lifecycles, integrations, runtime, tests, releases, operations, and developer workflows. Record the pinned revision, evidence, coverage, and impact of gaps.

## Target state and ambition levels

Seek order-of-magnitude gains by skipping steps, automating workflows, removing constraints, identifying unmet needs, and revisiting architecture. Compare keeping, simplifying, or replacing the current design when credible. Require demonstrated advantage before recommending a rewrite.

Tag opportunities as validated, hypothesis, or moonshot. Cite evidence for validated opportunities. Give hypotheses and moonshots an affordable test and a condition for abandoning the idea.

Define **entry and exit** criteria for all six levels using product-specific benchmarks, thresholds, and guardrails. Document sequence exceptions.

| Level | Entry | Exit |
| --- | --- | --- |
| 0 — Baseline | Scope and core journeys identified | Reviewable coverage, reproducible baseline, documented gaps, versioned rubric |
| 1 — Foundation | Blocking weaknesses and guardrails named | Agreed thresholds met for defects, debt, and complexity with core behavior intact |
| 2 — Excellence | Stable foundation and representative benchmarks | Product-specific usability, performance, reliability, and engineering standards met |
| 3 — Differentiation | Supported unmet need or competitive gap | Evidence of meaningful user value over alternatives |
| 4 — Exceptional | Validated constraint limiting high-value outcome | Sustained benchmark breakthrough (order-of-magnitude where plausible) |
| 5 — Delusional | Falsifiable transformative hypothesis with bounded cost and impact | Representative experiment demonstrates new value at the declared threshold |

## Portfolio and sequence

Consider new and existing capabilities, UX and visual design, simplification, removal of features or dependencies, debt, architecture, performance, resource use, reliability, security, developer productivity, operations, automation, and experiments.

Give each candidate a stable ID and record its title, problem, codebase evidence, affected components, and expected user or business outcome. Include approach, alternatives, prerequisites, effort, risk, and complexity. State the hypothesis, predicted gain and score change with confidence and ranges where uncertain, acceptance criteria, benchmarks, regression risks, and rollback path.

Rank by outcome, engineering leverage, strategic value, confidence, effort, risk, and dependencies. Map prerequisites, overlaps, and conflicts. Identify quick wins, simplifications, foundations, high-impact moves, risky experiments, moonshots, and declined ideas with reasons. Keep consequential bets on the roadmap. Name the first ready candidate and what could change its rank.

## Delivery checklist

A reviewable report with linked data can cover the requested deliverables.
- Executive product assessment and current-state architecture/capability analysis.
- Evidence-based baseline scorecard and product-specific scoring methodology.
- Target-state vision and entry/exit criteria for all six levels.
- Improvement backlog, prioritized roadmap, and dependency/sequencing analysis.
- Benchmarking/validation framework, execution/review protocol, and risk/regression guardrails.
- Definition of excellence and stopping/reopen criteria (end outcomes/guardrails, budget/evidence limits, restart triggers).

For ongoing runs, use versioned JSON/YAML (models, candidates) and CSV/JSONL (observations, decisions), linked by model version, pinned revision, benchmark ID, and candidate ID, retaining raw evidence and review decisions.
