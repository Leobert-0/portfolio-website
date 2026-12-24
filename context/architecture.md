# Architecture

How the portfolio is built: stack, folder layout, component boundaries, content sources, assets, scroll and navigation tracking, the sunrise theme, the spotlight, and deployment. Read this before creating any file, component, route or dependency.

Nothing described here is implemented yet. Values marked **derived** are not in `design.md`. They were added during planning to make the design work at real screen sizes, and were tried in a disposable prototype that is not part of this project.

---

## Stack

| Layer | Choice | Notes |
|---|---|---|
| Package manager | **npm** | Ships with Node.js. One package, one `package-lock.json`. |
| Runtime for tooling | **Node.js** 24 LTS | Next.js 16 needs 20.9 or newer; the planned test runner needs 22.12 or newer |
| Framework | **Next.js** 16, App Router | One static route |
| UI library | **React** 19 | Function components and hooks only |
| Language | **TypeScript** 5.9, strict | The version the current Next.js scaffold installs |
| Styling | **Tailwind CSS v4** | CSS-first tokens; no `tailwind.config.ts` |
| Theme tokens | **CSS custom properties** | Defined in `src/styles/tokens.css` |
| Icons | **lucide-react** | Interface icons only. Version 1 has no GitHub or LinkedIn icon, see Image Pipeline |
| Font | **Inter**, variable, through `next/font` | Self-hosted at build time |
| Scrolling and pointer effects | **Native browser APIs** | `scroll` events, `requestAnimationFrame`, `ResizeObserver`, pointer events |
| Content | **Typed local files** | `src/content/*.ts` |
| Lint and format | **Biome** | Development only |
| Unit tests | **Vitest** | Development only; pure functions |
| Browser and accessibility tests | **Playwright** with **axe** | Development only |
| Hosting | **Vercel** | Static output from Git |

There is no state library, animation library, component library, content management system or database.

### Next.js and the backend: the short answer

There is no backend. Next.js renders `/` once, at build time, and Vercel serves the result as static files. No page reads cookies, headers or request data, because that would turn the route into a server-rendered one.

| Need | Decision | Why |
|---|---|---|
| Static page | Default static prerendering, checked in the build output (`○ /`) | Keeps `next/image` optimization available on Vercel |
| `output: "export"` | Not used | It would disable default image optimization. Reconsider only if hosting moves away from Vercel |
| Cache Components, Partial Prefetching | Off | The page has no request-time content and no second route |
| Server Actions, Route Handlers, Proxy | Not used | There is nothing to submit or protect |

---

## System Overview

```
 Owner's repository                                     Visitor's browser
 ┌──────────────────────────────┐                       ┌────────────────────────────────────┐
 │ public/resume.pdf  ──────────┼──── download ────────►│ File saved by the browser          │
 │ public/projects/*  ──┐       │                       │                                    │
 │ src/content/*.ts  ───┤       │                       │ Static HTML and CSS                │
 │ src/components/*  ───┤       │                       │  ├─ profile column                 │
 │ src/styles/*      ───┤       │                       │  ├─ reading column (moves)         │
 │                      ▼       │                       │  └─ landscape                      │
 │        next build (Vercel) ──┼──── static files ────►│                                    │
 └──────────────────────────────┘                       │ Small client components            │
                                                        │  ├─ SectionNav      reads scroll    │
                                                        │  ├─ SunToggle       sets data-theme │
                                                        │  ├─ ProjectEntry    opens details   │
                                                        │  ├─ BackToTop       scrolls         │
                                                        │  └─ Spotlight       reads pointer   │
                                                        │ localStorage: portfolio-theme      │
                                                        └────────────────────────────────────┘
```

---

## Folder Structure

