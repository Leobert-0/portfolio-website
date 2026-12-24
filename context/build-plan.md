# Build Plan

The order in which the portfolio is built. Each numbered item is one unit of work: one branch, one review, one entry in `progress-tracker.md`. Do not start an item until the previous one meets the Definition of Done in `code-standards.md`, except where Dependencies worth knowing allows it.

Acceptance criteria use the IDs from `project-overview.md` (AC-01 to AC-16).

---

## Core Principle

**A complete, readable page first, then interaction, then polish.** Every item ends with something the owner can see in the browser.

The page must already work as a plain document after Phase 2: content, anchors, contact links and the résumé download, without any client JavaScript except project details. Tracking, the sunrise and the spotlight are added on top and can never break it.

Three kinds of work appear below:

| Kind | Meaning | Example |
|---|---|---|
| **Content** | Real personal information or files. Needs the owner | Résumé, project images, link approval |
| **Layout** | Static HTML and CSS | Columns, entries, tags |
| **Behavior** | Client JavaScript or state | Highlight, sun, spotlight |

---

## Phase Overview

| Phase | Name | Items | Outcome |
|---|---|---|---|
| 0 | Foundation and content intake | 01 to 03 | The project runs, checks pass, résumé content is drafted |
| 1 | Design foundation | 04 to 05 | Both themes and both layouts exist, with placeholder blocks |
| 2 | Content sections | 06 to 08 | The whole portfolio can be read, and the résumé downloads |
| 3 | Navigation and scrolling | 09 to 10 | Navigation works and highlights the current section |
| 4 | Landscape and theme | 11 to 13 | The sunrise, saved theme and spotlight work |
| 5 | Quality and content approval | 14 to 16 | Reviewed on real browsers and devices, with approved content |
| 6 | Release | 17 to 18 | Published on Vercel and checked |
| 7 to 8 | After the first release | Not numbered yet | Optional improvements |

---

## Phase Checkpoints

At the end of each phase, show the owner a preview. A phase is finished when its checkpoint works.

| Phase | Checkpoint | Owner's part |
|---|---|---|
| 0 | `npm run build` passes. Drafted content can be read in `src/content/` | Correct any wrong fact from the résumé |
| 1 | The empty layout at desktop, laptop and phone sizes, in both themes | Confirm the general look against `design.md` |
| 2 | The full page with drafted content. The résumé downloads | Review wording and project order |
| 3 | Scroll up and down, and use the navigation on a desktop and a phone | Try it with a mouse, keyboard and touch |
| 4 | Sunrise, sunset, reversal in mid-movement, reload | Approve the landscape and the sunrise |
| 5 | Review results and the content table, fully approved | Approve every row |
| 6 | The public address | Decide to publish |

### Dependencies worth knowing

- Item 03 needs `public/resume.pdf`. If it is missing, continue with labeled placeholders. Item 16 stays blocked until it arrives.
- Item 05 blocks every later layout item, because it decides which element scrolls.
- Item 10 needs items 07 to 09, because tracking depends on real section heights.
- Item 12 needs item 11. Item 13 needs only item 04, so it can move earlier if item 11 waits for artwork.
- Official GitHub and LinkedIn marks are needed for item 06. Text links are the fallback.
- Project thumbnails are needed for item 16, not for item 08.
- Item 17 needs the owner's Vercel account and the production address.

### Suggested split for one developer

| Session type | Focus |
|---|---|
| Short session, an hour or less | One content entry, one review point, or one small fix |
| Longer session | One numbered item, from start to Definition of Done |
| Owner only | Résumé file, project facts, links, images, approvals and Vercel access |

---

## Phase 0: Foundation and Content Intake

### 01 Project scaffold

**Depends on:** approval of these context files.

**Layout:** a plain page that says "Portfolio".

**Work:**
- Scaffold Next.js in a temporary folder and copy it in, as described in `library-docs.md`. Keep `AGENTS.md`, `design.md`, `context/` and `public/resume.pdf`.
- Install the pinned versions and remove scaffold extras: sample images, `cacheComponents`, `partialPrefetching`.
- Apply the `next.config.ts` and `tsconfig.json` settings.
- Record the installed versions in `progress-tracker.md`.

