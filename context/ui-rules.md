# UI Rules

Rules for building the page. `design.md` is the visual reference and explains the intent. `ui-tokens.md` gives the exact values and class recipes. This file says how to put them together, so the desktop layout, the mobile layout and both themes feel like one design. Check `ui-registry.md` before building any component.

If references conflict, the owner's explicit requirements win, then `design.md`, then this file.

---

## Fonts

| Family | Weights | Class | Use |
|---|---|---|---|
| Inter, variable | 400 to 730 | `font-sans` (default) | Everything |

- Inter is self-hosted through `next/font`. Never load a font from a CDN or in a component.
- Each text style has one weight, set by its token. To emphasize a phrase in About, use `<strong>` in the title color at the same weight. A few phrases are enough.
- Fallbacks are `system-ui, sans-serif`. The page must stay readable before Inter arrives.

---

## Shells and Layout

The page has one shell. Never build page structure inside a section or an entry.

### PortfolioShell (all of P-01)

- One continuous background, painted once on `<html>`.
- Content is centered, with a maximum width of 1200px.
- Separate content with alignment, space and type. No boxes, no column divider, no panel backgrounds.
- The DOM order is fixed: skip link, spotlight, profile introduction, navigation, contact links, landscape, reading column.

### Stacked layout

Applies below a container width of 700px, or when the window is shorter than 640px. With a larger browser text size, the height threshold grows in proportion.

- The page is the only scroll surface. No element has its own vertical scrollbar.
- Visual order: landscape band, name, title, introduction, buttons, navigation, contact links, About, Experience, Projects.
- The landscape is a 115px band, 8px below the top edge, so the sun's focus ring is not cut off.
- From 536 to 699px, the band sits at the upper right and the name wraps beside it. Up to 535px, the band has its own row above the name. The sun can therefore never overlap the name, however long it is.
- The navigation row is sticky at the top, with a solid background.
- Up to 535px, dates sit above role titles. Project thumbnails keep their 24% column.

### Split layout

Applies from a container width of 700px in a window at least 640px tall.

- One scroll area fills the whole window. The profile column is pinned inside it, so only the reading column appears to move.
- Scrolling works wherever the pointer is: over the name, the navigation, the landscape, the empty margins or the reading column. It feels the same everywhere, because it is native scrolling.
- There is one scrollbar, at the right edge of the window. The document itself never scrolls.
- The name and the About heading start at the same height.
- On a typical desktop, About and the start of Experience are visible together before any scrolling.
- That scrollbar is thin, with a transparent track and a rounded `thumb` color.

### ProfilePanel

- Order: name, title, introduction, buttons, navigation, contact links, landscape.
- Start directly with the name. No location, clock, greeting or label above it, and no decorative period after it.
- The landscape takes only the space left under the contact links, with at least 16px between them. It shrinks before anything else does.

### ReadingColumn

- Contains About, Experience and Projects, always mounted and always in this order.
- It is the `<main>` element. The skip link moves focus to it. After any click or Tab on the page, arrow keys and Page Down scroll it.
- It ends with Back to top.

### Not found page (P-02)

- The same background and font, one heading, one sentence and one link back to the portfolio. No landscape and no theme control. The saved theme still applies.

### Admin console

Not applicable: there is no private interface.

---

## Navigation

### Section navigation

| Item | Anchor | Order |
|---|---|---|
| About | `#about` | 1 |
| Experience | `#experience` | 2 |
| Projects | `#projects` | 3 |

- Links are ordinary anchors inside `<nav aria-label="Sections">`.
- Exactly one link has `aria-current="location"`.
- **Split layout:** 39px rows. The idle line is 29px long and 1px thick. The active line is 58px long and teal, and its label uses the title color.
- **Stacked layout:** one row with targets at least 44px tall and a 2px teal underline under the current item. The row may wrap on very narrow screens.
- Hover and focus brighten the label. They never move the active marker.
- A click scrolls the section into view. It never filters, reorders or hides anything.
- Section headings have a scroll margin, so they stop below the sticky row.

### Floating controls

None. The page has no floating button, chat bubble or sticky call to action.

### Back to top

- A quiet text link with an upward arrow at the end of Projects.
- It returns the active scroll surface to its beginning, immediately when reduced motion is on.
- No other control closes or dismisses anything.