```
portfolio/
├── AGENTS.md                       # Entry point for AI agents
├── design.md                       # Visual reference. Never edited
├── context/                        # The other nine context files
├── public/
│   ├── resume.pdf                  # The owner's résumé: content source and download
│   └── projects/                   # Thumbnails, one per project: <project-id>.webp
├── src/
│   ├── app/
│   │   ├── layout.tsx              # <html>, font, metadata, theme script
│   │   ├── page.tsx                # P-01: composes the page
│   │   ├── not-found.tsx           # P-02
│   │   ├── globals.css             # Tailwind, tokens, base styles
│   │   ├── icon.svg                # Browser tab icon
│   │   ├── opengraph-image.png     # Social preview, 1200 × 630
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/                 # PortfolioShell, ProfilePanel, ReadingColumn, SkipLink
│   │   ├── profile/                # ProfileIntro, ProfileActions, SectionNav, SocialLinks
│   │   ├── landscape/              # MountainScene, SunToggle
│   │   ├── sections/               # AboutSection, ExperienceSection, ProjectsSection
│   │   ├── entries/                # ExperienceEntry, ProjectEntry
│   │   ├── effects/                # Spotlight
│   │   └── ui/                     # ActionLink, SectionHeading, TechTagList, BackToTop, BrandMark
│   ├── content/                    # types.ts, site.ts, profile.ts, sections.ts, about.ts,
│   │                               #   experience.ts, projects.ts
│   ├── hooks/                      # useScrollSurface, useActiveSection, useTheme
│   ├── lib/                        # activeSection.ts, theme.ts, constants.ts, cn.ts
│   └── styles/
│       └── tokens.css              # The token file specified in ui-tokens.md
├── scripts/
│   └── check-content.ts            # Placeholder and asset check
├── tests/
│   └── e2e/                        # Playwright specs, named after acceptance criteria
├── biome.json
├── next.config.ts
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── vitest.config.ts
```

### Workspace naming

This is one package named `portfolio`, not a monorepo, so there are no workspace packages to name. File naming rules are in `code-standards.md`. Imports from `src/` use the `@/` alias.

---

## Package Responsibilities and Dependency Rules

There is one package, so folders act as the boundaries. An arrow means "may import from". Anything not listed is not allowed.

```
app ──► components/*, content, lib, styles
components/layout ──► components/profile, components/landscape, components/sections, content
components/sections ──► components/entries, components/ui, content
components/entries ──► components/ui, content (types), lib
components/profile ──► components/ui, content, hooks, lib
components/landscape ──► hooks, lib
components/effects ──► lib
components/ui ──► lib, content (types)
hooks ──► lib, content (types)
content ──► (nothing except its own types.ts)
lib ──► content (types)
```

| Folder | Owns | Must never |
|---|---|---|
| `src/app` | Route files, metadata, global CSS, theme script | Contain section markup or personal text |
| `src/content` | Every visitor-facing personal fact, link and project | Import React or contain styling |
| `src/components/layout` | The two-column and stacked composition | Read scroll position or theme state |
| `src/components/profile` | Name, introduction, buttons, navigation, contact links | Hardcode personal details |
| `src/components/landscape` | The artwork and the sun control | Know about sections or content |
| `src/components/sections`, `entries` | How content is laid out | Sort, invent or change content |
| `src/components/effects` | The spotlight | Receive pointer events or hold React state per movement |
| `src/components/ui` | Small reusable parts | Import `content` values |
| `src/hooks` | Browser subscriptions and their cleanup | Render anything |
| `src/lib` | Pure functions and constants | Import React |

---

## System Boundaries

| Boundary | Inside | Outside | Contract |
|---|---|---|---|
| Content and components | Typed data | Markup and styling | Types in `src/content/types.ts` |
| Server and client components | Static HTML | Interaction only | `"use client"` in the five components listed under State |
| CSS and JavaScript layout knowledge | CSS decides which layout applies | JavaScript asks which element scrolls | `useScrollSurface` reads the computed style |
| Tokens and components | Theme values | Component classes | Token utilities from `ui-tokens.md` |
| Theme and page content | `data-theme` on `<html>` | Everything else | A theme change never re-renders sections |
| Repository and visitor | Approved content only | Public internet | `npm run check:content` before release |

---

## Page Architecture

