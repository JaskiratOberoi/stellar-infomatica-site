---
name: Stellar Infomatica
description: A laboratory software suite shown as a desktop: a warm grey desk, white windows, app icons, a dock, and real product screens
colors:
  violet: "#8f6bff"
  violet-deep: "#5b3fd0"
  mist: "#f1edff"
  ink: "#0b0b0c"
  desk: "#ebe7ee"
  surface: "#f6f4f0"
  white: "#ffffff"
  dim: "#5d5b64"
  dim-on-ink: "#c6c4cf"
  line: "#e2dfd9"
  screen: "#0c0d10"
  screen-bar: "#15161a"
typography:
  display:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  subtitle:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  numeral:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.04em"
    fontFeature: "\"tnum\" 1"
  lead:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  body:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  small:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  chrome:
    fontFamily: "Geist, Inter, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "normal"
  label:
    fontFamily: "Geist Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.07em"
  wordmark:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.14em"
rounded:
  focus: "4px"
  chip: "0.375rem"
  button: "0.4375rem"
  tile-sm: "0.5rem"
  shot: "0.625rem"
  tile: "0.6875rem"
  panel: "0.75rem"
  window: "0.875rem"
  card: "1.125rem"
  full: "9999px"
spacing:
  gutter: "1rem"
  gutter-sm: "1.5rem"
  card-gap: "1rem"
  window-gap: "2rem"
  window-gap-md: "3rem"
  window-pad: "2.5rem 1.5rem"
  window-pad-sm: "3.5rem 3rem"
  title-bar: "2.5rem"
  menu-bar: "3rem"
  container: "76rem"
  desk: "96rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.small}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.white}"
  button-primary-sm:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.chrome}"
    rounded: "{rounded.button}"
    padding: "0.25rem 0.75rem"
    height: "2rem"
  button-secondary:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.5rem 1rem"
    height: "2.75rem"
  button-accent-lg:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.white}"
    typography: "{typography.body}"
    rounded: "{rounded.button}"
    padding: "0.75rem 1.25rem"
    height: "3rem"
  button-accent-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
  window:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.window}"
  window-title-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.chrome}"
    height: "2.5rem"
    padding: "0 0.875rem"
  window-status:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    padding: "0.625rem 1rem"
  window-dark:
    backgroundColor: "{colors.screen}"
    textColor: "{colors.white}"
    rounded: "{rounded.window}"
  window-dark-title-bar:
    backgroundColor: "{colors.screen-bar}"
    textColor: "{colors.white}"
    height: "2.5rem"
  app-tile:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.tile}"
    size: "2.75rem"
  app-tile-sm:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.tile-sm}"
    size: "2rem"
  app-tile-lg:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.window}"
    size: "3.5rem"
  app-tile-hover:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.white}"
  app-tile-violet:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.tile}"
    size: "2.75rem"
  app-tile-paper:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile}"
    size: "2.75rem"
  desk-file-name-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.chrome}"
    rounded: "0.3125rem"
    padding: "0.125rem 0.375rem"
  dock:
    backgroundColor: "rgba(255, 255, 255, 0.85)"
    rounded: "{rounded.card}"
    padding: "0.5rem 0.625rem"
  dock-tooltip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.chip}"
    padding: "0.25rem 0.5rem"
  menu-bar:
    backgroundColor: "rgba(236, 232, 226, 0.85)"
    textColor: "{colors.ink}"
    typography: "{typography.chrome}"
    height: "3rem"
  menu-link-hover:
    backgroundColor: "rgba(11, 11, 12, 0.07)"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0.375rem 0.625rem"
  status-available:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.violet-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.625rem"
  status-planned:
    backgroundColor: "transparent"
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0.25rem 0.625rem"
  marker-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.chip}"
    padding: "0.25rem 0.625rem"
  list-group-row:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0.625rem 1.5rem"
  list-row-hover:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tile-sm}"
    padding: "0.875rem 1.5rem"
  card:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
  card-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
  card-violet:
    backgroundColor: "{colors.violet-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.card}"
    padding: "1.75rem"
  spec-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.small}"
    rounded: "{rounded.panel}"
    padding: "1rem 1.25rem"
---

