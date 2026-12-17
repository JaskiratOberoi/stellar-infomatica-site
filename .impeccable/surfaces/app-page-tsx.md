---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx","app/products/[slug]/page.tsx"]
---

# Home (/) surface brief

Scope: the home page of stellarinfomatica.com and the shared shell (menu bar, dock, footer) it establishes; product, clinical and legal pages inherit it. Mode: Persuade.

Audience and job: Indian diagnostic lab owners deciding in seconds whether Stellar is a serious suite and who to contact. The site should read as a clean, professional enterprise product. The earlier Plate Map build (violet field, twelve wells) was rejected as unprofessional and has been removed from the code.

Action: request a demo by email (mailto:support@stellarinfomatica.com, subject "Demonstration request"). No forms post anywhere; the site is a static export.

Proof and content: twelve products from lib/products.ts. Six of them (Synapse, Infinity, Polaris, BioSentry, Sense, Matter) have real screen captures in public/shots, registered in lib/shots.ts, with names, sample IDs, client codes and money figures blurred. The other six are shown by app icon, a short line, platform, features and status only. Each capability is marked Available or Planned, and the planned ones are listed together in the Roadmap window. The credibility claim is factual: built inside a working laboratory network in India. No testimonials, logos, certifications or pricing.

Page order as built: the desk (README window with the headline, two buttons and four figures, with the twelve desk files around or under it); "Selected systems" (seven screenshots); "Systems" (the full list in four groups); principles board (five cards); "Roadmap" (planned capabilities); "New Message" (contact). The footer follows on the desk.

Unresolved: pricing and licensing, a public demo URL, screen captures for the six products that have none.

## Direction contract

THESIS: The suite is a set of applications on one desk. Each product is an app icon, each block of content is a window, and the product screens are real captures of the running systems rather than drawn illustrations.

OWN-WORLD: A violet-tinted grey desk (#ebe7ee) with a fixed violet glow from the lower right and upper left. White windows with a 2.5rem title bar (three grey dots, centred title, mono-caps meta) and an optional mono-caps status line. Ink (#0b0b0c) rounded app tiles with a single-stroke white glyph. A thin sticky menu bar and, from md, a fixed dock at the bottom centre. Dark windows (#0c0d10) for screenshots. Geist for all text at weight 400 for h1 and h2 with -0.04em tracking, Geist Mono caps for labels, Barlow only in the wordmark. Violet (#8f6bff, deep #5b3fd0) is the single accent.

STORY: A lab owner lands on a desk with twelve systems on it, reads one window that says what the suite is, sees six real screens, scans the full list of twelve by group, reads how the suite is built and what is not built yet, and writes for a demo.

FIRST VIEWPORT: The desk with its violet tint. A 3rem menu bar: compact wordmark, six links (Systems, Index, Principles, Roadmap, Clinical, Contact), a status sentence, the clock and a small ink "Request a demo" button. Centred below, a window titled README.txt (max 52rem) holding the h1 "Twelve systems that run a diagnostic laboratory, from the analyzer to the signed report." at up to 3.25rem, one paragraph, the "Request a demo" and "Browse the systems" buttons, and four figures (12, 4, ~90, 10). From xl, six desk files sit in two columns on each side of the window; below xl all twelve sit under it. From md the dock is fixed at the bottom centre.

FORM: The desk, a desktop-OS metaphor. Interaction is navigation only: desk files, list rows, screenshots and dock items all link to a product page. Motion grammar: the first window fades and rises in once (320ms, ease-out-quart); hover lifts an app tile or dock item, zooms a screenshot to 1.02 or nudges an arrow; press scales down to 0.95 to 0.97; colour changes take 150ms; all of it is switched off under prefers-reduced-motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