### Providers (in `src/app/layout.tsx`, outermost first)

The page has no React context providers. The root layout sets up the following, from the outside in.

1. `<html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>` with the Inter font variable.
2. An inline script in `<head>` that applies a saved light theme before the first paint.
3. `<body>` with the page.

### Route tree

```
src/app/
├── layout.tsx            # Root layout
├── page.tsx              # P-01  /
└── not-found.tsx         # P-02  any unknown route
```

In-page positions are anchors, not routes: `#about`, `#experience`, `#projects`.

### Layouts

The layout depends on the width of the portfolio container and the height of the window, not on the device type. The height threshold is 40rem, so it grows with the text size chosen in the browser. Exact values are in `ui-tokens.md`.

| Layout | When | Contents |
|---|---|---|
| `split` | Container 700px or wider **and** window 640px or taller | One scroll area spans the window. The profile column is pinned inside it, so only the reading column moves |
| `stacked` | Everything else | Landscape band, profile, sticky horizontal navigation, sections; the page scrolls |

`PortfolioShell` renders one DOM order for both: profile introduction, navigation, contact links, landscape, reading column. CSS moves the landscape band to the top in the stacked layout.

- `ProfilePanel` is a plain `<div>`. In the stacked layout it uses `display: contents`, so the navigation can stay sticky for the whole page and not only inside the profile block.
- In the split layout, the grid inside `PortfolioShell` is the scroll area. It is as tall and as wide as the window, and `ProfilePanel` is `position: sticky` inside it. Wheel, trackpad and touch therefore scroll from anywhere, natively and without a script. The grid carries `data-scroll-surface`.
- The portfolio container has `container-type: inline-size`. `Spotlight` and `SkipLink` are rendered outside it, so their fixed positioning is always relative to the window.

### State

| Kind | Tool | Examples |
|---|---|---|
| Content | Imported modules | Profile, experience, projects |
| Theme | `data-theme` on `<html>`, plus `localStorage` | Dark, light |
| Active section | `useState` in `SectionNav` | `about`, `experience`, `projects` |
| Open project | The native `<dialog>` in each `ProjectEntry` | Open or closed |
| Pointer position | CSS variables on `<html>`, never React state | `--spot-x`, `--spot-y` |

The only client components are `SectionNav`, `SunToggle`, `ProjectEntry`, `BackToTop` and `Spotlight`. Everything else is a server component.

Rule: anything that updates more than ten times per second must not go through React state. `SectionNav` sets state only when the active section changes.

### Runtime detection

The page detects what the browser can do. It never detects the device or browser name.

| Question | How | Used by |
|---|---|---|
| Which element scrolls? | Computed `overflow-y` of the grid marked `data-scroll-surface`: `auto` means the grid, anything else means the page | `useScrollSurface` |
| Is there a precise pointer that can hover? | `(hover: hover) and (pointer: fine)` | `Spotlight` |
| Does the visitor prefer less motion? | `(prefers-reduced-motion: reduce)` | `Spotlight`; all other cases are handled in CSS |
| Is storage available? | `try` and `catch` around every read and write | `lib/theme.ts` |

Reading the computed style keeps CSS as the only place that knows the layout thresholds. It is read again whenever the window or the column changes size.

---

## Section Contract

Each section of the page follows one contract, so navigation, tracking and tests treat all three the same way.

```ts
// src/content/types.ts (shape)
export type SectionId = "about" | "experience" | "projects";

export type SectionDefinition = {
  id: SectionId;   // also the anchor
  label: string;   // "About", "Experience", "Projects"
};
```

A section component must:

1. Render `<section id={id} aria-labelledby={`${id}-heading`}>`.
2. Start with a `SectionHeading`, an `<h2 id={`${id}-heading`}>` followed by a thin rule.
3. Stay mounted, in the same position, at all times.
4. Set a scroll margin, so its heading is not hidden under the sticky navigation.

### Active section resolution

This is a pure function in `src/lib/activeSection.ts`. Rules run in this order:

1. If the surface can scroll and is within 2px of its end, the result is `projects`.
2. Otherwise, the result is the last section whose heading has reached the reading line. The line sits 29% down the visible reading area.
3. If no heading has reached the line, the result is `about`.

On the stacked layout, the visible reading area starts below the sticky navigation.

### Section registry

`src/content/sections.ts` exports the ordered list. `SectionNav`, the tracking hook and the tests all read it. The page itself composes the three sections explicitly, in the same order.

### Content order

Ordering rules for repeated content:

- **Experience:** reverse chronological by start date, current roles first. The order is written in the file and checked by a unit test, not sorted at runtime.
- **Projects:** the owner's chosen order, strongest first.
- **Technology tags:** the order in the file. Keep the most relevant first.

---

## Scroll and Navigation Engine

It runs in the browser for as long as the page is open.

```
idle
  ── scroll | resize | content size change ──► measure (next animation frame)
measure
  ── read heading positions, scroll offset, sizes ──► resolve active section
  ── same section ──► idle (no React update)
  ── new section ──► update SectionNav ──► idle
```

- One capture-phase, passive `scroll` listener on `document` covers both surfaces, so nothing is re-attached when the layout changes.
- A `ResizeObserver` on the reading column and the three sections catches loaded images and font changes.
- Work is limited to one measurement per animation frame.
- Navigation links are ordinary anchors. The browser scrolls the correct surface, updates the URL and works without JavaScript. Smooth scrolling comes from CSS `scroll-behavior`.
- The highlight always follows the visible position. A click never forces it.

---

## Interactive Landscape Architecture

`MountainScene` draws the landscape, and `SunToggle` is its only control.

### Artwork layers

The landscape is original artwork made for this project, drawn as inline SVG.

| Layer, back to front | Content | Notes |
|---|---|---|
| 1. Sky | Nothing drawn; the page background shows through | Keeps one continuous background |
| 2. Sun disc | Two stacked discs, dark-mode and light-mode gradients | Gradients cannot blend, so the light disc fades in over the dark one |
| 3. Ridges | Five ridge paths with fine contour lines | Never move; only their colors change |
| 4. Birds | Three small silhouettes | Decorative |
| 5. Sun button | Transparent native button with the focus ring | On top, so the ring is never cut off by a ridge |

Layers 1 to 4 are hidden from assistive technology and ignore pointer events. The disc and the button read the same two position variables, so they always stay aligned.

### Theme storage protocol

The only stored value is the theme.

| Item | Value |
|---|---|
| Storage | `localStorage` |
| Key | `portfolio-theme` |
| Allowed values | `dark`, `light` |
| Missing or invalid value | Treated as `dark` |
| Storage unavailable | The switch works for the current visit; nothing is saved |

### Theme state machine

The theme has two resting states. CSS transitions own the motion, so reversing works without a timer or a third state in React.

```
dark  ── activate ──► light
  sun rises 1250ms · ridges blend 1250ms · disc blends 1000ms · page colors blend 850ms
light ── activate ──► dark
  the same transitions, reversed
activate during a transition ──► the target flips, and every property turns back
  from its current value
```

`SunToggle` does three things: flips `data-theme`, tries to save the value, and updates its accessible label. No other component changes.

### Contrast over the landscape

The focus ring uses the title color, because teal is too faint against the light-mode ridges. Text, links and buttons never sit on top of the landscape. Measured values are in `ui-tokens.md`.

---

## Image Pipeline

- **Thumbnails.** One WebP or PNG per project in `public/projects/`, at least 660 × 408 pixels, with the 330 × 204 proportions. Rendered with `next/image`, with a `sizes` value that matches the 24% column.
- **Alt text.** Required in the content type. Describes what the image shows about the project.
- **Social preview.** `src/app/opengraph-image.png`, 1200 × 630 pixels, using approved text only.
- **Brand marks.** GitHub and LinkedIn marks come from each company's official brand page, not from an icon package. They are never recolored, because both companies forbid it. The white files are in `public/brand/`. `BrandMark` uses them as masks and paints them white in dark mode and black in light mode.
- **Loading.** Thumbnails load lazily and always reserve their space. Nothing on the page needs an image preload.

