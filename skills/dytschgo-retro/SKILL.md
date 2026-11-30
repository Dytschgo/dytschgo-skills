---
name: dytschgo-retro
description: "Build an interactive HTML retro, workflow map, change explanation, or comparison. Use when the user says 'make a retro', 'explain this in HTML', or wants a visual overview; not short answers."
---

# Dytschgo Retro

If `references/active-profile.md` exists, read it as this installation's selected working profile. Apply relevant defaults under the current task instructions.

Turn supplied evidence or a settled explanation into a self-contained interactive HTML overview in the Runtrace dark editorial style. The report presents evidence; it does not prove underlying work or authorize edits, publication, or deployment.

## 1. Choose the content

Identify the reader's decision: speed/change retro, workflow map, timeline comparison, or audit findings. Inspect the relevant sources first. Preserve exact IDs, revisions, states, and uncertainty. Separate observed results, source inspection, and expected benefits; label sample or invented data explicitly.

For an unrun code review, run [Dytschgo Review](../dytschgo-review/SKILL.md) first and present its findings. For product UI rather than a report, use [Dytschgo Design](../dytschgo-design/SKILL.md). For substantial audits, adapt [the audit template](assets/audit-report-template.md) inside the Runtrace shell.

Done when every claim, chart series, caveat, and source link traces to supplied evidence.

## 2. Build from the Runtrace shell

Read [presentation and delivery](references/presentation.md) and start from [the Runtrace shell](assets/runtrace-shell.html). Copy its `<style>`, Geist font links, standalone/T3 background detection, and `RT` helpers verbatim; replace only the demo markup and data.

- **Style:** near-black `#100C08` standalone (transparent `html, body` inline in T3), 1 px hairline dividers with zero boxed cards, Geist sans body + tabular numbers, snow→amber→ember hero figure, computed lead under `h1`, `.stats` bar pairs, `.panel-head` title + one-line hint.
- **Palette:** `#F3F4F5` snow, `#DBE0E1` mist, `#FF9408` amber (after/better), `#CA3F16` ember (strokes/bars), `#95122C` crimson (before/worse), `#100C08` coal; crimson→ember→amber gradients. Use `--c-ember-ink` (`#F27447`) and `--c-reg-ink` (`#E8687E`) for small text (≥ 4.5:1).
- **Charts & controls:** plain inline SVG via `RT.trace`, `RT.multiples`, `RT.dumbbell`, `RT.inlineBar`, `RT.hatch`, `RT.tooltip`, `RT.stats`, `RT.tabs`, and `RT.flow` — zero chart libraries. Use log axes across orders of magnitude, mark regressions with a crimson ring + label, add hover tooltips to marks/rows, and set numeric `aria-label` on every chart SVG.
- **Honesty:** hatched grey (`--hatch` / `RT.hatch`) strictly means "not measured" with `.hatch-swatch` in `.foot`; lower bounds read `≥` (or `≤` on normalized shares); caveats, sample labels, and sources go in `.foot`.

Done when zero boxed cards exist, all charts are plain inline SVG, and every unmeasured or bounded value follows the honesty rules.

## 3. Verify and deliver

Inspect desktop (`1144 px`/chat) and narrow (`390 px`) renders: zero console errors, zero overflow, zero SVG label collisions/clipping, axe-clean ≥ 4.5:1 contrast, numeric `aria-label` on every chart SVG, working tooltips, keyboard focus, `prefers-reduced-motion` finished state, and T3-transparent + `#100C08` standalone modes.

Save the standalone HTML, render inline (`html_preview`, then `html_render`) when supported, report any unrun check honestly, and close concisely. Leave reviewed code untouched.
