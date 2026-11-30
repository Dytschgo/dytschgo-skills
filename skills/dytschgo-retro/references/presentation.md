# Presentation and delivery

## Surface and theme

- **T3 Code inline:** inspect with `html_preview`, display with `html_render`. Keep `html` and `body` transparent with zero side padding and content-driven height (no `vh` units). When `:root` sets `--background`, the shell keeps `html, body` transparent.
- **Standalone:** when `--background` is unset, the shell adds `html.standalone` (`#100C08` coal, centered to `1144 px`, responsive side padding).
- **Self-contained:** load Geist and Geist Mono from Google Fonts with system fallbacks. Inline all CSS/JS; zero external chart libraries.

## Visual and chart grammar

Start from [assets/runtrace-shell.html](../assets/runtrace-shell.html) and preserve its hairline editorial hierarchy:

- **Palette roles:** crimson `#95122C` = before/worse & regression rings; amber `#FF9408` = after/better & glowing endpoints; `--g-heat` = crimson→ember (`#CA3F16`)→amber; `--g-text` = snow (`#F3F4F5`)→amber→ember hero. Use `--ink-2` (`#DBE0E1`), `--c-amber`, `--c-ember-ink` (`#F27447`), or `--c-reg-ink` (`#E8687E`) for small HTML/SVG text (≥ 4.5:1).
- **Structure:** `.brand` (name the report's own subject, never leave placeholder text) + `h1` + computed summary (`<b>` amber highlights) → `.hero` (`.tokens-hero` + `.mini` stack beside hero chart/diagram) → `.stats` → hairline `.panel` sections (`.panel-head` title + one-line hint) → `.foot`. Divide with 1 px hairlines, never boxed cards. Give every `<th>` visible text or `<span class="sr-only">...</span>` (never empty `<th>`).
- **Helpers (`RT`):**
  - `RT.trace(host, {series, normalize, scale, xLabels, ariaLabel, fmt})` — multi-series trace SVG (`steps: [[label, valOrNull, note?, isReg?, isLB?]]`), auto log scale, unmeasured hatch, regression rings, spread end labels, tooltips, numeric `aria-label`.
  - `RT.multiples(host, list)` — small multiples (`18 rem` min col → 1-col at 390 px), area fill, `.draw` gradient stroke, auto log scale, regression ring, tooltips, numeric `aria-label`.
  - `RT.dumbbell(before, after, min, max, {scale, tip})` — hollow crimson ring, gradient span, glowing amber dot, or hatched grey if either side is `null`.
  - `RT.inlineBar(figText, value, maxVal, {scale, delay, tip})` — amber figure + fixed-width gradient bar (hatched if `value == null`).
  - `RT.stats(host, items)` — dt/dd row with bar pairs (`hatched: true` for unmeasured/capped baselines).
  - `RT.hatch(svg, id)` / `RT.tooltip(el, text)` — grey SVG hatch pattern and viewport-clamped tooltip.
  - `RT.tabs` / `RT.flow` — hairline tabs and workflow stage strip synced to `.inspector`.
- **By report type:**
  - *Speed retro:* `.hero` + normalized `RT.trace` + `RT.stats` + `RT.multiples` + `RT.dumbbell` + `RT.inlineBar`.
  - *Workflow map:* `.hero` + compact inline SVG routing map (`viewBox` width ≤ 560, font ≥ 11 px, ≥ 15 px vertical spacing between stacked `<text>` lines, `RT.hatch`, `RT.tooltip`, numeric `aria-label`) + `RT.flow` inspector (separate automated vs manual gates and failure loops) + `RT.multiples` history + log-scale `RT.dumbbell` / `RT.inlineBar` table.
  - *Comparison + timeline:* `.hero` + absolute `RT.trace` (hatch + regression rings) + `RT.stats` + `RT.dumbbell` + `RT.inlineBar` + `RT.tabs` trade-off inspector.

## Honesty, motion, and safety

- **Honesty:** hatched grey strictly means "not measured" with `<span class="hatch-swatch"></span>` in `.foot`. Lower bounds use Unicode `≥` (`≤` on normalized shares). Put caveats, sample-data labels, and sources in `.foot`.
- **Motion:** stagger `.rise` and self-draw SVG traces; `@media (prefers-reduced-motion: reduce)` shows the finished state.
- **Safe DOM:** create text with `RT.H`/`RT.S` (`textContent`). Escape `<` as `\u003c` in embedded JSON; keep raw source text out of `innerHTML` and JS.

## Verification

Check `1144 px` and `390 px`: zero overflow, zero SVG collisions/clipping, zero console errors, axe-clean ≥ 4.5:1 contrast, numeric `aria-label` on every SVG, working tooltips, keyboard focus, `prefers-reduced-motion` finished state, T3-transparent + `#100C08` standalone modes. State any unavailable renderer.
