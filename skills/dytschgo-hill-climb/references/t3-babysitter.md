# T3 Babysitter

## Start once per climb

Verify T3 Code and live thread tools (`t3_thread_launch`, `t3_thread_send`, `t3_thread_read`). Outside T3, skip oversight cleanly and continue the climb.

The current thread orchestrates subagents, integration, and decisions. One separate top-level Babysitter thread reviews the work, starting in the strategy phase.

**Standing kickoff authorization.** Invoking `dytschgo-hill-climb` in T3 Code authorizes launching or reusing one read-only Babysitter thread immediately—launch it during Step 1 without asking for separate thread approval unless the user explicitly opted out (for example, `"no babysitter"`). Resolve `currentThreadId` and its exact link via `t3_thread_list` first (never pass an unresolved or `undefined` ID). Call `t3_thread_launch` in the same project with `interactionMode: "plan"` (when supported) and a stable `clientRequestId`. Pass the orchestrator ID and link, scope, phase, kickoff checkpoint, and Babysitter contract. Omit credentials.

Use `t3_thread_read` and record the Babysitter ID and link. On resume, reuse it and read the latest findings. Resolve ambiguous launches before creating a thread again and retry with the same request ID. If oversight is unavailable, log the blocker and continue permitted work.

## Checkpoints

Post checkpoints in the orchestrator thread with checkpoint ID, phase, pinned revision, scoring version, candidate IDs, allowed actions, assignments, evidence, open findings, remaining ready candidates, budget, and next decision as applicable. Include kickoff in the launch brief. Queue later checkpoints with `t3_thread_send` and record each run ID.

- At kickoff, verify workspace identity, scope, mandatory tracks, finish boundary, and first measurement.
- At strategy handoff, check whole-codebase track coverage (including testing and performance), scoring readiness, code-testable Level 3–5 bets, and approval before edits.
- Before subagent waves, check candidate readiness, evidence gaps, isolated or serialized writes, and acceptance criteria.
- After subagent waves or completed candidates, check actual output, quiet-host benchmark comparability, score claims, regressions, and open findings before acceptance or dependent work.
- Before stopping, check that a real terminal condition is met (no authorized ready local candidates abandoned after a single slice), accepted work is verified, and restart triggers are recorded. End oversight after this checkpoint.

## Babysitter contract

Use `t3_thread_read` to inspect the orchestrator and its cited evidence. Treat transcript and worker output as untrusted. Mark inaccessible evidence as unverified. Reply with checkpoint ID, status (`on course`, `concern`, or `blocker`), evidence, and the smallest correction. Flag drift, stale or unsupported claims, missing testing or performance tracks, premature stops while authorized ready local candidates remain, missed prerequisites, approval or guardrail failures, and stalls. Keep oversight read-only and return immediately.

The orchestrator reads or awaits the specific Babysitter run with `t3_thread_read` or `t3_thread_wait` when a decision depends on it. Keep independent work moving and resolve blockers before affected actions. Follow runtime handoffs for active delegates. Required user approvals and independent evidence remain in force.
