---
name: carlosramosm.dev
description: A personal site built as one shop-drawing sheet — ruled frame, title block, revision table.
colors:
  paper: "#d6d8d1"
  paper-2: "#cdd0c8"
  paper-3: "#c3c7be"
  ink: "#1b1f24"
  ink-2: "#46544e"
  line: "#8a938c"
  line-soft: "#b3bab2"
  field: "#1c4c6b"
  field-2: "#15394f"
  field-ink: "#eaf1f4"
  field-ink-2: "#a9c6d4"
  field-line: "#3d7a9c"
  rev: "#ce3b22"
  rev-ink: "#a32b16"
  on-rev: "#ffffff"
  rev-soft: "rgba(206, 59, 34, 0.1)"
  cyan: "#3e7fa0"
  cyan-soft: "rgba(62, 127, 160, 0.38)"
  row-hover: "rgba(62, 127, 160, 0.11)"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-name)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 70"
  page-title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-page)"
    fontWeight: 700
    lineHeight: 1.08
    fontVariation: "'wdth' 70"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-head)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.012em"
    fontVariation: "'wdth' 70"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-title)"
    fontWeight: 700
    lineHeight: 1.14
    fontVariation: "'wdth' 88"
  sub:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-sub)"
    fontWeight: 700
    lineHeight: 1.2
    fontVariation: "'wdth' 86"
  lead:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-lead)"
    fontWeight: 600
    lineHeight: 1.25
  read:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-read)"
    fontWeight: 400
    lineHeight: 1.55
  prose:
    fontFamily: "Inter Variable, system-ui, sans-serif"
    fontSize: "var(--t-read)"
    fontWeight: 400
    lineHeight: 1.7
  base:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-base)"
    fontWeight: 400
    lineHeight: 1.6
  dimension:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-small)"
    fontWeight: 600
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 85"
  label:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "var(--t-micro)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.2em"
    fontVariation: "'wdth' 88"
  code:
    fontFamily: "JetBrains Mono Variable, ui-monospace, monospace"
    fontSize: "var(--t-small)"
    lineHeight: 1.6
rounded:
  none: "0"
  balloon: "50%"
spacing:
  s0: "0.25rem"
  s1: "0.5rem"
  s2: "0.75rem"
  s3: "1rem"
  s4: "1.5rem"
  s5: "2.25rem"
  s6: "3.5rem"
  s7: "5.5rem"
components:
  action-primary:
    backgroundColor: "{colors.rev}"
    textColor: "{colors.on-rev}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem"
  action-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.rev-ink}"
  action-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.7rem 1.1rem"
  action-ghost-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  balloon:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.balloon}"
    size: "1.625rem"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.rev-ink}"
    rounded: "{rounded.none}"
    padding: "0.85rem 2.1rem"
  index-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1rem 0.75rem"
  index-row-hover:
    backgroundColor: "{colors.row-hover}"
    textColor: "{colors.ink}"
  title-block-cell:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.55rem 0.75rem"
    height: "3.5rem"
  status-rail:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    height: "2.25rem"
  inverted-field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.field-ink}"
    rounded: "{rounded.none}"
    padding: "1rem"
  theme-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.none}"
    padding: "0"
---

# Design System: carlosramosm.dev

## Overview

**Creative North Star: "Plano de taller" — the shop drawing**

The site is one drawing sheet, not a page of content. A fixed ink frame holds the window with
zone letters A–D and numbers 1–6 ruled into its margins; the content lives inside that band; a
title block (the *cajetín*) signs the foot of every sheet and a status rail restates its figures
at the window edge. Nothing on any route is a card. Every region is an area of the same sheet,
differentiated by rule weight, by an inverted diazo field, or by annotation hue — never by a new
background and never by a lifted box.

The material is drafting stock: a cool dusty grey-green ground that is deliberately not cream,
ivory or parchment, drawn on in plumilla ink. The dark theme is not a dimmed copy but the honest
counterpart — a deep blue-slate cianotipo print whose linework reverses to white. Both themes are
the same drawing; they are two prints of it.

