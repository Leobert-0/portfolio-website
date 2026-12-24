# UI Registry

The list of components, what each one is responsible for, and its variants and states. Read this before building any component. If a similar one exists, use it or extend it with a variant. Never create a second component that does the same job.

The page has a shared style foundation. `tests/e2e/accessibility.spec.ts` checks the page heading, main landmark, browser console and axe results. Use neutral thumbnail blocks while the project screenshots are missing.

---

## How to Use

Before building any component:

1. Search this file for the job the component does, not only for its name.
2. If it is under Built Components, import it and use its variants.
3. If it is under Planned Components, build it at the listed path with the listed variants and states, following `ui-rules.md` and `ui-tokens.md`.
4. If it is in neither, check whether an existing component can take a new variant. Only then add a planned entry here, and build it afterwards.

After building any component:

1. Move the entry to Built Components with status `built`.
2. Fill in the final class strings for the root and each variant.
3. List the states you verified, in which themes and layouts.
4. Note any deviation from `design.md`, and record the reason in `progress-tracker.md`.

### Entry format

```
### ComponentName
- Path: src/components/<group>/ComponentName.tsx
- Status: planned | built | needs-review
- Type: server | client
- Responsibility: one sentence
- Variants: ...
- States: rest, hover, focus, active, expanded, ...
- Props: key props and types
- Classes (built only): root and per-variant class strings
- Used by: region IDs
- Notes: ...
```

### Where components live

| Kind | Path | Rule |
|---|---|---|
| Page structure | `src/components/layout/` | One use each |
| Profile parts | `src/components/profile/` | One use each |
| Artwork and theme control | `src/components/landscape/` | Decorative parts stay hidden from assistive technology |
| Sections | `src/components/sections/` | One per section, server components |
| Repeated entries | `src/components/entries/` | Receive one content item as a prop |
| Effects | `src/components/effects/` | Never contain content |
| Shared parts | `src/components/ui/` | Know nothing about personal content |

---

## Built Components

### Layout primitives

Item 05 added four server components in `src/components/layout/`. All four take no props. The split and stacked layouts were reviewed in dark and light mode.

**PortfolioShell** — built, `PortfolioShell.tsx`, P-01

- Renders the skip link outside the query container, then the profile and reading column in document order.
- Container classes `portfolio`. Grid classes `portfolio-grid grid grid-cols-1 split:grid-cols-[47%_53%] wide:grid-cols-[48%_52%]`.
- Verified that the grid marked `data-scroll-surface` spans the window and scrolls in split mode. Only the document scrolls in stacked mode.

**ProfilePanel** — built, `ProfilePanel.tsx`, R-02 through R-06

- Root classes `contents split:sticky split:top-0 split:-mb-px split:flex split:h-dvh split:flex-col split:self-start`.
- Verified the pinned profile, short desktop range and stacked positions. The real name, title and introduction are in place for measurement. Actions, navigation, contact marks and artwork are noninteractive blocks.
- Preserve the profile order and landscape slot when replacing the blocks. The negative bottom margin compensates for rounding at the last scroll position.

**ReadingColumn** — built, `ReadingColumn.tsx`, R-07 through R-10

- Root classes `min-w-0 space-y-sections px-gutter pt-[26px] pb-panel-y split:pt-panel-y split:pl-[2cqw]`.
- The `main` landmark has `id="content"` and `tabIndex={-1}`. It has no independent scroll area. Verified focus, heading order and scrolling in both layouts.
- The section blocks and the `shell-heading` and `shell-lines` styles are temporary until items 07 and 08.

**SkipLink** — built, `SkipLink.tsx`, R-01

- Root classes `skip-link fixed top-heading-content left-heading-content z-[100] inline-flex min-h-11 items-center rounded-action bg-teal px-heading-content text-action text-ink`.
- Verified hidden rest state, visible first Tab focus and native Enter navigation to the reading column.

---

## Shared Style Foundation

- Status: built, item 04. Chromium verified both palettes, all text styles and the two action samples. Item 05 removed the sample page.
- Font: variable Inter through `next/font/google` in `src/app/layout.tsx`, self-hosted at build time.
- Entry: `src/app/globals.css`, which imports Tailwind and `src/styles/tokens.css`.
- Values and recipes: `ui-tokens.md`.
- Theme: `data-theme` on `<html>`. Dark by default.
- Layout variants: `medium`, `split`, `wide`.

---

## Animation Components

None planned. Motion uses CSS transitions and native browser APIs, so no animation library or wrapper components are needed.

---

## Planned Components

### Brand

**BrandMark**
- Path: `src/components/ui/BrandMark.tsx`
- Status: planned
- Type: server
- Responsibility: Shows an official GitHub or LinkedIn mark.
- Variants: `github`, `linkedin`
- States: white version in dark mode, black version in light mode. CSS chooses, so there is no flash and no script.
- Props: `name`
- Used by: R-05
- Notes: Uses the official files, unmodified. Decorative, because the link around it has the accessible name. Lucide has no brand icons in version 1.

### Content components

**SectionHeading**
- Path: `src/components/ui/SectionHeading.tsx`
- Status: planned
- Type: server
- Responsibility: An `h2` with its anchor-related ID, followed by a 1px rule that starts 15px after the text.
- Variants: none
- States: rest
- Props: `sectionId`, `children`
- Used by: R-07, R-08, R-09

**TechTagList**
- Path: `src/components/ui/TechTagList.tsx`
- Status: planned
- Type: server
- Responsibility: A list of technology labels.
- Variants: none
- States: rest; renders nothing for an empty list
- Props: `technologies: string[]`, `label` for assistive technology
- Used by: R-08, R-09