---

## Entries

Experience and project entries are flat rows, not cards.

```
background:  none at rest; row color on hover, keyboard focus inside, or while its dialog is open
radius:      rounded-row (8px)
highlight:   extends 10px vertically and 12px horizontally without moving the content
border:      none
shadow:      none
```

- The first column takes 24% of the row: dates for Experience, a thumbnail for Projects. The gap is 4.3%.
- Highlighting turns the entry title teal.
- Only entries with something to activate are highlighted. An Experience entry without a link stays plain, so it does not look clickable.
- Leave 32px between entries. Do not draw dividers between them.

---

## Typography Hierarchy

| Level | Classes | Example |
|---|---|---|
| Name, the only `h1` | `text-name text-title` | `[PLACEHOLDER: full name]` |
| Professional title | `text-role text-title` | `[PLACEHOLDER: professional title]` |
| Section heading, `h2` | `text-section uppercase text-title` | "Experience", followed by a thin rule |
| Entry title, `h3` | `text-entry text-title` | Role and organization, or project title |
| Body | `text-about text-copy` or `text-body text-copy` | Paragraphs and descriptions |
| Small | `text-date text-quiet`, `text-tag text-teal` | Dates, technology tags |

- Write headings in sentence case in the source. CSS makes section headings and navigation uppercase, so screen readers do not spell them out.
- Never skip a heading level.
- Do not add sizes between these levels.

---

## Buttons

| Button | Icon | Action |
|---|---|---|
| **View my work** (primary) | Lucide `ArrowDown` | Scrolls to `#projects` |
| **Resume** (secondary) | Lucide `Download` | Downloads `/resume.pdf` |

- Exactly these two, in this order, directly below the introduction.
- Both labels stay visible at every width. If a label would be cut off, the pair wraps onto two lines.
- At least 44px tall, with a 50px radius and a 16px trailing icon.
- Both are links, because one goes to a place and the other fetches a file. Native `<button>` elements are used only for the sun, opening and closing projects, and Back to top.
- Never add a loading, success or disabled state.

---

## Forms and Inputs

Not applicable: there is no form. Contact happens through email, GitHub and LinkedIn.

---

## Lists

- Experience, Projects and technology tags are real lists.
- Experience uses `<ol>`, because its order carries meaning.
- List markers are hidden with CSS.
- Never show a "Show more" control, pagination or filters. The content is already a selection.

---

## Claims and Results

- Say what the owner personally did, with a clear verb: designed, built, tested, led, maintained.
- For team work, name the owner's part. Do not describe the whole team's result as one person's work.
- Publish a number only if the owner supplied it and can explain it.
- If there is no result to report, leave the outcome out. Do not fill the space with general praise.
- Describe ongoing work as ongoing.
- Do not rate skills with bars, stars or percentages.

---

## Visitor-Facing Rules

- The first screen answers who, what and where next, without scrolling or waiting.
- Nothing appears on top of the page by itself: no welcome screen, banner or cookie notice. A project dialog opens only when the visitor asks for it.
- On load, the text starts at 30% opacity and brightens as it rises into place, once, within about 2.5 seconds. The ridges climb and the sun rises from behind them within about 3 seconds. It is never fully hidden, because hidden text breaks the Largest Contentful Paint budget. It needs no JavaScript and never blocks input. Nothing fades in on scroll.
- The visitor stays in control of scrolling, zoom, text size, text selection and the cursor.
- The page is complete without discovering the sun. The switch is a pleasant extra and never carries information.

---

## Project Dialog Rules

- In the list, a project shows its thumbnail, title, short problem statement, tags and links.
- Activating it opens a native `<dialog>` in the center of the window. It repeats that summary with a larger image and adds two labeled parts: **My contribution** and **Result**.
- The control is a `<button>` with `aria-haspopup="dialog"`, named after the project. Its hit area covers the whole row. Links in the row sit above it.
- One dialog is open at a time. Close, Escape and a click outside the panel close it. Focus returns to the project, and the page keeps its place.
- The page behind does not scroll. Details taller than the window scroll inside the dialog, and Close stays in reach.
- A private project shows no image in its dialog.
- With a mouse or trackpad, pointing at one project softens the others to 40% opacity with a 1.5px blur. Touch and keyboard focus never do this.

---