---

## Motion Pipeline

- **Spotlight.** A fixed, full-window layer behind the content, with one radial gradient. `Spotlight` listens to `pointermove`, stores the latest coordinates, and writes `--spot-x` and `--spot-y` at most once per frame. It starts at 18% from the left and 16% from the top.
- **Theme.** Theme colors are registered with `@property` as colors, so one transition on `<html>` blends every token at once.
- **Sun.** One registered number, `--sun-rise`, transitions on the scene from 0 to 1 with the sunrise easing. The disc and the button calculate `left` and `top` from it. Do not transition `left` and `top` themselves: Firefox resolves container values in a second pass, so the sun would travel on every page load.
- **Navigation lines and chevrons.** Short CSS transitions of 240ms.
- **Reduced motion.** One CSS media query sets every transition to zero and turns off smooth scrolling. `Spotlight` stops listening.

---

## Audio Pipeline

Not applicable: the page neither plays nor records sound.

---

## Navigation Guide

### Purpose

Section navigation is the visitor's guide: it shows where they are and takes them elsewhere.

### Surfaces

| Surface | Where | Behavior |
|---|---|---|
| `SectionNav`, vertical | Profile column, `split` layout | Three stacked links with leading lines |
| `SectionNav`, horizontal | Sticky row, `stacked` layout | Three links with an underline for the current one |
| `ProfileActions` | Below the introduction | "View my work" goes to `#projects` |
| `BackToTop` | End of Projects | Returns the active surface to its beginning |
| `SkipLink` | First focusable element | Moves focus to the reading column, which has `tabindex="-1"` |

### Runtime

```
Visitor activates a link
   │
   ▼
Browser scrolls the surface that contains the target
   │
   ▼
scroll event ──► one measurement per frame ──► getActiveSection()
   │
   ▼
SectionNav sets aria-current="location" on exactly one link
```

### Input and output schemas

```ts
// src/lib/activeSection.ts (shape)
type ActiveSectionInput = {
  headingTops: Record<SectionId, number>; // relative to the top of the surface
  topInset: number;                       // height of the sticky navigation, or 0
  visibleHeight: number;                  // reading area below the inset
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
};

type ActiveSectionOutput = SectionId;
```

### Edge-case rules

These rules are deterministic and covered by unit tests.

| Rule | Trigger | Result |
|---|---|---|
| Top of the page | Scroll offset is 0 | `about` |
| End of the page | Within 2px of the end of a scrollable surface | `projects` |
| Nothing to scroll | Content is shorter than the surface | `about`, never `projects` |
| Fast scrolling | Several sections pass between two frames | Only the final position counts |
| Layout change | The window crosses a layout threshold | The surface is looked up again, then measured |

### Guardrails

- Never disable, delay or replace native scrolling.
- Never reorder, unmount or hide a section because of navigation.
- Never highlight two items, or none.
- Never use color as the only sign of the current item.

### Language model

Not applicable: the project uses no language model.

### Behavior without JavaScript

The page is still readable: content, anchors, contact links and the résumé download all work. The theme stays dark, project details stay closed, and About stays highlighted. That is acceptable for the first release.

---

## Contact and Résumé

### Contact data

Contact data lives in `src/content/profile.ts` as an array of verified links. Each has a kind, a destination and an accessible label such as "GitHub profile".

### Link order

Fixed order: GitHub, LinkedIn, email. An unavailable link is left out, and the others close the gap.

### Availability rules

| Condition | Result |
|---|---|
| Link verified by the owner | Rendered |
| Link missing or not verified | Not in the array, so not rendered |
| Project without a demo or repository | No link, and no "coming soon" text |
| `public/resume.pdf` missing | The release check fails. A development build shows the button with a visible "[PLACEHOLDER: résumé PDF]" note |

### Résumé file