**ActionLink**
- Path: `src/components/ui/ActionLink.tsx`
- Status: planned
- Type: server
- Responsibility: A pill-shaped link with a trailing icon.
- Variants: `primary`, `secondary`
- States: rest, hover, focus
- Props: `href`, `variant`, `icon`, `download?`, `children`
- Used by: R-03

**BackToTop**
- Path: `src/components/ui/BackToTop.tsx`
- Status: planned
- Type: client
- Responsibility: Returns the active scroll surface to its beginning.
- Variants: none
- States: rest, hover, focus
- Props: none
- Used by: R-10

### Illustration

**MountainScene**
- Path: `src/components/landscape/MountainScene.tsx`
- Status: planned
- Type: server, with `SunToggle` inside
- Responsibility: Draws the sun disc, five ridges, contour lines and three birds, and positions the sun.
- Variants: `split` (2:1, bottom left, right edge fades) and `stacked` (115px band, mirrored, bottom edge fades), chosen by CSS
- States: dark, light, transitioning, sun highlighted
- Props: none
- Used by: R-06
- Notes: Its own size container. Everything decorative is `aria-hidden` and ignores pointer events. The hover state of the disc comes from the button through `:has()`.

### Charts

Not applicable: the page has no charts.

### Navigation

**SectionNav**
- Path: `src/components/profile/SectionNav.tsx`
- Status: planned
- Type: client
- Responsibility: Links to the three sections and marks the current one.
- Variants: vertical in `split`, horizontal and sticky in `stacked`, chosen by CSS
- States per link: rest, hover, focus, current
- Props: `sections: SectionDefinition[]`
- Used by: R-04
- Notes: Uses `useActiveSection`. Exactly one link has `aria-current="location"`. The server renders About as current.

### Profile

| Component | Path | Type | Responsibility | Used by |
|---|---|---|---|---|
| ProfileIntro | `src/components/profile/ProfileIntro.tsx` | Server | Name as the only `h1`, title, introduction | R-02 |
| ProfileActions | `src/components/profile/ProfileActions.tsx` | Server | The two `ActionLink` buttons, wrapping when needed | R-03 |

### Landscape and theme

**SunToggle**
- Path: `src/components/landscape/SunToggle.tsx`
- Status: planned
- Type: client
- Responsibility: The only theme control. Flips `data-theme`, saves the choice and updates its label.
- Variants: none
- States: dark ("Switch to light mode"), light ("Switch to dark mode"), hover, focus, transitioning
- Props: none
- Used by: R-06
- Notes: A transparent native button above the artwork. It can be activated at any moment, also during a transition. No `aria-pressed`, because the label already describes the next action.

### Effects

**Spotlight**
- Path: `src/components/effects/Spotlight.tsx`
- Status: planned
- Type: client
- Responsibility: Paints the glow and follows a fine pointer.
- Variants: dark and light, through tokens
- States: resting (18%, 16%), following
- Props: none
- Used by: P-01, outside the portfolio container
- Notes: Writes CSS variables, never React state. Resting on touch devices and with reduced motion.

### Contact and résumé

**SocialLinks**
- Path: `src/components/profile/SocialLinks.tsx`
- Status: planned
- Type: server
- Responsibility: Verified GitHub, LinkedIn and email links.
- Variants: none
- States: rest, hover, focus; renders nothing when no link is verified
- Props: `links: ContactLink[]`
- Used by: R-05
- Notes: Inside `<nav aria-label="Contact">`. The email icon is Lucide `Mail`; the other two use `BrandMark`.

The résumé has no component of its own. It is the secondary `ActionLink` in `ProfileActions`.

### Sections and entries

| Component | Path | Type | Responsibility | States | Used by |
|---|---|---|---|---|---|
| AboutSection | `src/components/sections/AboutSection.tsx` | Server | Heading and paragraphs | Rest | R-07 |
| ExperienceSection | `src/components/sections/ExperienceSection.tsx` | Server | Heading and the list of roles | Rest | R-08 |
| ProjectsSection | `src/components/sections/ProjectsSection.tsx` | Server | Heading, the list of projects, Back to top | Rest | R-09, R-10 |
| ExperienceEntry | `src/components/entries/ExperienceEntry.tsx` | Server | One role: dates, role, organization, contribution, outcome, tags | Rest; highlighted only if it has a link | R-08 |
| ProjectEntry | `src/components/entries/ProjectEntry.tsx` | Client | One project, with its disclosure and links | Collapsed, expanded, hover, focus; with or without demo and repository links | R-09 |

`ProjectEntry` props: `project: ProjectItem`. `ExperienceEntry` props: `role: ExperienceItem`. Both types come from `src/content/types.ts`. Project details stay in the HTML while collapsed, marked `hidden`.

### Admin console

Not applicable: there is no private interface.

---

## Gallery

There is no component gallery route, because the whole product is one page and every component is visible on it. Review components on the real page, in the combinations below.

### Theme review

Check each component in dark and light mode, and during the change between them.

### Layout review

Check the window sizes in AC-01, AC-02 and AC-10 of `project-overview.md`.

### State review

| Component | Must be seen |
|---|---|
| ActionLink | Rest, hover, focus, wrapped onto two lines |
| SectionNav | Each section current, hover and focus on a section that is not current |
| SunToggle | Rest, hover, focus and mid-transition, in both themes |
| ProjectEntry | Collapsed, expanded, no links, one link, two links |
| ExperienceEntry | With and without an outcome |
| SocialLinks | Three links, one link, no links |
| Spotlight | Resting, following, off with reduced motion |

### Content review

Check long and short values before release: a name that wraps, a role with a long organization name, an entry with many tags, and a project without a result.
