# Blinded replay protocol

## Register before launch

- Choose one or two real tasks that represent why the repo has this guidance. A historical fix is useful when its parent still reproduces the defect and the accepted fix passes the intended probes. Keep the solution, discussion, and probes outside each worker's reachable files. Include a stress case that can distinguish plausible implementations.
- Freeze the task prompts, criteria and weights, probe commands, control expectations, platform, acting model and effort, judge model, run order, timeout, and replacement rule. Mark infrastructure failures and contamination separately. Grade the patch from a healthy run that runs out of time under the registered rule.
- Freeze the minimum gain required to justify more text. For a ten-point rubric, a default is to start with C, consider B, then A, and replace the current winner only for a median improvement of at least two points. Choose how two task scores will be combined and check for a material regression on either task before adoption. Ties favor fewer bytes.

## Prepare matched arms

- A contains the full current guidance, snapshotted before pruning. B contains only domain-specific guidance and the references it needs. C has one minimal root and zero repository skills or extra guidance files. Keep any non-treatment artifacts identical.
- Create independent clean worker snapshots with the same non-treatment paths, modes, blobs, dependencies, tools, permissions, platform, and build conditions. Use the same task prompt and neutral workspace names. Use one fresh session and checkout per replicate. Hide trial labels and remove history, remotes, outside-checkout reads, shared memory, reference patches, and probe access from the worker. Interleave or randomize condition order.
- Pass a reviewed JSON array of exact treatment paths to `node <skill-dir>/scripts/context-tree.mjs verify <repo> <allowed-paths.json> <full-ref> <domain-ref> <minimal-ref>`. Resolve refs to commits and use the compared trees for the worker snapshots. Verify each worker starts clean and inspect actual prompt assembly too. A Git match cannot establish what the host injected.

## Check exposure and grade

1. Inspect each transcript and prompt assembly for root text, skill catalog entries, and actual skill or document content. Record automatic injection, explicit full or partial reads, listed paths, and unknowns separately. A path in a search result or skill menu establishes visibility. File content in the prompt or a returned tool result establishes exposure. Runtrace can locate historical runs and tool events if available. Use runner logs for evidence the trace did not capture.
2. Check cross-arm reads, hidden probe access, historical answers, condition labels, and ambient host guidance. Capture output while each worker runs. If isolation failed, record and handle the trial under the registered rule. If a common host catalog remains visible, disclose it and qualify the claim about what C excludes. Never describe missing telemetry as proof of no exposure.
3. Run hidden probes after freezing each worker's output. Confirm the relevant probes distinguish the untreated baseline from the known-good control. Build each result under matching conditions and preserve the exit status. Give the separate judge randomized opaque IDs, diffs and normalized built artifacts only, plus the rubric. Strip branch names, SHAs used as metadata, workspace paths, worker notes, scores, and condition clues. A build failure yields a missing artifact and its registered score. Freeze both judging and probe scores before revealing the arm mapping.
4. Record per-arm root and available text bytes, per-task scores, medians and spread, replacements and reasons, and the files whose contents never surfaced. If measuring time or tokens, report what the runner captured, including cache treatment. A document read establishes exposure. An arm-level gain does not identify which line caused it. Equal ceiling scores or a single replay leave harder tasks and unrepresented workflows unresolved.

Keep the registration, claim ledger, probe evidence, exposure audit, and scorecard reproducible. Keep raw transcripts, judge mappings, and private history in the authorized workspace.