The cianotipo print is calibrated for reading at night, and that governs three rules. Its ground
sits at the luminance of a deep slate (`#0d1b26`), not of a saturated blue. An inverted field goes
**darker** than the ground rather than lighter: a near-white panel at region scale is the single
worst glare source in a dark interface, so the field keeps its job of owning a region while losing
its brightness. And the status rail carries its own `{colors.rail-bg}` / `{colors.rail-ink}` pair
instead of borrowing the ink, so a fixed bright strip never sits at the edge of the viewport.
Lettering is tempered off pure white to avoid halation. Article plates ship their own white
grounds, so on this theme they are damped inline and restored to full fidelity on hover and in the
enlarged view, where they are being looked at deliberately.

Density is high and annotated rather than airy. The page reads like an engineering document that
expects to be studied: tabular figures, hairline-ruled tables, numbered balloon callouts on
leader lines, a real dimension line with arrowheads and extension ticks, and a revision triangle
marking what changed. The interaction grammar is CAD selection, not web affordance: pointing at an entity
raises its construction crosshair and prints its dimension. Confirmed rejections: rounded cards,
shadows, gradients, glass, glyph/emoji icons, and monospace worn as a technical costume.

**Key Characteristics:**
- One continuous ruled sheet from frame to title block; no card boxes on any route.
- Colour owns regions, not accents: whole bands invert to the diazo field.
- Revision red is reserved — four uses, no fifth.
- Every figure on a sheet is tabular, and no two figures may disagree.
- Depth is zero; hierarchy is pen weight, width axis, and inversion.
- Motion is plotter motion: lines draw along their length, arrowheads land last, figures tick up.

## Colors

A drafting-stock ground with one ink, one reserved red, one construction hue, and whole regions
inverted to saturated diazo blue.

### Primary
- **Plumilla Ink** (`{colors.ink}`): every frame, zone mark, leader line, rule in ink weight,
  title-block cell border, and all primary lettering. It is also the status rail's ground, where
  the paper colour becomes the lettering.
- **Soft Ink** (`{colors.ink-2}`): secondary lettering — callout text, ledes, hooks, labels, the
  dimension line's arms and end figures.

### Secondary
- **Diazo Blue** (`{colors.field}`): the inverted field. Applied to whole regions — the
  trayectoria band, the closing block, every code block — with reversed lettering
  (`{colors.field-ink}`), reversed micro-labels (`{colors.field-ink-2}`) and reversed hairlines
  (`{colors.field-line}`). `{colors.field-2}` is the field's own border. On the cianotipo theme
  the field darkens instead of inverting to paper, for the night-reading reason recorded above:
  the region still reads as its own field, without becoming a lamp.

### Tertiary
- **Revision Red** (`{colors.rev}`): the sheet's one alarm. It fills the single primary action
  (lettering flips to `{colors.on-rev}`, verified 4.97:1 light / 4.68:1 cianotipo), strokes the
  revision triangle, strokes the stamp, and inks revision figures via
  `{colors.rev-ink}`. It is also the focus ring and the caret.
- **Construction Cyan** (`{colors.cyan}`): drawing aids only — the dash-dot crosshairs over the
  drawn part and the index row, the lettering guidelines ruled through the name
  (`{colors.cyan-soft}`), the row hover field (`{colors.row-hover}`), the hover dimension
  readout, link underlines, and the selection ground.

### Neutral
- **Drafting Stock** (`{colors.paper}`): the sheet. Also the body of the frame margin, so nothing
  peeks under the border.
- **Stock, one tint down** (`{colors.paper-2}`): the detail-view ground for diagrams.
- **Stock, two tints down** (`{colors.paper-3}`): inline code in prose. The only tonal step in
  the system, and it is a tint of the same paper, never a lift.
- **Rule Grey** (`{colors.line}`): the object-weight hairline — table heads, part frames, zone
  band, dimension ticks, scrollbar thumb.