# Design System: Stellar Infomatica

## Overview

**Creative North Star: "The Desk"**

The site is drawn as a computer desktop. The page ground is a violet-tinted grey desk: a fixed layer with a violet glow from the lower right, a paler one from the upper left and a white pool in the middle. A thin menu bar sits across the top, a dock sits at the bottom centre, the twelve products are app icons, and every block of content is a window with a title bar. The product screens shown are masked captures of the running systems, placed inside dark windows.

The look is quiet and plain: white windows with a hairline border and one soft shadow, ink text, a single typeface (Geist) at regular weight for headings, and one accent (violet) used for links, checks, the "Available" state and one or two filled surfaces. Small mono capitals (Geist Mono) are used for the desktop's own lettering: window meta, status lines, column headers and field labels.

Motion is short. The first window on a page fades and rises in once (320ms). Hover lifts an app tile, zooms a screenshot slightly or nudges an arrow; buttons and tiles scale down on press. Under `prefers-reduced-motion` all animation and transitions are switched off. This design replaced the earlier "Plate Map" build (violet field, twelve wells); none of that vocabulary remains in the code.

**Key Characteristics:**
- One ground: the warm grey desk. Content sits in white windows on top of it; there are no full-bleed colour bands.
- One accent. Violet-deep carries text-size accents on light surfaces; the lighter violet is the star in the mark, text selection and the desk tint.
- Every content block is a window: three grey dots, a centred title, mono-caps meta, optional mono-caps status line.
- Products are app icons: an ink rounded tile with a single-stroke glyph, used on the desk, in lists and in the dock.
- Product screens are real captures registered in `lib/shots.ts`, shown inside dark windows or dark-backed thumbnails.
- Geist for everything, Geist Mono for caps labels, Barlow only in the wordmark.
- Headings are weight 400 with -0.04em tracking; emphasis comes from size, not weight.

## Colors

A warm-neutral palette with one violet accent: grey desk, off-white surfaces, near-black ink.

### Primary
- **Violet** (`{colors.violet}`): the star in the mark, text selection, the start of the one violet gradient card, the two radial tints on the desk (20% and 8% alpha), and the median line and patient dot inside the MoM chart. It is not used for text on light surfaces.
- **Violet Deep** (`{colors.violet-deep}`): the accent at text size on white and surface: arrow links, feature check marks, the "Available" badge text and dot, the menu bar status dot, the caret, the focus outline, the range slider. It is the hover fill of the primary button and of a desk file's tile, the fill of the accent button and of the dock's mail tile, and the end of the violet gradient card.
- **Mist** (`{colors.mist}`): the pale violet behind the "Available" badge and the hover fill of a row in the systems list.

### Neutral
- **Ink** (`{colors.ink}`): all primary text, the primary button, app tiles, dock tooltips, the one ink card, and (at 10 to 15% alpha) window, card and footer borders.
- **Desk** (`{colors.desk}`): the page ground. The menu bar is the same colour at 85% with a backdrop blur.
- **Surface** (`{colors.surface}`): window title bars and status lines, group header rows in lists, the product spec panel, marker chips, the MoM explainer panel.
- **White** (`{colors.white}`): window bodies, cards, the secondary button, the dock (85% with backdrop blur), text on ink and violet.
- **Dim** (`{colors.dim}`): secondary text: leads, descriptions, mono-caps labels, the clock date, the "Planned" badge.
- **Dim on Ink** (`{colors.dim-on-ink}`): secondary text on the ink card.
- **Line** (`{colors.line}`): 1px rules inside windows: title bar and status line borders, list row dividers, panel and chip borders.
- **Screen** (`{colors.screen}`) and **Screen Bar** (`{colors.screen-bar}`): the body and title bar of a dark window, and the backing of a screenshot thumbnail. Text and dots on them are white at 20 to 80% alpha.

The MoM chart uses its own dark ground (`#0f1115`, text `#e8e8e8`); the scrollbar thumb is `#b9b5ad`. Both are one-off values, not tokens. `globals.css` also declares `accent`, an alias of violet that no component uses.

