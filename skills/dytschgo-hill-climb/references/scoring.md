# Scoring and benchmarks

## Build a product-specific rubric

Choose dimensions for the product's actual priorities. Consider product capabilities, usability and accessibility, visual design, performance and resource efficiency, architecture and code quality, reliability and resilience, security and privacy, scalability, maintainability and extensibility, testing, developer experience, automation and operations, dependency health, documentation, and differentiation. Explain excluded criteria. Keep overlapping metrics from earning credit twice.

For every applicable dimension, record its weight, current 0–100 score or provisional interval, evidence, weaknesses, confidence with rationale, realistic target, and ambitious target. Define the observable criteria and how to convert results to 0–100. Use numeric anchors for quantitative criteria and observable standards for qualitative rubrics. Label each result as direct measurement, qualitative assessment, or unknown. Give subjective assessments explicit anchors and preserve the reviewer rationale. Keep hypotheses and forecasts out of the observed score.

Assign dimension weights that sum to 100%, and specify the aggregation of criteria within each dimension. Set weights from user needs and product risk before evaluating changes. Record the weight rationale, metric direction, scoring bands, minimum meaningful change, any tolerable regression thresholds, mandatory guardrails, and treatment of missing results. A failed mandatory guardrail blocks acceptance regardless of the aggregate.

## Reproduce the measurements

For each benchmark, record the ID, revision, commands or manual procedure, environment and configuration, safe dataset or fixtures, workload and why it represents use, sample and repeat counts, aggregation, and raw results location. Control confounders such as caching, warmup, hardware, configuration, and input mix as relevant. Report noise or uncertainty and use representative failure or tail cases where an average can hide harm. Test paired baseline and candidate workloads under equivalent conditions. Preserve test failures and outliers according to the declared rules.

Use authorized environments and data. For inaccessible production behavior, state the gap and record what a safe local proxy can establish. Cite measured results with their actual scope. Mark unverified assumptions, unavailable measurements, and proposed benchmarks explicitly.

Package automated quantitative measurements in a [runnable benchmark manifest](benchmark-manifest.md). Map every criterion to its benchmark IDs or its manual evidence procedure. Another evaluator should be able to rerun the same manifest at each pinned revision and apply the same scoring anchors to the resulting evidence.

## Test weight sensitivity

Before freezing the model, choose plausible alternate weight profiles grounded in conflicting product priorities or uncertainty. Keep weights nonnegative and sum each profile to 100%. Hold dimension evidence, scoring functions, guardrails, eligibility, dependencies, and non-score ranking factors fixed.

Recompute the baseline score or interval and forecast each candidate's weighted gain under every profile. Use the sum of `weight / 100 × predicted dimension-score change` and propagate ranges. Rerank the ready candidates by the same prioritization rule using the new forecast. List rank reversals, ties or overlapping ranges, and changes to the first ready slice. Flag choices that depend on an uncertain weight or forecast and identify the decision or measurement that could resolve them. Publish the selected profile and rationale at review. Keep alternate profiles and forecasts as sensitivity evidence.

## Compute, compare, and freeze

For a complete score, sum each current dimension score multiplied by its weight as a fraction of 100. Apply the frozen criterion rules within each dimension. Regressions reduce scores under those same rules. Quantify simplification and ongoing complexity costs with product-relevant criteria, such as steps per successful journey, supported variants, operational burden, or coupling, alongside safeguards for correctness and retained capability.

For incomplete evidence, propagate ranges for unresolved criteria through the frozen aggregation. Use the full 0–100 range where no bounds are defensible. Report the resulting provisional overall interval, known evidence coverage by weight, and unresolved mandatory checks. Keep unknown weights in the calculation. Missing or noisier evidence can reduce confidence and can never by itself substantiate a gain. Use a comparable evidence slice to diagnose changes when coverage shifts, while reporting the full current score or interval.

Freeze and version criteria, weights, scoring functions, datasets or sampling rules, thresholds, guardrails, and missing-data rules after review and before implementation. For a later correction, document the rationale, obtain review, and rescore retained historical evidence under the amended model. When historical data cannot be recovered, mark the affected comparisons unavailable and keep the original series visible. Use a held-out or independent check where a candidate could overfit the benchmark. Separate the evaluator from the author where available and authorized, and retain reproducible inputs and judgments for inspection.

Always recompute from the current measured and evidenced state. Use a prior result only where its evidence still applies to the verified revision and comparable conditions. Record predicted and measured deltas separately, with confidence, cost, and introduced risks. Completion, passing tests alone, and score projections earn no points. A lower observed score remains visible after an approved exception.