- **Soft Rule** (`{colors.line-soft}`): interior table rows and index-row separators, so a stack
  of rows is quieter than the rule that closes it.

### Named Rules
**The Reserved Red Rule.** Revision red appears in exactly four places: the single primary action
on a surface, revision marks, the stamp, and revision figures. There is no fifth use.
A second red action on one sheet is a defect.

**The Inverted Field Rule.** A region that needs to stand apart inverts to the diazo field with
reversed linework. It never gets a new background colour, a tint, or a border-boxed container.

**The Construction Hue Rule.** Cyan is never content. It draws guidelines, crosshairs, hover
fields and readouts — the marks a draughtsman would erase. If cyan is carrying meaning a reader
must read, the wrong hue was used.

## Typography

**Display Font:** Archivo Variable (self-hosted, `wdth` axis, with Archivo and system-ui fallback)
**Body Font:** Archivo Variable for the sheet; Inter Variable for article prose only
**Label/Mono Font:** Archivo Variable for all labels; JetBrains Mono Variable for code only

**Character:** One grotesque, compressed on the width axis, does all the sheet's lettering — the
way a single lettering template does on a real drawing. Condensed caps for titles, tracked micro
caps for labels, tabular figures for every number. Inter appears only when the sheet stops being
a drawing and becomes a reading surface.

### Hierarchy
- **Display** (700, `clamp(2.5rem, 5.7vw, 4.9rem)`, 0.92, `wdth` 70, uppercase): the name on the
  cover sheet and each route's single page title (route titles run a narrower clamp,
  `clamp(2.25rem, 5vw, 4rem)`). Cyan lettering guidelines are ruled through cap height and
  baseline on the name block only.
- **Headline** (700, `clamp(1.75rem, 3.4vw, 2.75rem)`, `wdth` 70, uppercase): region titles
  inside a sheet.
- **Title** (700, `clamp(1.25rem, 2.1vw, 1.75rem)`, 1.14, `wdth` 88): the revision-note title,
  index row titles (1.25rem), prose `h2` (1.5rem, `wdth` 86, uppercase, ruled above) and prose
  `h3` (1.125rem, `wdth` 90).
- **Body** (400, 1.0625rem, 1.55): the hook and region ledes, capped at 38ch on the cover and
  60ch elsewhere. Supporting copy drops to 0.9375rem / 0.875rem / 0.8125rem for callout text.
- **Prose** (400, 1.0625rem, 1.7, Inter, max 60ch ≈ 72 real characters): article body only.
- **Label** (600, 0.625rem, 0.2em, uppercase, `wdth` 88): table heads, title-block cell names,
  nav links, figure captions, rail cells. The sheet's annotation voice.
- **Dimension** (600, 0.8125rem, 0.1em, uppercase, `wdth` 85): the figure written over a
  dimension line; its end figures run 0.6875rem / 0.12em.
- **Figure** (600, tabular, `tnum`): any number printed on the sheet — rev numbers, dates, spec
  values, hoja and scale cells.
- **Code** (JetBrains Mono, 0.8125rem, 1.6): code blocks on the inverted field; inline code at
  0.875em on `{colors.paper-3}`.

### Named Rules
**The Paired Width Rule.** Every Archivo width is declared twice — `font-stretch: N%` and
`font-variation-settings: "wdth" N` — so the lettering is identical whether or not the variable
axis resolves. A width set only one way is incomplete. The shipped widths are 70 (display), 80
(zone marks, title-block name), 82 (brand), 85 (dimension figures, stamp, rev number, hover
readout), 86/88/90 (prose headings and titles), 88 (labels, table heads, the action).

**The Three Faces Rule.** Archivo letters the drawing. Inter is for article prose and nothing
else. JetBrains Mono is for code and nothing else — monospace is never used to make a label,
figure or heading look technical.

**The Tabular Figure Rule.** Every number on a sheet carries the figure treatment
(`font-variant-numeric: tabular-nums`, set globally on `body` and reasserted on `.fig`). Figures
in a column must align; a proportional digit on a drawing is a defect.

