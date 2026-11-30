# Presentation and delivery

## Surface and theme

- **T3 Code inline:** inspect with `html_preview`, display with `html_render`. Keep `html` and `body` transparent with zero side padding and content-driven height (no `vh` units). When `:root` sets `--background`, the shell keeps `html, body` transparent.
- **Standalone:** when `--background` is unset, the shell adds `html.standalone` (`#100C08` coal, centered up to `1144 px`, responsive side padding).
- **Self-contained:** load Geist and Geist Mono from Google Fonts with system fallbacks. Inline all CSS/JS; use zero external chart libraries.

## Visual and chart grammar

Start from [assets/runtrace-shell.html](../assets/runtrace-shell.html) and preserve its hairline editorial hierarchy:

- **Palette roles:** crimson `#95122C` = before/worse & regression rings; amber `#FF9408` = after/better & glowing endpoints; `--g-heat` = crimson→ember (`#CA3F16`)→amber; `--g-text` = snow (`#F3F4F5`)→amber→ember hero figure. Use `--ink-2` (`#DBE0E1`), `--c-amber`, `--c-ember-ink` (`#F27447`), or `--c-reg-ink` (`#E8687E`) for small HTML/SVG text so contrast stays ≥ 4.5:1.
- **Structure:** `.brand` + `h1` + computed summary (`<b>` amber highlights) → `.hero` (`.tokens-hero` + `.mini` stack beside hero chart/diagram) → `.stats` → hairline `.panel` sections (`.panel-head` title + one-line hint) → `.foot`. Divide with 1 px hairlines, never boxed cards.
- **Helpers (`RT`):**
  - `RT.trace(host, opts)` — multi-series normalized/absolute trace SVG (auto log scale, `.reveal`, unmeasured hatch bands, regression rings, collision-resolved end labels, tooltips, numeric `aria-label`).
  - `RT.multiples(host, list)` — small multiples (`18 rem` min col → 1-col at 390 px), amber-to-crimson area fill, `.draw` gradient stroke, auto log scale, regression ring, edge-safe x-ticks, tooltips, numeric `aria-label`.
  - `RT.dumbbell(before, after, min, max, opts)` — hollow crimson ring, gradient span (auto-oriented before→after), glowing amber dot, or hatched grey if either side is `null`.
  - `RT.inlineBar(figText, value, maxVal, opts)` — right-aligned amber figure + fixed-width gradient bar (log/lin; hatched if `value == null`).
  - `RT.stats(host, items)` — dt/dd row with before/after bar pairs (`hatched: true` for unmeasured/capped baselines).
  - `RT.hatch(svg, id)` / `RT.tooltip(el, text)` — diagonal grey SVG pattern and viewport-clamped hover/focus tooltip.
  - `RT.tabs` / `RT.flow` — hairline interactive tabs and workflow stage strips synced to `.inspector`.
- **Adapting by report type:**
  - *Speed retro:* `.hero` + normalized `RT.trace` + `RT.stats` + `RT.multiples` + `RT.dumbbell` table + `RT.inlineBar` table.
  - *Workflow map:* `.hero` + inline SVG routing diagram (`RT.S`, `RT.hatch`, `RT.tooltip`, numeric `aria-label`) + `RT.flow` stage inspector (distinguish automated vs manual gates and failure loops) + `RT.multiples` history + log-scale duration comparison.
  - *Comparison + timeline:* `.hero` + absolute `RT.trace` (unmeasured hatch + regression rings) + `RT.stats` + `RT.dumbbell` + `RT.inlineBar` + `RT.tabs` trade-off inspector.

## Honesty, motion, and safety

- **Honesty:** hatched grey strictly means "not measured" and is keyed with `<span class="hatch-swatch"></span>` in `.foot`. Lower bounds use Unicode `≥` (`≤` on normalized shares). Place caveats, sample-data disclosures, and sources in `.foot`.
- **Motion:** stagger `.rise` sections and self-draw SVG traces; `@media (prefers-reduced-motion: reduce)` shows the finished state immediately.
- **Safe DOM:** create text with `RT.H`/`RT.S` (`textContent`). Escape `<` as `\u003c` in embedded script JSON; keep raw source text out of `innerHTML` and executable JS.

## Verification

Check `1144 px` and `390 px` renders: zero overflow, zero SVG collisions/clipping, zero console errors, axe-clean ≥ 4.5:1 contrast, numeric `aria-label` on every chart SVG, working tooltips, keyboard-reachable tabs/stages, `prefers-reduced-motion` finished state, and both T3-transparent and `#100C08` standalone modes. State any unavailable renderer explicitly.