## Landscape and Sun Rules

- Five layered ridges, fine contour lines and three small birds. The ridges rise once on load and then never move. They stay opaque, so the sun appears from behind them.
- The artwork is original and made for this project. It does not copy a mountain, city or scene from a reference site.
- The sun is the only theme control. There is no second toggle or menu.
- In dark mode, the disc sits partly behind the farthest ridge, with enough showing to be recognized and selected.
- Hover and focus add a warm halo, lift the disc 4px and scale it to 1.06. The target itself does not move, and the theme does not change.
- Activating it moves the sun to its daylight position and changes the whole interface, not only the scene.
- Activating it again reverses everything, also in the middle of the movement.
- The label is the next action: "Switch to light mode" or "Switch to dark mode".
- The focus ring belongs to a transparent button above the ridges, so a mountain never covers it.
- Nothing else that can be focused sits on top of the artwork.
- On windows wider than 1200px, the left edge of the artwork must not end in a hard vertical line. Extend the ridges or fade that edge.

---

## Scroll Tracking Rules

- Track the element that scrolls: the window-wide scroll area in the split layout, the page in the stacked layout.
- The reading line sits 29% down the visible reading area. The last heading above it wins.
- At the top, About is current. Within 2px of the end, Projects is current.
- If nothing can scroll, About stays current.
- Measure again after a resize, after a project opens or closes, and after images or fonts change the layout.
- Never attach scroll handlers to individual entries.
- If real content is so short that the Experience heading cannot reach the reading line on a tall screen, add space at the end of the reading column. Do not add special cases to the tracking rules.

---

## Spotlight Rules

- One soft, borderless glow behind both columns: blue in dark mode, warm in light mode.
- It is subtle. If it is the first thing someone notices, it is too strong.
- It follows a mouse or trackpad pointer only, at most once per animation frame.
- It never receives events, so links, text selection and scrolling work as if it were not there.
- Before the pointer moves, on touch devices and with reduced motion, it rests at 18% from the left and 16% from the top.
- The system cursor always stays visible and unchanged.

---

## Technology Tags

- Tags are labels, not links or filters. They have no hover state and no pointer cursor.
- Teal text on a light tint, with a 24px radius. They wrap naturally.
- Use each technology's official spelling: "TypeScript", "Next.js".
- Show the few most relevant tools for an entry, not every library used.

---

## Empty, Loading and Error States

- **Empty:** an entry field without approved content is left out in production. In development, its `[PLACEHOLDER: ...]` text is visible.
- **Loading:** not applicable. All content is in the first HTML response. Images reserve their space.
- **Error:** the only error screen is P-02. If a thumbnail fails to load, its alt text appears in the reserved space.
- **Permission denied:** not applicable. The page asks for no permission.

---

## Copy and Language

- English, first person in About, clear and specific.
- Sentence case for buttons, headings and labels. Natural capitalization for names and products.
- Write "Resume" without accents in visible text. The owner chose this on 2026-12-25.
- Use “Mar 2024 to Present” when months are supplied. For year-only dates, show “YYYY – Present” for a current role and a single year for a role that began and ended in the same year.
- Links say where they go: "GitHub profile", "Live demo of Project name". Never "click here".
- No jokes about loading, no invented quotes, no "passionate" or "ninja" language.

---

## Illustrations and Imagery

- The landscape is inline SVG, drawn from tokens so it follows the theme.
- A project that may not be shown is marked `private` and gets a neutral block with a lock icon.
- Thumbnails show the actual project. Use a neutral block until a real image exists. Never use a stock photo or an unrelated screenshot.
- Remove private data, customer names and access details from screenshots before adding them.
- The GitHub and LinkedIn marks are the official files, white in dark mode and black in light mode. Both companies ask that their marks are not recolored.
- No profile photo is planned.

---

## Motion

- Motion has three jobs: show where the visitor is, show what can be activated, and make the theme change feel like a sunrise.
- Durations and easing come from `ui-tokens.md`. Do not tune them inside components.
- The theme never animates on page load, not even for a saved light theme. The sun rises to the position of the saved theme, but the colors do not change.
- Movement stops by itself. Nothing loops.
- With reduced motion, the end state appears immediately and all states stay visible.
- Haptics are not used.

---

## Charts