**Done when:** `npm run dev` shows the page, `npm run build` reports `/` as static, and `AGENTS.md` still contains the project's own rules.

---

### 02 Tooling and checks

**Depends on:** 01.

**Work:**
- Biome, Vitest and Playwright, with the configuration from `library-docs.md`.
- The scripts listed in `code-standards.md`.
- `scripts/check-content.ts`: finds `[PLACEHOLDER: `, and checks that the résumé and listed thumbnails exist.
- One sample unit test and one sample browser test.

**Done when:** `typecheck`, `lint`, `test`, `build` and `test:e2e` pass. `check:content` fails and lists the remaining placeholders, as expected at this stage.

---

### 03 Content intake from the résumé

**Depends on:** 01, and `public/resume.pdf`.

**Content:**
- Read the résumé and the owner's additions in `src/content/owner-notes.md`. Draft `site.ts`, `profile.ts`, `about.ts`, `experience.ts` and `projects.ts`.
- Keep the résumé's facts, dates and numbers exactly. Shorten the wording only where needed.
- Mark anything missing from both sources as a placeholder. Typical gaps are the problem and result of a project, the personal contribution to team work, image files and link addresses.
- Fill the Content Status table in `progress-tracker.md`, and list the questions for the owner.

**Done when:** all content files pass type checking, every fact comes from the résumé or the owner, and the owner has the list of questions.

---

## Phase 1: Design Foundation

### 04 Tokens, font and base styles

**Depends on:** 01.

**Layout:**
- `tokens.css` and `globals.css` exactly as in `ui-tokens.md`.
- Inter as a variable font.
- A temporary sample of every text style, color and button, removed at the end of item 05.

**Done when:** both themes show the right colors when `data-theme` is changed by hand, default Tailwind classes produce nothing, and weights 550, 650 and 730 are visibly different.

---

### 05 Layout shell

**Depends on:** 04.

**Layout:**
- `PortfolioShell`, `ProfilePanel`, `ReadingColumn` and `SkipLink`, with plain blocks in place of content.
- Split and stacked layouts, including the short desktop range.
- One scroll area across the window in the split layout, with the profile column pinned inside it.
- Measure the profile again with the drafted name and introduction. Adjust the derived values in `ui-tokens.md` if the landscape space is too small.

**Done when:** AC-01 and AC-02 pass with placeholder blocks, and at least 140px of height remains for the landscape at 1366 × 650.

---

## Phase 2: Content Sections

### 06 Profile introduction, actions and contact links

**Depends on:** 03 and 05.

**Layout:** `ProfileIntro`, `ProfileActions`, `ActionLink`, `SocialLinks`, `BrandMark`.

**Content:** verified links only.

**Done when:** AC-09 passes. Both buttons keep their labels at 320px. Contact links have names, focus rings and 44px targets.

---

### 07 About and Experience

**Depends on:** 05, and drafted content from 03.

**Layout:** `SectionHeading`, `AboutSection`, `ExperienceSection`, `ExperienceEntry`, `TechTagList`.

**Done when:** roles appear newest first, a missing outcome leaves no gap, and dates move above titles at 535px.

---

### 08 Projects with expandable details

**Depends on:** 07.

**Layout:** `ProjectsSection`, `ProjectEntry`, neutral thumbnail blocks, demo and repository links.

**Behavior:** the disclosure button.

**Done when:** the interaction part of AC-13 passes. Projects without links show no empty space or dead link. Thumbnails reserve their space.

---

## Phase 3: Navigation and Scrolling

### 09 Section navigation and Back to top

**Depends on:** 05, 07 and 08.

**Layout:** `SectionNav` in both layouts, sticky in the stacked layout. `BackToTop`.

**Behavior:** native anchors, smooth scrolling and scroll margins.

**Done when:** AC-05 passes. Links also work with JavaScript turned off.

---

### 10 Active section tracking