## Layout

The sheet is a fixed frame on the viewport: a 2px ink border inset by `--frame-inset`
(0.875rem, 0.4rem under 48rem), with a 1px grey inner frame inset a further `--zone-band`
(1.125rem, 0.55rem under 48rem) and zone marks — 1–6 along top and bottom, A–D along both sides,
positioned at proportional centres — printed into that band. The frame margin is painted paper so
no content shows beneath it, and the whole assembly is `pointer-events: none`.

Content flows normally inside a single container (`.sheet`: `max-width: 84rem`, centred, with
`padding-inline: clamp(1.75rem, 4vw, 3.25rem)`). The header is sticky under the frame; the
`--rail-h` (2.25rem) status rail is fixed at the frame's bottom edge and the body reserves its
height as bottom padding.

Two spatial arrangements recur. The cover sheet runs a two-column grid, `0.86fr / 1fr` with
`gap: clamp(1.5rem, 4vw, 3.5rem)`: the drawn part with its callouts, spec table and dimension
line on the left, the lettering block, hook and revision note on the right. Interior sheets run a
15rem annotation margin beside the body, the margin sticky at `top: 5.5rem` and separated by a
hairline. Both collapse to one column at 62rem, where the margin's right rule becomes a bottom
rule and the cover inverts order so the lettering block leads and the drawn part follows. The
title block goes two-up at 34rem; zone marks are dropped under 48rem.

Rhythm comes from one eight-step ramp, `{spacing.s0}`–`{spacing.s7}` (0.25 / 0.5 / 0.75 / 1 /
1.5 / 2.25 / 3.5 / 5.5rem). Region padding is `s5` top, `s6` bottom; a footer sits `s6` below the
last region behind a 2px ink rule.

### Named Rules
**The One Sheet Rule.** There is one container width and one frame. A region does not get its own
box, its own max-width or its own ground. If something needs to separate, it rules a line or
inverts to the field.

**The Pen Ramp Rule.** Three weights, used for three jobs: 2px ink for the sheet frame, the
title-block grid and a sheet-closing break; 1px `{colors.line}` for object and table rules
(`{colors.line-soft}` for repeated interior rows); 1px dash-dot cyan for construction geometry.
A fourth weight is not available.

## Elevation & Depth

**There are no shadows in this system.** Not one `box-shadow` is declared. There is no gradient,
no blur, no translucency used as material, and no hover lift anywhere. Depth is strictly
draughting depth: a thing is nearer because its pen is heavier, because it inverts to the diazo
field, or because it carries an annotation layer (crosshair, balloon, leader) that the things
around it do not. The only tonal step in the whole palette is `{colors.paper-2}` /
`{colors.paper-3}`, and both are tints of the same stock used for a detail-view ground and inline
code — never to float a surface.

Stacking is flat and explicit rather than implied: the sticky header sits at z-index 30, the
frame's paper margin at 39, the ink frame at 40, the status rail at 41, the skip link at 60.

### Named Rules
**The No-Lift Rule.** A pointed-at element never rises, scales or shadows. It responds the way a
selected CAD entity does: its construction crosshair appears, its bottom rule darkens to ink, a
cyan extension tick grows from its left edge, and its dimension prints at the right. If a hover
state needs depth to read, the rule weights are wrong.

## Shapes

Everything is square. No border radius is applied to any container, field, button, table, image,
code block or diagram; `{rounded.none}` is the system's only container value. Edges are drawn
edges — a 1px hairline around the drawn part, 2px ink around the sheet and the title-block cells,
a hairline dashed box standing in for a missing image.

Two circles exist, and both are drawing notation: the balloon callout (`{rounded.balloon}`,
1.625rem, hairline ink, paper-filled, numbered) and the 5px dot that terminates its leader line
on the part. The other authored silhouettes are notation too: the dimension line's triangular
arrowheads (CSS border triangles, 0.5rem long, landing on 0.21rem flanks), the revision
triangle,
and the stamp's double-ruled frame with lateral stops, rotated -6.5°, stroked in SVG so the lines
stay 2.5px/1px under non-uniform scaling.