- Location: `public/resume.pdf`, served from the same origin at `/resume.pdf`.
- The button is a normal link with a `download` attribute. The file name comes from `profile.resume.downloadName`, for example `firstname-lastname-resume.pdf`. `next.config.ts` sends the same name in `Content-Disposition`, because Vercel otherwise sends `resume.pdf` and browsers prefer the response over the attribute.
- Everything in `public/` is reachable by anyone who knows the URL. Before release, the owner confirms that the PDF contains no home address, phone number or other detail they do not want online.

---

## Data Flows

### Load the page

1. Vercel serves the prebuilt HTML with dark theme values and the font preload.
2. The inline script reads `portfolio-theme`. If it is `light`, it sets `data-theme="light"` before anything is painted.
3. The browser paints the page in the correct theme, with no transition.
4. React hydrates the five client components.
5. `SectionNav` measures once and marks the active section, also when the URL contains an anchor.

### Record consent

Not applicable: nothing that needs consent is stored. The theme preference stays in the visitor's browser and identifies nobody.

### Scroll through the sections

1. The visitor scrolls the active surface.
2. The scroll listener requests one animation frame, unless one is already waiting.
3. The hook reads the three heading positions and the scroll values.
4. `getActiveSection()` returns a section ID.
5. If it changed, `SectionNav` updates `aria-current`, the label color and the line.

### Switch the theme

1. The visitor activates the sun button.
2. `lib/theme.ts` sets the new `data-theme` value on `<html>`.
3. CSS moves the sun and blends the colors.
4. The value is written to storage inside `try` and `catch`.
5. The button's label changes to describe the opposite action.

### Use a camera or microphone

Not applicable: the page never uses a camera or microphone.

### Move the spotlight

1. `Spotlight` starts listening only if the pointer is fine, can hover, and reduced motion is off.
2. Each `pointermove` stores the latest window coordinates. Events from touch are ignored.
3. The next frame writes the two CSS variables.
4. The gradient follows. No component renders again.

### Navigate to a section

1. The visitor activates a navigation link or "View my work".
2. The browser scrolls the surface that contains the target, smoothly unless reduced motion is on.
3. Focus stays on the link, so keyboard users keep their place in the navigation.
4. The highlight follows the visible section.

### Download the résumé

1. The visitor activates "Resume".
2. The browser downloads `/resume.pdf` under the approved file name.
3. The page does not change.

### Open a project

1. The visitor activates a project.
2. `ProjectEntry` calls `showModal()` on its `ProjectDialog`. The browser traps focus and makes the page inert.
3. Close, Escape or a click outside the panel closes it, and the browser returns focus to the project.

### Publish a content update

1. The owner edits `src/content/`, or replaces a file in `public/`.
2. Checks run locally, then Vercel builds a preview for the branch.
3. The owner reviews the preview and merges to `main`.
4. Vercel builds and publishes the new static page.

---

## Data Layer

### Content types (`src/content/types.ts`)

TypeScript checks them at build time. No runtime validation library is needed, because no data arrives at runtime.

| Type | Fields |
|---|---|
| `SiteMeta` | title, description, url, locale (`en_US` unless the owner chooses another) |
| `Profile` | name, title, introduction, contactLinks: `ContactLink[]`, resume { href: `/resume.pdf`, downloadName } |
| `ContactLink` | kind (`github`, `linkedin`, `email`), href, label |
| `SectionDefinition` | id: `SectionId`, label |
| `AboutContent` | paragraphs: string[] (two or three) |
| `ExperienceItem` | id, role, organization, organizationUrl?, start (`YYYY` or `YYYY-MM`), end (`YYYY`, `YYYY-MM` or `present`), contribution, outcome?, technologies: string[] |
| `ProjectItem` | id, title, problem, contribution, result, technologies: string[], thumbnail { src, alt, width, height } or `private`, links { demo?, repository? } |

`outcome` is optional, because not every role has a result the owner can state. When it is missing, the line is left out. One helper in `lib/` formats dates at the precision supplied by the owner. For year-only dates, show a single year when both years match and use “YYYY – Present” for a current role. Never fill in an unknown month.

