# Strategy and deliverables

## Current state

Start with the product's audience, jobs, value proposition, and the constraints that matter to its users. Use code, documentation, history, tests, and available usage or incident evidence to corroborate the product story. Identify inferred user needs as such.

Map capabilities to real journeys, including failure and recovery paths. Trace system boundaries, dependencies, data models and lifecycles, integrations, runtime and resource use, test coverage, release and operations, and developer workflows. Inspect subsystems across the in-scope codebase and go deeper where failures or leverage matter most. Record the revision, evidence links, areas checked, and areas blocked or sampled. Explain the effect of missing access or evidence on the assessment.

## Target state and ambition levels

Imagine how this product could deliver an order-of-magnitude gain on a meaningful outcome. Ask which steps users could skip, which decisions or workflows could be instant or automated, which constraints could be removed, and what would justify choosing this product over credible alternatives. Include opportunities users may have yet to articulate and architectural choices a strong team would revisit today. Compare a retained design, a simpler alternative, and a larger change when those options are credible. Require a demonstrated advantage before recommending a rewrite.

Label each opportunity as validated, a reasonable hypothesis, or a speculative moonshot. Cite the evidence for validated opportunities. Give hypotheses and moonshots a cheap, falsifiable experiment and a condition for abandoning the idea.

Translate these stage meanings into product-specific **entry and exit** criteria using named benchmarks, thresholds, and guardrails. Evidence from an earlier level can establish readiness for a later one. Document any exception to the proposed sequence.

| Level | Entry to define | Exit to define |
| --- | --- | --- |
| 0 — Baseline | Scope and core journeys identified | Reviewable coverage, reproducible baseline, documented gaps, and a versioned scoring model |
| 1 — Foundation | Blocking weaknesses and required guardrails identified | Priority defects, debt, and unnecessary complexity addressed to agreed thresholds with core behavior preserved |
| 2 — Excellence | Stable foundation and representative benchmarks available | Product-specific standards met for applicable usability, performance, reliability, and engineering quality |
| 3 — Differentiation | A supported unmet need or competitive gap | Evidence that target users gain meaningful value compared with their current alternative |
| 4 — Exceptional | A validated constraint holding back a high-value outcome | Sustained breakthrough against a representative benchmark, aiming for order-of-magnitude gains where plausible |
| 5 — Delusional | A falsifiable transformative hypothesis with bounded cost and blast radius | A representative experiment demonstrates the proposed new value at the declared threshold. Close disproven ideas without awarding the level. |

## Portfolio and sequence

Consider new capabilities, improvements to existing features, UX and visual design, workflow simplification, code cleanup, technical debt, architecture, performance and resource use, security and reliability, developer productivity, automation, experiments, and removal of features, dependencies, or abstractions. Apply the categories relevant to the product.

Give each candidate a stable ID and record:

- Title, description, problem, codebase evidence, affected components, and expected user or business outcome.
- Proposed approach, credible alternatives including removal or doing nothing where relevant, dependencies and prerequisites, estimated effort, risk, and complexity.
- Testable hypothesis, expected measurable gain and predicted score contribution as a range when uncertain, acceptance criteria, and validation and benchmarking procedure.
- Regression risks, rollback path, and confidence in the prediction. During execution, add measured score change, result confidence, actual cost, new risks, and the decision with evidence.

Rank by user and business impact, engineering leverage, strategic value, evidence and confidence, effort, risk, and dependency order. Show which candidate unlocks which and which candidates overlap or compete. Name quick wins, low-effort simplifications, high-impact moves, foundations and unlocks, high-risk experiments, moonshots, and ideas to decline with reasons. Give consequential opportunities a place on the roadmap even when smaller tasks are easier. Show the first ready slice and which evidence or decision can change the order.

## Delivery checklist

Package the strategy in the requested format. A single report with linked supporting data is sufficient when it remains easy to review.

- Executive product assessment and current-state architecture and capability analysis.
- Evidence-based baseline scorecard and product-specific scoring methodology.
- Ambitious target-state vision with entry and exit criteria for all six levels.
- Comprehensive improvement backlog, prioritized hill climb roadmap, and dependency and sequencing analysis.
- Benchmarking and validation framework, autonomous execution and review protocol, and risk and regression guardrails.
- Definition of excellence and stopping criteria, including which outcomes and guardrails end the climb, what resources or evidence limit the next cycle, and what would justify restarting.

For ongoing use, recommend versioned JSON or YAML for scoring models and candidates, and CSV or JSON Lines for benchmark observations and historical decisions. Link records by model version, pinned revision, benchmark ID, and candidate ID. Retain raw evidence references and review decisions alongside the summaries.