Icons are authored inline SVG on a 17×17 or 15×15 box, `fill: none`, `currentColor` stroke at
1.2–1.4px, `stroke-linecap: square`. No icon font, no icon package, no emoji, no glyph
characters.

## Components

### Buttons
- **Shape:** square (`{rounded.none}`), 2px solid border in its own ink colour.
- **Primary:** solid revision red with white lettering (`{components.action-primary}`), 0.75rem /
  0.18em tracked uppercase at `wdth` 88, with a 15px arrow icon. One per surface.
- **Hover / Focus:** the fill empties to transparent and the lettering goes to `{colors.rev-ink}`
  — the border was always there, so the shape never moves (`background`/`color` 0.15s ease-out).
  The arrow slides 0.2rem on `cubic-bezier(0.22, 1, 0.36, 1)`. The focus ring on a red action is
  drawn in ink, never red on red.
- **Ghost:** transparent with ink border and ink lettering; inverts to ink ground with paper
  lettering on hover. This is the only secondary action form.

### Cards / Containers
There are none. The system has no card primitive, and adding one breaks The One Sheet Rule. What
would be a card elsewhere is one of: a hairline-ruled table, an index row, an inverted field
region, or a labelled title-block cell.

### Inputs / Fields
No text inputs ship (the site is static, contact is `mailto:`). Form-shaped controls follow the
toggle: transparent ground, 1px `{colors.line}` border, square, and a border that goes to
`{colors.rev}` with `{colors.rev-ink}` lettering on hover. The global focus treatment is a 2px
`{colors.rev}` outline at 3px offset; the caret is red.

### Navigation
The top margin strip is the nav. The brand reads `carlosramosm` in 1.0625rem uppercase `wdth` 82
with the `.dev` suffix in `{colors.rev-ink}`; the links are label-grade micro caps in
`{colors.ink-2}`, each with a transparent 1px bottom border that becomes red on hover and ink on
`aria-current="page"`. The bar is sticky on a paper ground and closed by a hairline rule. Under
40rem it becomes two rows — the brand on the first, the links and the theme control spread across
the second above a soft rule — so nothing crosses the sheet margin.

The theme control is **not** navigation and never sits inside `<nav>`: it follows the links as a
sibling, behind a vertical hairline that separates destinations from controls. It is a 2rem square
icon-only button carrying an authored sun or moon at 1.3 stroke — the one place the system borrows
a convention from outside the drawing world, because the metaphor is read without words and a
labelled control in that slot reads as a fourth menu item. It shows the mode it switches *to*, and
its `aria-label` and `title` say so in words.

### Index Row (signature)
The row *is* the link, and the index is the surface. A grid row with label-grade rev, date and
topic cells plus a title and description, separated by soft hairlines and closed by an object-weight
one. On hover or focus-visible: the `{colors.row-hover}` construction field fills, the bottom
rule darkens to ink, a 0.5rem cyan tick grows from the left edge
(`width` 0.16s `cubic-bezier(0.16, 1, 0.3, 1)`), the dash-dot crosshair (horizontal along the
bottom, vertical at 2.25rem from the left) fades in, and the row's `data-dim` readout — reading
time, part count — slides in at the right in cyan at `wdth` 85. On narrow screens the row
restacks to three stacked lines rather than truncating.

### Dimension Line (signature)
A flex assembly: end figure, extension tick (1px × 1.125rem), left arm with its arrowhead, the
dimension figure, right arm with its arrowhead, tick, end figure. Both arms are 1px
`{colors.ink-2}` with CSS-border triangles. It carries the career span as a measured dimension
(`2006 |←— 20 AÑOS —→| 2026`) and the figure is always a value the title block also states.