### Named Rules
**The One Accent Rule.** Violet is the only hue on the site. There is no green, amber or red for state; "Available" is violet-deep on mist and "Planned" is dim text in a line-coloured outline. Other colours appear only inside product screenshots, which are the products' own interfaces. One exception: the dock. Its tiles are filled, coloured gradients (violet, ink, green, blue, yellow notes, a calendar with today's date) in the manner of a desktop dock; that colour stays in the dock.

**The Two Violets Rule.** Violet-deep is for anything read at text size on a light surface (links, checks, badges, focus). The lighter violet is for the mark, selection and tints. The lighter violet is not used as a text colour on white or surface.

## Typography

**Display Font:** Geist (with Inter, system-ui, sans-serif), via `next/font/google`
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (with ui-monospace, SF Mono, Menlo, monospace)
**Brand Font:** Barlow 500 / 600, wordmark only

**Character:** One sans at one width for everything, with headings kept at regular weight and tight tracking so they read as calm rather than loud. Mono capitals at 11px do the labelling. Tabular figures are on for the whole body (`"tnum" 1`) and headings balance (`text-wrap: balance`).

### Hierarchy
- **Display** (400, `clamp(2.25rem, 5vw, 3.5rem)`, 1.04, -0.04em): the h1 on product and clinical pages. The home h1 runs `clamp(2.125rem, 4.6vw, 3.25rem)` at 19ch; the contact heading `clamp(2rem, 4.4vw, 3.25rem)`; legal titles `clamp(2rem, 4.4vw, 3rem)`.
- **Headline** (400, `clamp(1.75rem, 3.2vw, 2.5rem)`, 1.04, -0.04em): the h2 that opens a window or section, capped at 20 to 24ch.
- **Title** (500, 1.5rem, 1.2, -0.02em): h3 in the principles cards.
- **Subtitle** (500, 1.375rem, -0.02em): product names under a screenshot, pathology names, legal h2. Definition terms on the clinical page sit at 1.125rem medium.
- **Numeral** (400, 2rem, 1, -0.04em, tabular): the four figures in the home window. The live MoM value is 3rem at weight 600 and -0.03em.
- **Lead** (400, 1.0625rem, 1.55): the paragraph under a heading, in dim, capped at 56 to 62ch.
- **Body** (400, 1rem, 1.55): running copy and list rows. Weight 500 marks names and links inside rows.
- **Small** (0.9375rem; 0.875rem for the lowest tier): list secondary columns, the spec panel, the mail header fields, footer links and the footer note.
- **Chrome** (500, 0.8125rem): window titles, menu bar links, desk file names, the small button, the clock and menu bar status text (those two at weight 400). Dock tooltips are 0.75rem.
- **Label** (Geist Mono 500, 0.6875rem, 1.3, 0.07em, caps; the `label-caps` utility): window meta, window status lines, list column headers, list group rows, field labels (`dt`), the Available / Planned badge, the back link, footer column headings, Previous / Next.
- **Wordmark** (Barlow 600 caps, 0.14em, line-height 1): "STELLAR" in ink and "INFOMATICA" at weight 500 in dim, on one line. 1rem in the footer, 0.8125rem in the menu bar.

