# UI Registry

The list of components, what each one is responsible for, and its variants and states. Read this before building any component. If a similar one exists, use it or extend it with a variant. Never create a second component that does the same job.

The page has a shared style foundation. `tests/e2e/accessibility.spec.ts` checks axe results, text contrast under the spotlight and the browser console in both themes and layouts. `keyboard-focus.spec.ts` checks every Tab stop, and `zoom-and-text-size.spec.ts` checks zoom and larger browser text. Private projects use a neutral thumbnail block with a lock icon.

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

- Renders the skip link and spotlight outside the query container, then the profile and reading column in document order.
- Container classes `portfolio`. Grid classes `portfolio-grid relative grid grid-cols-1 split:grid-cols-[47%_53%] wide:grid-cols-[48%_52%]`.
- Verified that the grid marked `data-scroll-surface` spans the window and scrolls in split mode. Only the document scrolls in stacked mode.

**ProfilePanel** — built, `ProfilePanel.tsx`, R-02 through R-06

- Root classes `contents split:sticky split:top-0 split:-mb-px split:flex split:h-dvh split:flex-col split:self-start`.
- Verified the pinned profile, short desktop range and stacked positions. Item 06 added `ProfileIntro` and `SocialLinks`. Item 09 replaced the navigation block. Item 11 fills the landscape slot with `MountainScene`.
- Preserve the profile order and landscape slot. The negative bottom margin compensates for rounding at the last scroll position.

**ReadingColumn** — built, `ReadingColumn.tsx`, R-07 through R-10

- Root classes `min-w-0 scroll-mt-nav-clearance space-y-sections px-gutter pt-[26px] pb-panel-y split:scroll-mt-0 split:pt-panel-y split:pl-[2cqw]`.
- The `main` landmark has `id="content"` and `tabIndex={-1}`. It has no independent scroll area. Verified focus, heading order and scrolling in both layouts.
- About, Experience and Projects render in order. ArgoNavis is private and uses the lock block.

**SkipLink** — built, `SkipLink.tsx`, R-01

- Root classes `skip-link fixed top-heading-content left-heading-content z-[100] inline-flex min-h-11 items-center rounded-action bg-teal px-heading-content text-action text-ink`.
- Verified hidden rest state, visible first Tab focus and native Enter navigation to the reading column.

### Profile and contact links

Item 06 added five server components. Reviewed in Chromium in both themes, split and stacked.

**ProfileIntro** — built, `src/components/profile/ProfileIntro.tsx`, R-02

- No props. The header contains the only `h1`, professional title, introduction and `ProfileActions`.
- Root classes `col-start-1 px-gutter pt-panel-y medium:row-start-1 split:pr-[1cqw] wide:pr-[2cqw]`.
- Verified single-line and wrapped names, including the medium layout beside the landscape.

**ProfileActions** — built, `src/components/profile/ProfileActions.tsx`, R-03

- No props. Pairs the Projects anchor with the résumé download using `ActionLink`.
- Root classes `mt-intro-actions flex flex-wrap gap-2 @max-[348px]/portfolio:gap-1.5 wide:gap-2.5`.
- Verified both labels fit at 320px and the pair wraps at a larger browser text size. Both actions work without JavaScript.

**ActionLink** — built, `src/components/ui/ActionLink.tsx`, R-03

- Props are `href: string`, `variant: "primary" | "secondary"`, `icon: LucideIcon`, `download?: string` and `children: string`.
- Root classes `inline-flex min-h-11 items-center gap-2 rounded-action border px-[clamp(12px,1.6cqw,19px)] text-action transition-colors duration-(--motion-nav)`. The trailing decorative icon uses `shrink-0` at 16px.
- Primary classes `border-teal bg-teal text-ink hover:border-fill hover:bg-fill focus-visible:border-fill focus-visible:bg-fill`.
- Secondary classes `border-edge bg-transparent text-title hover:border-teal hover:bg-tint hover:text-teal focus-visible:border-teal focus-visible:bg-tint focus-visible:text-teal`.
- Verified rest, hover, keyboard focus and reduced motion. Mouse, keyboard and simulated touch downloads matched the PDF and approved filename.

**SocialLinks** — built, `src/components/profile/SocialLinks.tsx`, R-05

