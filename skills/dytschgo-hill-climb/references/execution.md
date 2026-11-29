# Execution and review

Run cycles only after reviewed baseline, scoring version, plan, and user implementation authorization. First set budget (time/resources), scope, decision authority, and stop conditions.

For each mandatory guardrail, name the protected journey or contract, check, threshold, and failure response. Cover core capabilities, data integrity, safety limits, and product commitments. Inconclusive critical checks block acceptance.

Record baseline and scoring versions, candidate, revision, evidence gaps, assignments, last decision, remaining budget, and next checkpoint. On resume, check the current revision and worker state before reusing evidence or assigning work.

1. **Measure.** Pin the state and run baseline and guardrail checks before editing. Make missing critical measurements the next evidence task.
2. **Select.** Pick top ready candidate meeting prerequisites and risk limits. Write falsifiable hypothesis, meaningful-change threshold, failure/disproof conditions, expected score delta, and rollback path first.
3. **Implement.** Make the smallest coherent change that tests the hypothesis and preserves contracts. Plan rollback or containment and check affected data, workflows, migrations, integrations, and operations.
4. **Compare.** Run tests and paired benchmarks. Compare outcomes, score, uncertainty, and cost. Check guardrails and side effects across components.
5. **Challenge.** Check that the problem is real, the benchmark represents actual use, and the score resists gaming. Look for simpler options, removals, and hidden costs. Have an independent evaluator reproduce the evidence where authorized and available. Otherwise label the separate pass as self-review. Retain open objections.
6. **Decide and record.** Accept demonstrated gains that pass guardrails. Revise if a targeted fix or measurement can resolve a failure or uncertainty. Revert or reject weak gains, inconclusive data, regressions beyond limits, or budget overruns. Verify rollback recovery. Recompute the score and update the backlog, dependencies, budget, and decision log with measured change, confidence, cost, and new risks.
7. **Repeat or stop.** Stop on target outcomes/guardrails met, exhausted budget/authorization, no worthwhile ready candidate, or unresolvable in-scope safety/evidence blocker. Record achievements, provisional results, and reopen triggers.

**Temporary trade-offs.** A foundation may temporarily dip a metric for a superior unlock only with explicit pre-approval naming metric, allowed decline, evidence, blocked successor, recovery threshold/deadline, and rollback trigger. Keep safety limits intact, show the decline in the score, and roll back/contain if recovery misses the deadline.

Get separate approval for publication, deployment, irreversible operations, and work outside the reviewed scope.