The build also sets a violet-deep `label-caps` line above several headings (the home and clinical h1, `SectionHead`'s `eyebrow` prop, "Principles", the principles cards). That usage is present in the code but is not a rule of this system.

### Named Rules
**The Regular Weight Rule.** h1 and h2 are weight 400 with -0.04em tracking and 1.04 line-height. h3 and h4 are weight 500 with -0.02em. No heading is bold.

**The Barlow Rule.** Barlow is the logo's typeface and appears only in the wordmark. Nothing else on the site is set in it.

## Layout

The container is 76rem wide with a 1rem gutter, 1.5rem from `sm`. The home desk section is wider, 96rem. Breakpoints are Tailwind v4 defaults: `sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 80rem. The menu bar is sticky and 3rem tall; `scroll-padding-top` is 4.5rem so anchored windows clear it.

A page is a vertical stack of windows on the desk, 2rem apart (2.5 to 3rem from `md`). Inner pages start with a mono-caps back link, then a first window that animates in. Document-like windows (home README, product header, clinical intro, legal) pad 2.5rem by 1.5rem, 3.5rem by 3rem from `sm`. Section windows pad 2rem by 1.25rem, 3rem by 2.5rem from `sm`. List windows pad 0.5rem at the sides so rows run nearly edge to edge. Some windows are capped: 52rem for the home README, 56rem for the contact and legal windows.

The home desk is a three-column grid from `xl`: 13rem of desk files (two columns of three), the README window, 13rem of desk files. Below `xl` all twelve files sit under the window in a grid of 3, 4 (`sm`) or 6 (`md`) columns. Screenshots in "Selected systems" are a two-column grid from `md` with 2rem by 3rem gaps. The principles board is a six-column grid from `md` with 1rem gaps: one card spans four columns, the rest span two. The product header window splits 1.5fr / 1fr at `lg` into copy and a spec panel.

The footer sits on the desk (no window) inside the container under an ink 15% rule: a 1.3fr column and four group columns from `md`. From `md` it has 7rem of bottom padding so the fixed dock does not cover it. The dock is hidden below `md`; below `lg` the menu links collapse into a sheet.

## Elevation & Depth

Depth is one step: windows sit slightly above the desk. Inside a window everything is flat and separated by 1px line rules or a surface tint. Cards outside windows (the principles board, previous / next links) are flat with a border.

### Shadow Vocabulary
- **Window** (`box-shadow: 0 1px 0 rgba(255,255,255,0.7) inset, 0 28px 60px -32px rgba(40,30,80,0.28), 0 6px 18px -10px rgba(40,30,80,0.14)`): every window, light or dark. A top inner highlight and two soft violet-grey drops. Declared as `--shadow-window`.
- **App tile** (`box-shadow: 0 6px 14px -8px rgba(11,11,12,0.6)`): under every app tile, removed when a tile is shrunk into a pill chip.
- **Dock** (`box-shadow: 0 18px 40px -18px rgba(40,30,80,0.45)`): under the dock, with a `backdrop-filter: blur` on its 85% white ground. The menu bar has the same blur and no shadow.
- **Chart point** (`box-shadow: 0 2px 6px rgba(0,0,0,0.5)`): the patient dot inside the MoM chart.
- **Focus** (`outline: 2px solid` violet-deep, `outline-offset: 3px`, 4px radius): global `:focus-visible`.

### Named Rules
**The Windows Float Rule.** Shadows belong to things that sit on the desk: windows, app tiles and the dock. Content inside a window gets a rule or a tint, not a shadow.

## Shapes

Corners are soft and step up with the size of the object: 0.375rem for chips, tooltips and menu links; 0.4375rem for buttons; 0.5rem, 0.6875rem and 0.875rem for the three app tile sizes; 0.625rem for screenshot thumbnails; 0.75rem for panels inside windows and previous / next links; 0.875rem for windows; 1.125rem for the principles cards and the dock. Fully round is kept for the title bar dots, status badges and their dots, and the pill chips in the principles flow.

Borders are 1px: ink at 10% around light windows, cards and the dock; ink at 15% around thumbnails, the secondary button and above the footer; ink at 80% around dark windows; line inside windows. Windows clip their content (`overflow: hidden`), so a screenshot fills a dark window edge to edge under the title bar.

Icons are drawn inline with one stroke weight, round caps and joins, no fill. Interface arrows and the check are on a 16 grid at a 1.6 stroke and sized 1em. Product glyphs are on a 24 grid at a 1.7 stroke, one per product plus mail, home and list. BioSentry is the exception: it has a logo of its own, a filled shield with three waves, and shows that at 1.3em. The mark is four ink discs with a violet four-point star in the space between them, matching `public/brand/`.

## Components

### Buttons
Small rectangular buttons with a soft corner, medium weight text and an optional trailing arrow.
- **Shape:** 0.4375rem radius. `sm` is at least 2rem tall (0.25rem by 0.75rem, 0.8125rem text); `md` at least 2.75rem (0.5rem by 1rem, 0.9375rem); `lg` at least 3rem (0.75rem by 1.25rem, 1rem). Weight 500, 0.375rem gap to the icon.
- **Primary:** ink fill, white text; hover turns violet-deep. "Request a demo" in the menu bar (`sm`), the home window and product headers (`md`).
- **Secondary:** white fill, ink text, ink 15% border; hover darkens the border to ink 60%. Sits beside a primary or accent button.
- **Accent:** violet-deep fill, white text; hover turns ink. Used once, for "Write to us" in the contact window (`lg`).
- **States:** background, border and text colour change over 150ms ease-out; press scales to 0.97.
- **Arrow link:** violet-deep medium text with a trailing right arrow, underlined on hover.
- **Back link:** mono-caps in dim with a left arrow, at least 2.75rem tall; hover turns ink.
- The primitives also define an `onDark` tone (white fill, violet hover); no shipped surface mounts it.

### Window
The signature container. A rounded (0.875rem) white box with an ink 10% border and the window shadow.
- **Title bar:** 2.5rem tall on surface with a line rule below. Three 0.625rem dots in ink 15% at the left (decorative, not controls), the title centred at 0.8125rem medium in ink 80% and truncated, and mono-caps meta in dim at the right (hidden below `sm`).
- **Titles** read like file or window names: `README.txt`, `Infinity.app`, `Clinical-logic.txt`, "Systems", "Roadmap", "New Message". Meta is a count or a group ("12 items", "6 of 12", "4 planned", the product group).
- **Status line:** optional; mono-caps in dim on surface with a line rule above, 0.625rem by 1rem padding. One plain sentence about the window's contents.
- **Dark variant:** screen ground, screen-bar title bar, white 10% rules, dots in white 20%, title in white 80%, meta in white 50%. It holds one screenshot at full width, titled "{Product} · {Screen}" with the meta "Live screen, details blurred".
- **Entrance:** the first window on a page uses `window-in` (opacity 0 to 1, 10px rise, scale 0.985 to 1, 320ms, `cubic-bezier(0.165, 0.84, 0.44, 1)`). Other windows do not animate.

### App Tile and Desk File
- **App tile:** a square with a white single-stroke glyph on ink and the tile shadow. Sizes: 2rem (lists), 2.75rem (dock), 3.5rem (desk and product header). Two other tones exist for non-product tiles: violet-deep (mail) and white with an ink 10% border (all systems, home).
- **Desk file:** a 6rem-wide link. A system with a captured screen shows that screen as a small file preview with a folded corner, named `Name.app`; a system without one is a white text-file icon with a TXT tag, named `Name.txt`. On hover the file rises, tilts 2 degrees and scales to 1.06 (200ms), and the name gets a violet-deep label.

### Dock
A fixed bar at the bottom centre (1rem from the edge), shown from `md`: 55% white with a strong backdrop blur, a white 60% border, 1.25rem corners and the dock shadow. It holds a home tile with the mark, five coloured section tiles (Systems, Index, Principles, Roadmap, Clinical logic), a divider, a calendar tile showing today's weekday and date, and a mail tile. On hover a tile scales to 1.28 from its bottom edge and rises 0.25rem (200ms ease-out), with a small white tooltip above it.

### Screenshots
Captures live in `public/shots` and are registered in `lib/shots.ts` with source, pixel size, window title and alt text; names, sample IDs, client codes and money figures are blurred before a file is added. On the home page a capture is a 16:9 thumbnail cropped from the top left, on a screen-colour backing with 0.625rem corners and an ink 15% border, zooming to 1.02 on hover (300ms). On a product page each capture fills a dark window at its natural ratio.

### Lists
Finder-style tables inside a window.
- **Column header:** mono-caps in dim with a line rule below; hidden on small screens, where a row stacks.
- **Group row:** mono-caps in ink on a surface band (systems list only).
- **Row:** 0.875rem vertical padding and a line rule below (none on the last). A small app tile and medium-weight name lead; secondary columns are dim at 0.9375 and 0.875rem. In the systems list the whole row is a link: hover fills mist with 0.5rem corners and nudges the trailing arrow up and right by 0.125rem. In the roadmap list only the name is a link and the last column is a status badge.
- **Feature list:** a two-column list from `md`; each row is a violet-deep check and one line.
- **Definition grid:** two or three columns; each item has a line rule above, a medium term and a dim description.

### Status Badge and Chips
- **Available:** mono-caps violet-deep on mist, fully round, with a 0.375rem violet-deep dot.
- **Planned:** mono-caps dim in a line-coloured outline, with a dim 50% dot. The state is always written as a word, never shown by colour alone.
- **Marker chip:** surface fill, line border, 0.375rem corners, 0.9rem medium text.
- **Flow chip:** a fully round outlined pill holding a round small tile and a mono-caps product name; the border darkens on hover.

### Cards and Panels
- **Principles cards:** 1.125rem corners, 1.75rem padding, no shadow. White with an ink 10% border by default; one card is a violet gradient (`linear-gradient(150deg, #8f6bff 0%, #5b3fd0 70%)`) and one is ink, both with white text. Each has a 1.5rem medium heading and a short paragraph.
- **Spec panel:** surface fill, line border, 0.75rem corners; rows of mono-caps label over value, separated by line rules. On product pages it lists "Runs on" and each capability with its status badge.
- **Previous / next:** two white outlined links (0.75rem corners, at least 4rem tall) with a mono-caps direction over the product name and an arrow; the border darkens on hover.

### Mail Compose
The contact block is a window titled "New Message". Two header rows ("To:" and "Subject:", dim labels 4rem wide, line rules below) sit above a body holding a display-size heading, a lead and two large buttons (accent and secondary). The action is a `mailto:` link; there is no form.

### Inputs
One input exists, the MoM range slider: a native range control tinted with `accent-color` violet-deep, with a semibold label above and the numeral readout below.

### Navigation
A sticky menu bar 3rem tall on the desk colour at 85% with a backdrop blur and an ink 10% rule below. Left: the compact wordmark. From `lg`: links at 0.8125rem medium in ink 75%, each with a 0.375rem-cornered ink 7% hover fill. Right: a status sentence with a violet-deep dot (from `xl`), the clock (from `md`; date in dim, 24-hour time in ink, rendered after mount), and the small primary button (from `sm`). Below `lg` a 2.75rem icon button opens a sheet on the desk colour: links at 1.0625rem medium in rows at least 3rem tall with ink 10% rules and a trailing arrow, then a full-width primary button.

### Footer
On the desk, not in a window. The wordmark, a 30ch line in dim and the support address; four product-group columns with a mono-caps heading in dim and links in ink 80% that turn ink and underline on hover; then an ink 10% rule, a dim note at 0.875rem and the legal links.

## Do's and Don'ts

### Do:
- **Do** put each block of content in a window with a title bar: three grey dots, a centred title that reads like a file or window name, and mono-caps meta where there is a count or category.
- **Do** keep the desk as the only page ground and let windows, the footer and the dock sit on it.
- **Do** show a product by its app tile (ink square, single-stroke white glyph) wherever it is named in a list or chip.
- **Do** show product screens as masked captures registered in `lib/shots.ts`, in a dark window or a dark-backed thumbnail, with alt text that says what the screen shows.
- **Do** set h1 and h2 at weight 400 with -0.04em tracking, and use Geist Mono caps (0.6875rem, 0.07em) for window meta, status lines, column headers and field labels.
- **Do** use violet-deep for accents at text size and write state as a word ("Available", "Planned") inside its badge.
- **Do** keep motion to 150 to 320ms ease-out on transform, opacity and colour, with a scale-down on press (0.95 to 0.97).
- **Do** leave 7rem of bottom space from `md` on any page so the dock does not cover the last content.
- **Do** keep targets at least 2.75rem tall on touch layouts (menu button, sheet rows, back link, `md` buttons).

### Don't:
- **Don't** add a second accent or a status hue; state is violet-deep on mist or dim in an outline.
- **Don't** set anything but the wordmark in Barlow, and don't add another typeface.
- **Don't** use bold headings; h1 and h2 stay at 400, h3 and h4 at 500.
- **Don't** use the lighter violet for text on white or surface.
- **Don't** put shadows on content inside a window; shadows are for windows, app tiles and the dock.
- **Don't** make the title bar dots look like working controls (no red, yellow, green); they are three grey dots.
- **Don't** draw mock-up screens or use unblurred captures; a screen on the site is a real capture with names, IDs and figures blurred.
- **Don't** publish customer logos, testimonials, certifications or pricing; none exist for public use.