- Takes `links: ContactLink[]`. Renders the Contact navigation in the supplied order and returns nothing for an empty array.
- Root classes `-ml-[11px] flex flex-wrap items-center gap-2 px-gutter pt-1.5 split:pt-0`. The top padding keeps the focus rings clear of the sticky row. Link classes `contact-link grid size-11 place-items-center text-mark`.
- Email uses a 20px Mail icon. GitHub and LinkedIn use `BrandMark`.
- Verified GitHub and email at rest, hover and focus. Checked three, one and zero links using temporary data at 320px in both themes.

**BrandMark** — built, `src/components/ui/BrandMark.tsx`, R-05

- Takes `name: "github" | "linkedin"`. Uses the official white files in `public/brand/` as masks, 21px tall, painted with the link's color. The link supplies the accessible name.

### Reading column content

Item 07 added these server components under `src/components/`. Verified in split and stacked layouts in both themes.

- **SectionHeading** — built, `ui/SectionHeading.tsx`, R-07 to R-09. Takes `sectionId: SectionId` and `children: string`. The h2 uses `mb-heading-content flex items-center gap-[15px] text-section text-title uppercase`. The decorative rule uses `h-px flex-1 bg-rule`.
- **TechTagList** — built, `ui/TechTagList.tsx`, R-08 and R-09. Takes `technologies: string[]` and `label: string`. Root classes `mt-entry-tags flex flex-wrap gap-1.5`. Tags use `rounded-tag bg-tint px-2.5 py-[5px] text-tag text-teal`. Verified wrapping and an empty list, which renders nothing.
- **AboutSection** — built, `sections/AboutSection.tsx`, R-07. No props. Root classes `scroll-mt-nav-clearance split:scroll-mt-panel-y`. Renders the supplied paragraphs with `space-y-paragraph text-about text-copy`.
- **ExperienceSection** — built, `sections/ExperienceSection.tsx`, R-08. No props. Root classes `scroll-mt-nav-clearance split:scroll-mt-panel-y`. The ordered list preserves the supplied order and uses `space-y-entries`.
- **ExperienceEntry** — built, `entries/ExperienceEntry.tsx`, R-08. Takes `role: ExperienceItem`. Root classes `entry grid gap-y-[5px] medium:grid-cols-[24%_1fr] medium:gap-x-[4.3%]`. An optional organization link uses `inline-flex min-h-11 items-center`. Verified both date layouts, unlinked roles without outcomes, and a temporary linked role with hover highlighting, an outcome and no tags.

### Projects

**ProjectsSection** — built, server, `src/components/sections/ProjectsSection.tsx`, R-09

- No props. Root classes `scroll-mt-nav-clearance split:scroll-mt-panel-y`. The list uses `space-y-entries`.
- Preserves the supplied order, renders `SectionHeading` and passes server-rendered technology tags into each project. Ends with Back to top.

**ProjectEntry** — built, client, `src/components/entries/ProjectEntry.tsx`, R-09

- Takes `project: Omit<ProjectItem, "thumbnail" | "technologies">`, `thumbnail: ReactNode`, `preview: ReactNode` for the larger image and `children: ReactNode` for the tags. The button opens the project's `ProjectDialog`.
- Root classes `entry grid grid-cols-[24%_1fr] items-start gap-x-[4.3%]`.
- Button classes `entry-action flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 text-left`, with a 16px Maximize2 icon. `entry-action` stretches the hit area over the row. The link row uses `relative z-[1]` to stay above it.
- The shared `entry` styles highlight a row on hover, keyboard focus and while its dialog is open. `project-list` softens the other rows on hover.

**ProjectDialog** — built, part of `ProjectEntry`, `src/components/entries/ProjectDialog.tsx`, R-09

- Takes `ref`, `titleId`, `title`, `preview` and `children`. A native `<dialog>` labeled by its h2, with the classes `project-dialog` and `project-panel`.
- The Close button comes first, so it receives focus. A click outside closes the dialog only if the press also began outside.
- Verified mouse, touch, Enter, Space, Escape, focus return, a still page behind, and 20 to 32px browser text.

**ProjectThumbnail** — built, server, `src/components/ui/ProjectThumbnail.tsx`, R-09

- Takes `thumbnail: ProjectItem["thumbnail"]`. Renders `next/image` with `aspect-[330/204] w-full rounded-thumb bg-row object-cover text-tag` and `sizes="150px"`. `size="dialog"` renders the larger image, or nothing for a private project.
- For a `private` project it renders a neutral block with the same proportions and a labeled 20px Lock icon in `text-quiet`.

