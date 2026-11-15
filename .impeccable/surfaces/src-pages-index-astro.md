---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/blog/index.astro","src/pages/proyectos/index.astro","src/styles/global.css"]
---

# Surface brief — carlosramosm.dev

Scope: the whole site, led by `src/pages/index.astro`. Visitor mode: **Persuade** on the home
and `/proyectos/`; **Read** on `/blog/` and the article pages, inside the same world.

Audience: a recruiter/hiring manager deciding in sixty seconds, and a peer engineer/tech lead
judging depth. Job: understand who this is, believe he is the technical reference on a team,
and start reading. Primary action, in its working form: **the real article, readable and
openable from the first viewport** — not a button pointing at `/blog/`.

Proof on hand: one real article (`la-moda-de-sdd`), the 20-year record, the sector list, the
stack. No real projects, no testimonials, no metrics — `/proyectos/` ships an honest designed
empty state and must never imply otherwise. Constraints: static GitHub Pages, no backend, no
tracking, no third-party requests, fonts self-hosted via `@fontsource`. Copy may be rewritten;
every fact stays verifiable; the "Samsan Tech" line is retired.

Memorable moment: the career **dimensioned** — a real drafting dimension line with arrowheads
spanning `2006 |<-- 20 ANOS --> | 2026`, and lettering guidelines ruled through the name.

Unresolved: Spanish-only is not confirmed as binding; no i18n is built, nothing blocks it later.

## Direction contract

**THESIS.** The site is one shop drawing sheet: every claim acotado, firmado and revisado, the
way an engineer earns trust on paper. It refuses the portfolio template the category always
ships — centred avatar, stack pills, three rounded cards — and it refuses the near-black
terminal-with-neon-accent portfolio just as hard. Nothing here is a card; everything is a
region of one ruled sheet.

**OWN-WORLD.** Ground is drafting stock: a cool dusty grey-green `#D6D8D1`, deliberately not
cream, ivory or parchment. Plumilla ink `#1B1F24` draws every frame, zone margin, leader line
and title-block rule. Whole regions invert to saturated **diazo blue** `#1C4C6B` with reversed
white linework — the trayectoria band, the code fields, the closing block — so colour owns
regions, not accents. Revision red `#CE3B22` is reserved: revision clouds, rev numbers, the
primary action, the VOID stamp. Construction cyan `#3E7FA0` exists only as hairlines and
lettering guidelines. Dark theme is the honest counterpart: a true blueprint, Prussian
`#0E2A3D` ground with white linework. Type is drafting lettering: **Archivo Variable** across
display, labels and dimension figures, condensed caps and tracked at small sizes with real
guideline rules; **Inter Variable** for article prose only; **JetBrains Mono** for code only.
Component language: hairline frames and zone letters, numbered balloon callouts on leader
lines, dimension lines with arrowheads and ticks, the cajetin (title block) as a real grid of
labelled cells, revision clouds, stamped approval boxes. No rounded cards, no shadows, no
gradients, no glass.

**STORY.** The visitor sees a drawing sheet, not a resume, and understands within one viewport
that this person's output is decisions written down so others can build from them. He reads the
name through its lettering guidelines, takes the three specification figures (20 anos, Java
5->21, 6-10 devs en code review), sees the 20 years drawn as a measured dimension, and finds the
real article posted as revision note 03 — which he opens. The title block tells him who drew it
and that it is at revision 03, not a draft.

