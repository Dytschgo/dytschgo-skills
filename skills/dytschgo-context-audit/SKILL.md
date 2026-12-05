---
name: dytschgo-context-audit
description: "Audit agent-facing repository text, move enforceable claims into checks, and use blinded ablation to decide which instructions earn their context."
---

# Audit agent context

Use when asked to prune repository instructions and measure their effect. Establish the audit repo and write scope first. Run retrospective history review only when asked or when selecting a replay, and keep private trace excerpts out of published artifacts. The [original prompt](references/original-prompt.md) is available when someone asks for a pasteable brief.

1. **Inventory.** Run `node <skill-dir>/scripts/context-tree.mjs inventory <repo> HEAD` for tracked paths, blob sizes, and likely guidance. Review the complete list. Include nested agent instructions, skill metadata and references, tool rules, architecture and specs. Reconcile untracked or externally injected guidance separately. For each in-scope file record path, bytes, and audience. Give each actionable claim a source location and one disposition.
   - Restates code or types. Cite the authority and remove the duplicate.
   - Mechanically enforceable. Name the compiler check, type, lint, test, or CI gate that will own it.
   - Irreducible judgment. State the decision it changes and nominate the shortest wording that carries it.

   Finish with a disposition for every in-scope claim. Identify distinct human, release, contractual, or historical uses before touching shared documents.
2. **Enforce.** Prove each new check detects a representative violation and runs through the repo's normal validation path. Remove duplicate prose after the check passes on valid input. Preserve a full-text snapshot for the trial. Establish one common code and checks baseline for all three text arms. Finish with an evidence link or command for every converted claim.
3. **Ablate.** Follow the [blinded replay protocol](references/ablation.md) for one or two real tasks, three fresh replicates per arm per task, and an independent judge. Freeze the pruning rule before launch. Grade only after checking isolation and recording actual instruction exposure. If the harness or judge is unavailable, report that gap and leave judgment-dependent pruning undecided.
4. **Decide.** Apply the registered rule to the measured scope. Report all scores, medians, actual reads and injection, and where extra guidance changed quality or input use. Say which guidance earned its place, what was removed, and which decisions remain unmeasured. Turn recurring reproducible failures into checks. Re-run normal validation and verify pointers after pruning.