### Section navigation

**SectionNav** — built, client, `src/components/profile/SectionNav.tsx`, R-04

- Takes `sections: SectionDefinition[]`. Root classes `section-nav sticky top-0 z-10 mt-actions-nav flex flex-wrap gap-x-heading-content bg-paper px-gutter py-1.5 split:static split:flex-col split:flex-nowrap split:items-start split:bg-transparent split:py-0`.
- Link classes `relative flex min-h-11 items-center gap-[13px] text-nav uppercase split:min-h-[39px]`. The current item has a teal underline in stacked mode or a longer line in split mode.
- Verified both themes, both layouts, hover, keyboard focus, touch and wrapped navigation. About starts current in the HTML. With JavaScript, `useActiveSection` marks exactly one link based on the heading positions from `useScrollSurface`.
- Item 15 verified that Enter keeps focus on the link in Chromium, Firefox and WebKit.
- Item 10 verified all three current states, direct fragments, both scroll directions, layout changes and the end of a short Projects section before and after expanding a project.

**BackToTop** — built, client, `src/components/ui/BackToTop.tsx`, R-10

- No props. Root classes `mt-entries inline-flex min-h-11 items-center gap-2 text-action text-quiet transition-colors duration-(--motion-nav) hover:text-title focus-visible:text-title`.
- Native link to the absolute `#top` target in the scrolling grid. Verified rest, hover, keyboard focus, touch and return to the top in both themes and layouts, including without JavaScript.

### Landscape

**MountainScene** — built, server, `src/components/landscape/MountainScene.tsx`, R-06

- No props. Root classes `scene relative isolate h-full w-full split:h-auto split:max-w-[200cqh] split:aspect-[2/1]`. The scene is a size container.
- Disc wrapper classes `sun-position pointer-events-none z-[1]`. The night gradient uses `sun-disc` with a `sun-day` layer visible in light mode.
- SVG classes `mountains pointer-events-none absolute inset-0 z-[2] size-full`. Five ridges carry `contour` paths, with three birds above. Decorative layers are hidden from assistive technology.
- Verified dark and light positions, the mirrored stacked band, wide window fade, contact clearance and partial night sun coverage. The transparent button shares the disc position and sits above the artwork in the Appearance landmark.

**SunToggle** — built, client, `src/components/landscape/SunToggle.tsx`, R-06

- No props. Root classes `sun-toggle z-[3] cursor-pointer rounded-full bg-transparent`. One native button uses `useTheme` to label the next action, “Switch to light mode” or “Switch to dark mode”.
- The disc lifts with a warm halo on hover and keyboard focus. Reduced motion keeps only the halo. The `--sun-rise`, ridge fill and disc opacity transitions reverse on activation. On load, only the `dawn` entrance moves the disc. The button stays in place.
- Verified rest, hover, keyboard focus and reversal in split and stacked layouts. Both themes passed keyboard, simulated touch, reload, blocked storage, active section and expanded project checks.

### Not found page

**NotFound** — built, server, `src/app/not-found.tsx`, P-02

- No props. The full-height main landmark centers a heading, one sentence and a primary `ActionLink` back to the portfolio. The root layout supplies the font, colors and saved theme.
- No landscape, spotlight or theme control. The link has a visible keyboard focus ring.

### Effects

**Spotlight** — built, client, `src/components/effects/Spotlight.tsx`, P-01

- No props. Root classes `spotlight pointer-events-none fixed inset-0 z-0`. The decorative gradient sits behind both columns, outside the query container.
- Starts at 18% from the left and 16% from the top. A fine hover pointer updates the root coordinates once per frame. Touch events are ignored. Changing to reduced motion removes tracking and restores the resting position.
- Verified both palettes, selection, clicks, wheel input, simulated touch and live motion preference changes.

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

None. The entrance is a set of CSS keyframes in `globals.css`: `enter` for text, `rise` for the ridges, `dawn` for the sun, `appear` and `draw`. Each part sets `--step` to take its turn.

---

## Planned Components

### Charts

Not applicable: the page has no charts.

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
| ProjectEntry | Rest, hover beside others, dialog open, private, no links, one link, two links |
| SocialLinks | Three links, one link, no links |
| Spotlight | Resting, following, resting again with reduced motion |

### Content review

Check long and short values before release: a name that wraps, a role with a long organization name, an entry with many tags, and a project without a result.
