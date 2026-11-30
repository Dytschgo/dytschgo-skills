# Scoring and benchmarks

## Rubric

Choose relevant dimensions from capabilities, UX and accessibility, visual design, performance and efficiency, architecture, reliability, security and privacy, scalability, maintainability, testing, developer experience, operations, dependencies, documentation, and differentiation. Explain exclusions and prevent double-counting.

Record each dimension's weight, 0–100 score or provisional interval, evidence, weaknesses, confidence rationale, and realistic and ambitious targets. Set weights from needs and risk before evaluation. Weights total 100%. Map criteria to 0–100 with numeric anchors or observable standards and reviewer rationale. Label evidence as measured, qualitative, or unknown. Exclude forecasts. Define aggregation, direction, scoring bands, minimum meaningful change, tolerable regressions, and missing-data rules. Mandatory guardrail failures block acceptance regardless of score.

## Benchmarks

Record each benchmark's ID, revision, procedure, environment, safe fixtures, workload rationale, repeats, aggregation, and raw results path. Control caching, warmup, hardware, configuration, and input mix as relevant. Pair baseline and candidate under equivalent conditions. Cover failure and tail cases, retain failures and outliers, and report uncertainty. Mark unavailable evidence, assumptions, proposed benchmarks, and what local proxies establish.

**Quiet-host timing.** Run timing-sensitive benchmarks serially on a quiet host—pause or cap competing builds, test suites, and subagents during measurement and record host CPU/load alongside samples. Keep noisy or overlapped runs out of score-bearing comparisons.

Package automated quantitative checks in a [runnable benchmark manifest](benchmark-manifest.md), mapping each criterion to benchmark IDs or a manual procedure so another evaluator can rerun at each pinned revision with the same anchors. For testing tracks, include negative controls (planted faults or baseline failures) proving new checks actually catch regressions.

## Test weight sensitivity

Before freezing, define plausible alternate weight profiles for competing priorities. Each uses nonnegative weights totaling 100%. Hold evidence, scoring functions, guardrails, eligibility, dependencies, and non-score ranking factors fixed.

For each profile, recompute the baseline score or interval. Forecast gains using `sum(weight / 100 × predicted dimension change)` and propagate ranges. Rerank ready candidates by the same rule. Report rank reversals, ties, overlapping ranges, and changes to the first ready candidate. Flag decisions or measurements that could resolve sensitive rankings. Present the chosen profile and rationale at review and retain alternates and forecasts.

## Compute, compare, and freeze

- **Complete evidence.** Compute `sum(dimension score × weight / 100)` under frozen rules. Regressions lower scores. Measure simplification and complexity costs alongside correctness and capability.
- **Incomplete evidence.** Propagate unresolved ranges, using 0–100 if unbounded. Report the provisional interval, coverage by weight, and unresolved mandatory checks. Keep weights for unknown dimensions. Require comparable evidence to claim a gain.
- **Freeze and amend.** Version criteria, weights, scoring functions, sampling, thresholds, guardrails, and missing-data rules. Review amendments and their rationale, rescore historical evidence, mark unavailable comparisons, and keep the original series. Use held-out or independent checks against overfitting.
- **Recompute.** Score verified current state. Reuse evidence only if it applies to the revision and conditions. Record predicted and measured gains separately. Task completion, passing tests alone, and projections earn zero points. Show declines after approved exceptions.