### Repositories

Not applicable: there is no data source to abstract. Server components import content modules directly. Client components receive only the props they need.

### Files

```
public/
├── resume.pdf
└── projects/
    └── <project-id>.webp
```

The file name of a thumbnail matches the `id` of its project.

### Encryption

Not applicable: everything in the project is public by design. Vercel serves the site over HTTPS.

---

## Sync

Not applicable: nothing is synchronized between devices. Git is the only path for content changes, described above under Data Flows.

---

## Backend

Not planned. The headings below record the decision, so it is not reopened by accident.

### Server application

Not applicable: there is no server application.

### Endpoints

Not applicable. The only public URLs are `/`, `/resume.pdf`, the images, the icons, `/robots.txt` and `/sitemap.xml`.

### Database tables

Not applicable: there is no database.

### Local infrastructure

`npm run dev` is all that is needed. There are no containers or local services.

### Managed hosting

The host is Vercel, connected to the Git repository.

- Every branch other than `main` gets a preview URL.
- `main` publishes to production.
- The site address is `https://leobertjaspe.vercel.app`, set in `src/content/site.ts`. It is needed for metadata, the sitemap and the social preview.

---

## Admin Console Architecture

Not applicable: there is no admin interface. Content is edited in the repository.

---

## Security and Privacy

- **Personal data.** Publish only what the owner has approved. Treat the résumé PDF as a public document once it is deployed.
- **No collection.** No forms, cookies, analytics or third-party scripts.
- **External links.** Use HTTPS. Links that open a new tab use `rel="noopener noreferrer"` and say so in their accessible name.
- **Email.** The address in a `mailto:` link is visible to automated collectors. The owner chooses which address to publish.
- **Secrets.** The project has none. If one ever appears necessary, stop and ask the owner.
- **Inline script.** The theme script is a constant string with no interpolated content. A strict Content Security Policy would need a hash for it.

---

## Internationalization

Not applicable for the first release: the page is in English only, with `lang="en"`. Visible interface text, such as button labels, is written directly in components. Personal text lives in `src/content/`.

---

## Environment Variables

| Variable | App | Purpose |
|---|---|---|
| None | Not applicable | The production URL is a constant in `src/content/site.ts`, because it is public and changes rarely |

---

## Testing Strategy

| Layer | Tool | What |
|---|---|---|
| Pure logic | Vitest | `getActiveSection` with every edge-case rule, theme value parsing, date formatting, content order |
| Content | `npm run check:content` | Remaining placeholders, missing files, empty links |
| Behavior | Playwright | Scrolling, navigation, theme, download, entrance, project dialogs, reduced motion, layout sizes |
| Accessibility | Playwright with axe | Both themes and both layouts |
| Visual review | A person, in a real browser | Landscape, sunrise, spotlight, text wrapping, focus rings |
| Devices | A person, on a real phone | Touch on the sun, sticky navigation, résumé download |

Every acceptance criterion in `project-overview.md` maps to at least one of these. The mapping is in `code-standards.md`.

---

## Invariants

- `/` is always static. Nothing reads cookies, headers or request data.
- The document order is About, Experience, Projects. Navigation never changes it.
- There is exactly one vertical scroll surface at a time.
- In the split layout, scrolling works from every part of the window. No script forwards or imitates it.
- Exactly one navigation link has `aria-current`.
- The sun is the only theme control, and it is a native button.
- A theme change touches `data-theme`, storage and one label. Nothing remounts.
- Pointer coordinates never enter React state.
- Decorative layers never receive pointer events or focus.
- Personal details exist only in `src/content/` and `public/`.
- No unverified fact, metric or link is published.
- `design.md` is never edited.

### Saved preference metadata

`portfolio-theme` is the only stored key. If its meaning ever changes, use a new key, so old values are not misread.

### Development placeholder identifier

Every placeholder starts with `[PLACEHOLDER: `. The content check searches for exactly this text, so do not vary it.