**FIRST VIEWPORT.** 1440x900, one sheet inset 18px: 2px ink border, 1px inner frame, zone
letters and numbers in the margins. The top margin strip is the nav — `carlosramosm.dev` left
in condensed caps, PROYECTOS / BLOG / CONTACTO right, tracked, with the theme toggle drawn as a
switch symbol. Left half (zones A-B): the portrait drawn as a part — hairline frame, centre
lines crossing it, three numbered balloon callouts on leader lines (1 20 anos; 2 banca, pagos,
e-commerce, aerolineas; 3 contract-first, ADR, code review); directly beneath it the
dimension line `2006 |<-- 20 ANOS --> | 2026` with real arrowheads and extension ticks. Right half
(zones C-D): CARLOS / RAMOS / MONTOYA in condensed gothic caps at ~76px on three lines, cyan
lettering guidelines ruled through cap height and baseline; the role line tracked beneath; the
one-paragraph hook; then ESPECIFICACIONES as a hairline-ruled table of three label/figure rows.
Lower right: NOTA DE REVISION 03 — the real article, its date, its title at ~30px, its lede, and
`LEER LA NOTA` as a red-outlined action. Bottom right, fixed to the frame: the cajetin, a
700x120 grid — DIBUJADO POR / HOJA 01-04 / ESCALA 1:1 / REV 03 / FECHA / SECTOR / EST. Bottom
left margin: the revision-table stub showing the latest row.

Signature interaction: **the sheet is revised as you read**. Scrolling advances the REV counter
in the title block and posts each section as a revision row; hovering any annotated element
raises its construction crosshair and shows its dimension, the way selecting an entity does in
CAD — never a card lift. Motion grammar: lines draw along their own length, arrowheads land
last, figures tick to value; nothing fades in from nowhere, and all of it respects
`prefers-reduced-motion`.

Raises carried from the declined hands, each a discipline and never clothes:
- from the suminagashi basin: one continuous sheet obeying one law from frame to title block;
  no card boxes anywhere on any route.
- from the night instrument six-pack: cross-check integrity — the spec table, the dimension
  line and the title block state the same figures and must agree.
- from the star atlas: hierarchy carried by one measured figure ramp, not display weight
  scattered across the page.
- from the sneaker-box wall: the index is the surface — revision rows open in place rather
  than navigating away.
- from the sleeping city fold: one ground throughout; regions differentiate by inverted diazo
  field and annotation hue, never by a new background.

**BUILD DEVIATIONS.** Four changes made during the build, against the composition above,
all recorded rather than quietly absorbed:
1. The ESPECIFICACIONES table moved from the right column to the left, directly under the
   callouts and above the dimension line. Measured at 1440x900 the contracted arrangement
   left the left column empty below zone B while pushing the primary action off the fold.
   Moving it balances both columns, keeps `LEER LA NOTA` in the first viewport, and sits
   truer to the idiom: dimensioned data belongs beside the drawn part.
2. The signature interaction no longer advances a REV counter as you scroll. A rail reading
   REV 05 while the cajetin reads REV 03 is the same sheet contradicting itself, which the
   cross-check raise forbids. The rail now names the zone being read and the revision stays
   the sheet's issued one. "Revised as you read" is carried by the plotter wipe that draws
   each zone in, which is built.
3. The primary action ships as a solid revision-red fill with white lettering rather than the
   contracted red outline. Red stays reserved — it appears only on this action, the revision
   marks, the stamp and the rev figures — and the fill is the stronger call on a Persuade
   surface. Contrast verified at 4.97:1 light; on the blueprint theme the lettering flips to
   the ground colour for 4.68:1, since white there would be 3.1:1.
4. The cajetin sits at the foot of each sheet rather than fixed to the bottom-right of the
   first viewport, with a persistent status rail carrying the same figures at the window edge.
   A fixed 700x120 block would have eaten a fifth of the first viewport on every route. Its
   SECTOR and EST cells gave way to REFERENCIAS, which carries the real links; the sector list
   lives in zone B where it has room to be read.
On mobile the hero order inverts: the lettering block leads and the drawn part follows, so
the first screen answers who this is before it shows a photograph.

**FORM.** Shop drawing with title block and revision table — candidate 1 of my ordered grounded
list, presented as IMPECCABLE'S PICK and chosen by the user over the roll's assignment
(candidate 4, the double-entry ledger). Build path: code-led, no comp owed. seed:c718b610ad0cb290

**FINISH.** unreviewed and undocumented is unfinished; this build ends with the finish review,
the verdict, DESIGN.md, and every shipping raster carrying its provenance