**Depends on:** 09.

**Behavior:** `getActiveSection`, `useScrollSurface`, `useActiveSection`, with unit tests written first.

**Done when:** AC-03 and AC-04 pass in both layouts, and the highlight stays correct after a resize across 700px and after opening a project.

---

## Phase 4: Landscape and Theme

### 11 Mountain landscape

**Depends on:** 05.

**Layout:**
- `MountainScene`: five ridges, contour lines, three birds and both sun discs, in both themes.
- The stacked band, mirrored.
- A soft or extended left edge on windows wider than 1200px.

**Done when:** in dark mode the sun is partly hidden and still recognizable, nothing overlaps the contact links or the name at any size in AC-02 and AC-10, and the owner approves the artwork.

---

### 12 Sun theme control

**Depends on:** 11.

**Behavior:** `SunToggle`, `useTheme`, `lib/theme.ts` and the theme script in `<head>`.

**Done when:** AC-06, AC-07 and AC-08 pass.

---

### 13 Spotlight and reduced motion

**Depends on:** 04. Finish after 12, so all motion exists.

**Behavior:** `Spotlight`, and a review of every transition with reduced motion on.

**Done when:** AC-11 and AC-12 pass.

---

## Phase 5: Quality and Content Approval

### 14 Metadata, social preview and icons

**Depends on:** 03.

**Work:** page title, description, canonical address, Open Graph fields, preview image, icon, robots, sitemap and the not-found page.

**Done when:** the page source shows the right values from `site.ts`, and P-02 appears for an unknown address.

---

### 15 Accessibility, browser and device review

**Depends on:** 06 to 13.

**Work:**
- Automated accessibility checks in both themes and both layouts.
- Keyboard-only use, 200% zoom and larger browser text.
- Chromium, Firefox and Safari. One real phone, including the résumé download.
- Performance budgets on the production build.

**Done when:** AC-10, AC-14 and the technical part of AC-16 pass, and the results are in the QA log of `progress-tracker.md`.

---

### 16 Content approval

**Depends on:** 03, 06 to 08, the résumé and real thumbnails.

**Content:** the owner reviews every line, date, number, image and link on the page. The owner also checks the résumé PDF for details that should not be public.

**Done when:** AC-15 passes and `npm run check:content` succeeds.

---

## Phase 6: Release

### 17 Vercel deployment

**Depends on:** 14 to 16, and the owner's Vercel account.

**Work:** connect the repository, set the production address in `site.ts`, confirm that previews are not indexed, and review a preview deployment.

**Done when:** the preview passes the browser tests, and the owner agrees to publish.

---

### 18 Release check

**Depends on:** 17.

**Work:** on the public address, check the page, résumé download, every external link, saved theme, social preview and HTTPS, on a desktop and a phone.

**Done when:** all criteria from AC-01 to AC-16 are recorded as passed, with a date.

---

## After the First Release (Phases 7 to 8)

Ideas, not commitments. Each one needs the owner's decision and a scope change in `project-overview.md` first.

### Phase 7: Content upkeep

- Replace the résumé and update matching entries.
- Add or retire projects.
- Check external links from time to time.

### Phase 8: Optional improvements

- Item 19, requested by the owner on 2026-12-25: an entrance animation, the label "Resume", GitHub and LinkedIn marks, a hover focus on projects, and project details in a dialog. **Done when:** the updated AC-09 and AC-13 pass in all three browsers and the performance budgets hold.
- A custom domain.
- Privacy-friendly visit counts.
- A separate page for one detailed project.

**Release gates before the first publication:**
- [ ] `npm run check:content` succeeds.
- [ ] Every row in the Content Status table is `approved`.
- [ ] The owner has read the public résumé PDF and accepts everything in it.
- [ ] AC-01 to AC-16 are recorded as passed.
- [ ] No sample identity, project, metric or image from a mockup remains.
- [ ] The owner has approved publication.

---

## Feature Count

| Phases | Items |
|---|---|
| First release (0 to 6) | 18 items |
| After the first release (7 to 8) | Not numbered yet |