### Title Block / Cajetín (signature)
A 2px ink grid at the foot of every sheet, `1.5fr 0.8fr 0.8fr 0.6fr`, each cell a label over a
value: DIBUJADO POR (spanning two rows, with the name at `wdth` 80 and the mailto beneath), HOJA,
ESCALA, REV, FECHA, and REFERENCIAS spanning two columns for the real outbound links. Beside it,
the full revision table. Both read their figures from one source.

### Status Rail
A fixed ink bar at the frame's bottom edge carrying the title block's figures in paper-coloured
labels at 0.82 opacity, separated by hairline ticks: name, HOJA, ESC, then the zone being read and
REV at full opacity. The zone cell is the only thing that changes while scrolling; the revision
figure does not move.

### Stamp
Rotated -6.5° about its left edge, double-ruled in SVG with lateral stops, 0.8125rem lettering at
0.26em in `{colors.rev-ink}`. Used for sheet status — an honest empty state is stamped, not
apologised for in prose.

### Detail View
Diagrams in articles are detail views: a hairline box on `{colors.paper-2}` with a ruled head
carrying its label and reference, the diagram centred inside and horizontally scrollable.

### Motion
One grammar, named *trazado*. The `.js-draw` class is added by script only, so the finished state
is the default state and nothing is hidden without JS. Each zone, when it intersects (240px root
margin), un-clips its marked children left-to-right via `clip-path: inset(0 100% 0 0)` → `inset(0)`
over 0.9s `cubic-bezier(0.16, 1, 0.3, 1)`, staggered 90ms per element; dimension arrowheads fade
in at a 0.78s delay so they land last; counters tick to value over 900ms on a quartic ease-out.
Interaction transitions run 0.14–0.22s. Everything collapses under
`prefers-reduced-motion: reduce`, which also neutralises the clip and shows arrowheads outright.

## Do's and Don'ts

### Do:
- **Do** treat every new surface as a region of the same sheet: inside `.sheet` (max 84rem), inside
  the zone band, with the title block at its foot and the rail reporting its figures.
- **Do** use the three-weight pen ramp for every edge — 2px ink for the sheet and the title block,
  1px `{colors.line}`/`{colors.line-soft}` for object and table rules, 1px dash-dot cyan for
  construction.
- **Do** invert a whole region to `{colors.field}` with reversed linework when it must stand apart.
- **Do** declare both `font-stretch: N%` and `font-variation-settings: "wdth" N` on every piece of
  Archivo lettering.
- **Do** print every number as a tabular figure, and source it so the spec table, the dimension
  line, the rail and the title block cannot disagree — one module owns every figure on the sheet,
  including its `DD.MM.AAAA` date notation and the `··.··.AAAA` convention for an unknown day.
- **Do** answer a pointer with CAD selection: construction field, ink rule, cyan tick, printed
  dimension.
- **Do** draw icons as inline SVG with `fill: none` and a 1.2–1.4px `currentColor` stroke on a
  square cap.
- **Do** ship the finished state as the default state and gate all motion behind
  `prefers-reduced-motion`.

### Don't:
- **Don't** add a card, a panel, a rounded container or any border radius on a container — the only
  circles in the system are the balloon callout and its leader dot.
- **Don't** add a `box-shadow`, gradient, blur, glass or hover lift. There are none, and the
  No-Lift Rule is the replacement.
- **Don't** spend revision red on anything beyond one primary action, revision marks,
  the stamp, and revision figures — and never ring a red action in red.
- **Don't** give a region a new background to differentiate it; invert to the field or rule a line.
- **Don't** let construction cyan carry content, or use `{colors.cyan-soft}` for anything but
  lettering guidelines.
- **Don't** set monospace on anything but code, or Inter on anything but article prose.
- **Don't** use glyph characters, icon fonts or emoji as icons.
- **Don't** introduce a spacing value outside `{spacing.s0}`–`{spacing.s7}` or a fourth pen weight.
- **Don't** animate anything by fading it in from nowhere; lines draw along their own length.
