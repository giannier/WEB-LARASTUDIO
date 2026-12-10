# Brand assets — PROVISIONAL

`lara-wordmark.svg` (LARA + registered mark) and `lara-lockup.svg` (wordmark + "STUDIO & BRANDING"
with side rules) were **auto-traced with potrace** from `LARA ESTUDIO.png` (4500x4500).
Both use `fill="currentColor"`, so they take the text color of their container.

They are good enough for layout and previews but are **not** the master artwork:
curves are approximations, the diagonal cuts are not geometrically exact, and the
paths are a single compound shape (letters cannot be animated individually).

**Before launch the client must supply the official SVG** (see docs/PLAN.md section 11).
When it arrives: replace both files keeping the same names, separate each letter and the
A-cuts into their own paths, and measure `--brand-angle` (src/styles/tokens.css).