Not applicable: the page shows no data visualizations. If a project needs a chart, it belongs in that project's thumbnail.

---

## Accessibility

- Use landmarks: `<header>` for the introduction, `<nav>` for sections, a second labeled `<nav>` for contact links, and `<main>` for the reading column. All content sits inside a landmark.
- The first focusable element is a skip link to the reading column.
- Focus order follows the DOM order in both layouts. The sticky row and the window edges never hide a focused control.
- The focus ring is 2px with a 3px offset, in the title color. Never remove it without an equal replacement.
- Color is never the only signal. The current section also has a longer line or an underline.
- Text contrast is at least 4.5:1 everywhere, including under the spotlight. Measured values are in `ui-tokens.md`.
- Touch targets are at least 44px. The sun's is at least 48px.
- The page works at 200% zoom and at a width of 320px. Zooming in may switch to the stacked layout, and that is intended.
- Decorative artwork is hidden from assistive technology. Thumbnails have meaningful alt text.
- Links that open a new tab say so in their accessible name.

---

## Screen Specifications

Top-to-bottom composition of each region. Component names come from `ui-registry.md`.

### R-01 Skip link (P-01)

1. `SkipLink`: "Skip to content". Hidden until focused, then visible at the top left.
2. Moves focus to the reading column, past the navigation and contact links.

### R-02 Profile introduction (P-01)

1. Name, the only `h1`. Wraps naturally and never shrinks to fit one line.
2. Professional title.
3. Introduction: what the owner builds and who benefits. Two or three lines within 31ch.

### R-03 Actions (P-01)

1. "View my work", primary.
2. "Download résumé", secondary.

### R-04 Section navigation (P-01)

1. About, Experience, Projects.
2. Vertical with lines in the split layout. Horizontal and sticky in the stacked layout.

### R-05 Contact links (P-01)

1. GitHub, LinkedIn, email, in this order. Verified destinations only.
2. Icon links with accessible names, 44px targets and no visible text.

### R-06 Landscape and sun (P-01)

1. Sun disc, ridges and birds as decoration.
2. `SunToggle` above them.
3. Bottom left in the split layout. A band at the top in the stacked layout.

### R-07 About (P-01)

1. Section heading with rule.
2. Two or three short paragraphs: current work, problems the owner enjoys solving, one personal detail.

### R-08 Experience (P-01)

1. Section heading with rule.
2. Entries, newest first. Each has dates, role, organization, contribution, outcome when known, and tags.

### R-09 Projects (P-01)

1. Section heading with rule.
2. Entries in the owner's order. Each has a thumbnail, title, problem, tags, a button that opens its dialog, and any links.
3. Dialog: image, title, problem, tags, My contribution, Result, then the links.

### R-10 Back to top (P-01)

1. `BackToTop` with an upward arrow, at the end of the reading column.

### Not found (P-02)

1. Heading: "Page not found".
2. One sentence and a link: "Go to the portfolio".

---

## Tailwind v4 Note

This project uses Tailwind CSS v4 with tokens in `src/styles/tokens.css`. There is no `tailwind.config.ts`. The default palette, type scale and breakpoints are removed. Layout variants are `medium`, `split` and `wide`, and they respond to the portfolio container, not to the window alone. Never define tokens anywhere else.

---

## Voice and Wording

Personal text should sound like the owner, not like a template.

- Start from the résumé and the owner's own notes. Keep their facts, and simplify the wording.
- Prefer a specific sentence about one piece of work to a general sentence about skills.
- Read About aloud. Remove anything the owner would not say in an interview.
- The owner approves every sentence before release.

---

## Do Nots

- Never use default Tailwind colors, raw hex values or viewport breakpoints.
- Never add a second scroll container in either layout, and never leave a part of the window where scrolling does nothing.
- Never replace, hide or decorate the system cursor.
- Never intercept or smooth out native scrolling with JavaScript.
- Never reorder, unmount or hide sections when the visitor navigates.
- Never change the theme on hover, on scroll or by time of day.
- Never follow the operating system's color preference on the first visit. It starts dark.
- Never use orange or gold outside the sun and its light.
- Never show a dead link, a "coming soon" label or a sample document.
- Never add a location, clock, availability badge or decorative period after the name.
- Never animate content into view on scroll. The entrance on load is the only one.
- Never publish a fact the owner did not supply.
