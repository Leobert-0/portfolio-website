# Progress Tracker

Update this file after every completed build-plan item. Anyone reading it should immediately know what is done, what is in progress, what is next, which content is missing, which decisions were made, and which questions are open.

---

## Current Status

**Phase:** 6, release.
**Last completed:** Item 18, release check (25 December 2026).
**In progress:** Item 19, the owner's first round of feedback, on `feat/19-motion-and-project-dialog`.
**Next:** The owner merges item 19. Repeat the live checks afterwards.
**Blocked:** Nothing.
**Build target:** First public release (Phases 0 to 6)

Review the [profile](../src/content/profile.ts), [About](../src/content/about.ts), [experience](../src/content/experience.ts), [projects](../src/content/projects.ts) and [site metadata](../src/content/site.ts) in source form. The [GitHub repository](https://github.com/Leobert-0/portfolio-website) holds the source. The site is live at [leobertjaspe.vercel.app](https://leobertjaspe.vercel.app).

---

## How to Update

After finishing an item:

1. Tick the item below, and add the date and the commit or pull request: `- [x] 04 Tokens, font and base styles (YYYY-MM-DD, #3)`.
2. Update Current Status.
3. Update Content Status if any text, file or link changed.
4. Add decisions to Decisions Made During Build, with date, reason and the files you changed.
5. Add workarounds, surprises and deviations to Notes.
6. After a browser or device check, add a row to the Browser and Device QA Log.

Tick an item only when it meets the Definition of Done in `code-standards.md`.

---

## Pinned Versions

Checked the direct dependencies against `package.json`, `package-lock.json` and installed package manifests on 24 December 2026.

| Package | Pinned | Notes |
|---|---|---|
| node | 24.11.1 | Recorded in `.nvmrc`. npm 11.6.2 |
| next | 16.5.3 | Item 01 |
| react, react-dom | 19.3.1 | Item 01 |
| typescript | 5.9.3 | Item 01 |
| tailwindcss, @tailwindcss/turbopack | 4.3.5 | Item 01, same version for both |
| lucide-react | 1.96.0 | Item 01 |
| @types/node, @types/react, @types/react-dom | 24.19.5, 19.3.4, 19.3.0 | Item 01 |
| @biomejs/biome | 2.6.12 | Configured in item 02 |
| vitest | 5.1.2 | Item 02 |
| @playwright/test, @axe-core/playwright | 1.66.1, 4.14.1 | Item 02 |

---

## Progress

### Phase 0: Foundation and Content Intake

- [x] 01 Project scaffold (2026-12-24, initial commit)
- [x] 02 Tooling and checks (2026-12-24, initial commit)
- [x] 03 Content intake from the résumé (2026-12-24, initial commit)

### Phase 1: Design Foundation

- [x] 04 Tokens, font and base styles (2026-12-24, initial commit)
- [x] 05 Layout shell (2026-12-24, initial commit)

### Phase 2: Content Sections

- [x] 06 Profile introduction, actions and contact links (2026-12-24, [feat/06-profile-actions-and-contact-links](https://github.com/Leobert-0/portfolio-website/tree/feat/06-profile-actions-and-contact-links))
- [x] 07 About and Experience (2026-12-24, `46edd81` on `feat/07-about-and-experience`)
- [x] 08 Projects with expandable details (2026-12-24, `4eb9635` on `feat/08-expandable-projects`)

### Phase 3: Navigation and Scrolling

- [x] 09 Section navigation and Back to top (2026-12-24, `093cb07` on `feat/09-section-navigation`)
- [x] 10 Active section tracking (2026-12-24, `8166822` on `feat/10-active-section-tracking`)

### Phase 4: Landscape and Theme

- [x] 11 Mountain landscape (2026-12-24, `8e3a247` on `feat/11-mountain-landscape`)
- [x] 12 Sun theme control (2026-12-24, `feat/12-sun-theme-control`)
- [x] 13 Spotlight and reduced motion (2026-12-24, `feat/13-spotlight-and-reduced-motion`)

### Phase 5: Quality and Content Approval

- [x] 14 Metadata, social preview and icons (2026-12-24, `feat/14-metadata-and-social-preview`)
- [x] 15 Accessibility, browser and device review (2026-12-25, `feat/15-accessibility-browser-and-device-review`)
- [x] 16 Content approval (2026-12-25, `content/16-content-approval`)

### Phase 6: Release

- [x] 17 Vercel deployment (2026-12-25, `feat/17-vercel-deployment`)
- [x] 18 Release check (2026-12-25, `docs/18-release-check`)

### After the First Release (Phases 7 to 8)

- [ ] Phase 7: Content upkeep
- [ ] Phase 8: Optional improvements
  - [ ] 19 Entrance, brand marks, project focus and dialog (`feat/19-motion-and-project-dialog`)

---

## Content Status

One row per content item. Status values: `missing`, `placeholder`, `drafted`, `approved`. Project rows refer to the copy. Screenshots and alt text are tracked separately.

| Content | File | Status | Required | Notes |
|---|---|---|---|---|
| Résumé PDF | `public/resume.pdf` | approved | Yes | Owner approved the file and its three new lines on 2026-12-25 |
| Résumé download name | `src/content/profile.ts` | approved | Yes | Owner chose `Leobert-resume`. Verified the saved name `Leobert-resume.pdf` |
| Name | `src/content/profile.ts` | approved | Yes | Owner chose “Leobert Jaspe” for the page on 2026-12-25. The résumé keeps the full name |
| Professional title | `src/content/profile.ts` | approved | Yes | Role from the résumé headline |
| Introduction | `src/content/profile.ts` | approved | Yes | Owner approved the page text on 2026-12-25 |
| GitHub link | `src/content/profile.ts` | approved | No | Owner approved. Profile returned HTTP 200 |
| LinkedIn link | `src/content/profile.ts` | approved | No | Owner confirmed on 2026-12-25 that it works |
| Email address | `src/content/profile.ts` | approved | Yes | Owner approved. Matches the PDF mail link |
| About paragraphs | `src/content/about.ts` | approved | Yes | Three paragraphs based on the résumé and owner notes |
| Experience 1 · `setpoint-qa-engineer` | `src/content/experience.ts` | approved | Yes | Current role first. Year-only start |
| Experience 2 · `prime-philippines-qa-intern` | `src/content/experience.ts` | approved | Yes | Matching start and end years should display once |
| Project 1 · `health-radar` | `src/content/projects.ts` | approved | Yes | Owner confirmed the new wording on 2026-12-25: backend, API integrations, risk score and algorithm |
| Project 2 · `argonavis` | `src/content/projects.ts` | approved | Yes | Private company system. No link and no screenshot |
| Project 3 · `burial-dbms` | `src/content/projects.ts` | approved | Yes | Owner confirmed the new wording on 2026-12-25: in charge of plotting the clickable map |
| Project 4 · `atlag-drainage-monitoring` | `src/content/projects.ts` | approved | Yes | In progress. Repository opens |
| Project 5 · `rhodesian-sales-corp` | `src/content/projects.ts` | approved | Yes | From the owner notes. Live site opens |
| Project 6 · `ironcore-gym-management` | `src/content/projects.ts` | approved | Yes | Repository opens |
| Project 7 · `mirror-match` | `src/content/projects.ts` | approved | Yes | In development. Repository opens |
| Project thumbnails | `public/projects/` | approved | Yes | Owner approved six images on 2026-12-25. ArgoNavis is private and shows a lock |
| Thumbnail descriptions | `src/content/projects.ts` | approved | Yes | Owner approved them on 2026-12-25 and asked for the Rhodesian one to mention its statistics |
| Demo and repository links | `src/content/projects.ts` | approved | No | Owner approved four repositories and two demos on 2026-12-25. All opened that day |
| GitHub and LinkedIn marks | `public/brand/` | drafted | No | Official files from both brand pages. Owner reviews them with item 19 |
| Landscape artwork | `src/components/landscape/MountainScene.tsx` | approved | Yes | Owner approved the desktop and stacked artwork on 2026-12-24 |
| Page title and description | `src/content/site.ts` | approved | Yes | Owner approved the text on 2026-12-25 with the shorter name “Leobert Jaspe”. The title follows the same form |
| Production address | `src/content/site.ts` | approved | Yes | Owner supplied `https://leobertjaspe.vercel.app` on 2026-12-25 |
| Social preview image | `src/app/opengraph-image.png` | approved | Yes | 1200 × 630. Owner accepted it for now on 2026-12-25 |
| Site icon | `src/app/icon.svg` | approved | Yes | Owner accepted it for now on 2026-12-25. Sun and ridges checked at 16, 32 and 64 pixels |

---

## Decisions Made

The current decisions in short. Details are in the two tables below.

- One static page with Next.js, React, TypeScript and Tailwind CSS on Vercel. No backend.
- Sections are About, Experience and Projects, in that order.
- Dark mode first. The sun is the only theme control.
- The résumé and direct owner input are the sources for personal details. Nothing is invented.

## Decisions Made During Planning

"Brief" means the owner's written requirements.

| Date | Decision | Reason | Files |
|---|---|---|---|
| 2026-12-24 | `design.md` is the file titled "Developer portfolio design reference" | It matches the brief: Inter, deep navy and teal, and the interactive sun | AGENTS.md, ui-tokens.md |
| 2026-12-24 | `public/resume.pdf` is both the content source and the download | One file, so page and PDF cannot come from different versions | architecture.md |
| 2026-12-24 | Default static rendering on Vercel, without `output: "export"` | Keeps image optimization, and the page is static either way | architecture.md, library-docs.md |
| 2026-12-24 | npm, Biome, Vitest, and Playwright with axe | The brief leaves tooling open. This is a small set, used in development only | code-standards.md, library-docs.md |
| 2026-12-24 | Layout depends on the container width and window height, in CSS only. JavaScript asks CSS which element scrolls | One source for the thresholds. It also handles zoom | architecture.md, ui-tokens.md |
| 2026-12-24 | Added a short desktop range from 640 to 799px of window height | At the design's full sizes, a two-line name left no space for the sun at 1366 × 650 | ui-tokens.md |
| 2026-12-24 | Owner's decision: on desktop, scrolling works wherever the pointer is, including over the left column. The scroll area spans the window, and the profile column is pinned inside it | Otherwise the wheel does nothing over half of the page. This is native scrolling, so mouse, trackpad and touch all feel normal. It replaces the instruction in `design.md` that the right column itself is the scroll region. The right column is still the only part that moves, with one scrollbar | architecture.md, ui-rules.md, ui-tokens.md, code-standards.md, project-overview.md |
| 2026-12-24 | The stacked landscape has its own space at the top and never overlaps the name | Works for names of any length | ui-rules.md |
| 2026-12-24 | The sun button is a transparent layer above the artwork | A focus ring on the disc would be hidden behind a ridge | architecture.md, ui-rules.md |
| 2026-12-24 | The focus ring uses the title color | Teal is too faint against the light-mode ridges | ui-tokens.md |
| 2026-12-24 | GitHub and LinkedIn marks are official files in white or black, not tinted | Lucide 1.x has no brand icons, and both companies forbid recoloring. This replaces the quiet icon color in `design.md` for these two | library-docs.md, ui-rules.md |
| 2026-12-24 | No analytics, form, blog or extra pages in the first release | Not in the brief | project-overview.md |
| 2026-12-24 | Preserve year-only dates and display matching years once | The owner chose year precision for both roles | architecture.md, ui-rules.md, public/resume.pdf |
| 2026-12-24 | Use the owner's additional project, project order, interests and publication preferences alongside the résumé | The résumé alone does not include all requested content | src/content/owner-notes.md, build-plan.md |

## Decisions Made During Build

| Date | Decision | Reason | Files |
|---|---|---|---|
| 2026-12-24 | Disable only Biome's Markdown formatter | The installed version tried to rewrite the tables in the protected design reference and existing instructions | biome.json, library-docs.md |
| 2026-12-24 | Run production browser tests on loopback port 3100 | Reusing port 3000 could test the active development server | playwright.config.ts, library-docs.md |
| 2026-12-24 | Use the right two fifths of the medium stacked layout for the landscape and fit the desktop artwork slot to its remaining height | Keeps the drafted name clear of the artwork at 536px and above | ui-tokens.md, ProfilePanel.tsx, globals.css |
| 2026-12-24 | Allow one pixel at the sticky profile's bottom boundary | Rounding a fractional scroll height caused the profile to shift by up to half a pixel at the end in Chromium. The AC-01 tests now check that position | ui-tokens.md, ProfilePanel.tsx, desktop-scrolling.spec.ts |
| 2026-12-24 | Serve the original PDF with the download name `Leobert-resume.pdf` | The owner chose the filename. The source stays at `public/resume.pdf` | profile.ts, ProfileActions.tsx, ActionLink.tsx, profile-actions.spec.ts |
| 2026-12-24 | Use the documented GitHub text fallback and a Mail icon | Official marks were unavailable. Only the two verified links appear | ProfilePanel.tsx, SocialLinks.tsx, BrandMark.tsx, ui-registry.md |
| 2026-12-24 | Preserve the supplied date precision and show matching years once | Both roles have year-only dates. Missing outcomes take no space | formatExperienceDates.ts, ExperienceEntry.tsx, ExperienceSection.tsx |
| 2026-12-24 | Pass server-rendered tags into each disclosure and reserve neutral thumbnail space | Keeps the tag list on the server and placeholder descriptions out of the page | ProjectsSection.tsx, ProjectEntry.tsx |
| 2026-12-24 | Use a native top anchor inside the scrolling grid and measure wrapped navigation for `scroll-mt-nav-clearance` | The pinned header cannot serve as a reliable target. The derived clearance keeps headings below a wrapped row | PortfolioShell.tsx, SectionNav.tsx, BackToTop.tsx, tokens.css, ui-tokens.md |
| 2026-12-24 | Share one observer and one frame per measurement across navigation, reading column and sections | Wrapping, resizing and disclosure changes can all move the reading line or change the end of the scroll area | useScrollSurface.ts, useActiveSection.ts, activeSection.ts, SectionNav.tsx |
| 2026-12-24 | Soften the outer edge by the available margin up to 16% of the scene and fade the stacked band below 63% | Blends the ridges into the page on wide windows and keeps the mirrored band clear of the name | MountainScene.tsx, globals.css, ui-tokens.md |
| 2026-12-24 | Keep the button above the SVG and share its coordinates with the disc. Use the 32px spacing token for the halo blur | The focus ring stays visible across the ridges and CSS reverses the moving target and artwork together | MountainScene.tsx, SunToggle.tsx, globals.css, ui-tokens.md |
| 2026-12-24 | Reset the fixed spotlight when motion or pointer preferences change | Stops tracking and restores the resting position without a reload | PortfolioShell.tsx, Spotlight.tsx, globals.css |
| 2026-12-24 | Defer the production address to item 17 at the owner’s request. Export the canonical link and Open Graph metadata from the home page | Next.js applies the local file after layout metadata. Page overrides prevent localhost sharing links and keep the canonical off the 404 | layout.tsx, page.tsx, siteUrl.ts, not-found.tsx, robots.ts, sitemap.ts, library-docs.md |
| 2026-12-25 | Transition one registered number, `--sun-rise`, instead of `left` and `top` | Firefox resolves container values in a second pass, so the sun traveled about 115px on every page load | tokens.css, globals.css, architecture.md, ui-tokens.md |
| 2026-12-25 | Write the window height thresholds as 40rem and 50rem | Equal to 640px and 800px at the default text size. With 32px browser text, the contact links were cut off below the pinned profile | tokens.css, globals.css, ui-tokens.md, ui-rules.md |
| 2026-12-25 | Give links and buttons a scroll margin, add 6px above the stacked contact links and draw the scroll area's ring inside the window | The sticky row could cover a focused control, and Firefox makes the scroll area a Tab stop | globals.css, SocialLinks.tsx, ui-tokens.md |
| 2026-12-25 | Restore focus on a section link without reading `event.detail` | Firefox reports 1 for Enter, so keyboard focus was lost there | SectionNav.tsx, library-docs.md |
| 2026-12-25 | Run every browser test in Chromium, Firefox and WebKit | Item 15 asks for all three, and two of the defects appeared only in Firefox | playwright.config.ts, library-docs.md |
| 2026-12-25 | Draft six thumbnails from public sources: the live Health Radar and Rhodesian sites, the owner's Atlag and Mirror Match repositories, and IronCore and Burial-DBMS run locally with their own sample data | Real screenshots without private data. The owner still approves each one | public/projects/, projects.ts |
| 2026-12-25 | Render thumbnails on the server with `ProjectThumbnail`. A project marked `private` shows a lock instead of an image | The owner confirmed that ArgoNavis is exclusive to the company | ProjectThumbnail.tsx, ProjectsSection.tsx, ProjectEntry.tsx |
| 2026-12-25 | Send the résumé's download name in a `Content-Disposition` header | On Vercel, the download was saved as `resume.pdf`, because its own header overrides the `download` attribute | next.config.ts, profile-actions.spec.ts, architecture.md, library-docs.md |
| 2026-12-25 | Show project details in a native dialog instead of expanding inline | The owner asked for it. This replaces the inline expansion in `design.md` | ProjectEntry.tsx, ProjectDialog.tsx, globals.css, project-overview.md, ui-rules.md |
| 2026-12-25 | Animate the content once on load with CSS only, starting at 30% opacity | The owner found the static page a weak first impression. Fully hidden text raised the Largest Contentful Paint from 0.9 to 2.9 seconds | globals.css, tokens.css, ui-rules.md |
| 2026-12-25 | Label the PDF link “Resume” without accents or “Download” | The owner prefers it. The icon still shows that it downloads | ProfileActions.tsx, ui-rules.md |
| 2026-12-25 | Use the official white GitHub and LinkedIn files as masks | One file serves both themes, and the marks stay pure white or black | BrandMark.tsx, public/brand/ |
| 2026-12-25 | Soften the other projects while the pointer is on one | The owner asked for a stronger focus. It is limited to a mouse or trackpad | globals.css, ui-rules.md |

---

## Open Questions

Resolved in item 09. The Buttons paragraph of `ui-rules.md` mentions a button for Back to top. Its own Back to top section and `design.md` specify a link. A native link to the top of the scrolling grid also works without JavaScript.

| # | Question | Owner | Needed by |
|---|---|---|---|

---

## Owner Review List

Text that is drafted but not approved. List the file and entry here, and remove it after approval.

- Nothing is waiting.

---

## Browser and Device QA Log

| Date | Browser or device | Version | Item | Window size | Theme and motion | Result and notes |
|---|---|---|---|---|---|---|
| 2026-12-25 | Chromium on Windows | 161.0.8219.4 | 15 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced motion | Reviewed screenshots at all six sizes. Axe, contrast under the spotlight, every Tab stop, 200% and 400% zoom, and 20, 24 and 32px browser text passed |
| 2026-12-25 | Firefox on Windows | 162.0.1 | 15 | Sizes in the browser tests | Both themes, default and reduced motion | The same checks passed, except touch drags, which need Chromium. Firefox does not scroll to a control that is partly in view. At least 66% of each focused control stayed visible in 54 combinations of width and height |
| 2026-12-25 | WebKit on Windows (Playwright) | 27.2 | 15 | Sizes in the browser tests | Both themes, default and reduced motion | Axe, contrast, zoom and behavior passed. Skipped here: Tab order, browser text size and touch drags. This is Safari's engine, not Safari itself |
| 2026-12-25 | Chrome on Windows, Lighthouse 13.9.1 mobile profile | 159.0.8154.113 | 15 | Mobile emulation | Default | Three runs: performance 99, accessibility, best practices and SEO 100. LCP 0.76 s, CLS 0, no third-party requests. The slowest of 36 recorded interaction events took 80 ms with a 4× slower processor, in Chromium 161 |
| 2026-12-25 | Chromium, Firefox and WebKit on Windows, local build | 161.0.8219.4, 162.0.1, 27.2 | 19 | Sizes in the browser tests | Both themes, default and reduced motion | After the slower entrance: Chromium passed 86 tests, Firefox 85 with one skipped, WebKit 61 with 25 skipped. Lighthouse mobile, three runs: 100 in every category, LCP 0.9 s. Reviewed the entrance frames in Chromium at 1440 dark and 390 light |
| 2026-12-25 | Chromium, Firefox and WebKit on Windows, local build | 161.0.8219.4, 162.0.1, 27.2 | 19 | Sizes in the browser tests | Both themes, default and reduced motion | Chromium passed 86 tests, Firefox 85 with one skipped, WebKit 61 with 25 skipped. Lighthouse mobile, three runs: 100 in every category, LCP 0.9 s, CLS 0. Reviewed the entrance, project focus and dialog in screenshots |
| 2026-12-25 | Chromium, Firefox and WebKit on Windows, public address | 161.0.8219.4, 162.0.1, 27.2 | 18 | Sizes in the browser tests | Both themes, default and reduced motion | Chromium passed 79 tests, Firefox 78 with one skipped, WebKit 54 with 25 skipped. No console messages, failed requests or third-party hosts. HTTPS, saved theme, `Leobert-resume.pdf`, link preview data and all seven external links passed |
| 2026-12-25 | Chrome on Windows, Lighthouse mobile profile, public address | 159 | 18 | Mobile emulation | Default | Three runs: performance 99, 99 and 100. Accessibility, best practices and SEO 100. LCP 0.9 s, CLS 0, blocking time 90 to 110 ms |
| 2026-12-25 | Owner's phone, model and browser not stated | | 15, 18 | | | Owner tested the public address and reported that scrolling, the section row, the sun, project details and the résumé download work |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 14 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced motion | Verified P-02 with a 404 status, saved theme, visible focus and keyboard navigation home. Axe passed. No unexpected console errors. Checked the tab icon, social image dimensions and metadata without JavaScript |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 13 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, default and reduced motion | AC-11 and AC-12 passed. Checked pointer tracking, selection, scrolling, clicks, simulated touch, preference changes, navigation and chevrons. Axe and console checks passed |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 12 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, default and reduced motion | AC-06 to AC-08 passed. Verified click, tap, Enter, Space, reversal, saved light before rendering, blocked storage, focus, expansion and reading state. No separation between the button and disc wrapper during a full rise at 390px and 1440px. Axe and console checks passed |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 11 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced motion | Reviewed both layouts. Axe and browser console checks passed. The AC-02 and AC-10 geometry checks covered 110 combinations of theme, width and height, including actual sun coverage by the far ridge. Interaction follows in item 12 |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 10 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced and default motion | AC-03, AC-04 and the tracking part of AC-13 passed. Verified both scroll directions, the two-pixel boundary, direct fragments, a 699px to 700px round trip and project expansion. Axe and browser console checks passed |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 09 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced and default motion | AC-05 passed with and without JavaScript. Verified Enter focus, wrapped navigation at 320px, touch navigation and Back to top. Axe and console checks passed |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 08 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced and default motion | AC-13 disclosure interactions passed for all seven projects by click, simulated touch, Enter and Space at 320px and 1440px. Multiple panels stayed open. Checked expanded layouts, axe and browser console at all six sizes |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 07 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced motion for visual review | Both roles appeared in order with a 12px gap before tags. Dates moved above titles at 535px with a 5px gap. Axe and browser console checks passed |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 06 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes, reduced motion for visual and focus checks, default motion for downloads | AC-09 passed by click, Enter and simulated tap. File bytes and filename matched. Hover, keyboard focus, 44px targets, axe and browser console passed at all six sizes. Both labels fit at 320px and wrap with larger text. The laptop landscape slot remains 184px tall |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 05 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both themes with reduced motion, default motion for scrolling tests | AC-01 and AC-02 passed. Wheel and simulated touch worked across the window. All 33 width and height combinations had one scroll surface and no horizontal overflow. Skip link, End key and axe passed at the six review sizes in both themes |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 04 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Dark and light, reduced motion for snapshots | Both palettes matched. All 11 text styles used Inter. Weights 550, 650 and 730 rendered distinctly. Sample buttons, gradients and colors reviewed. Default palette, type, radius and breakpoint probes produced no CSS |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 03 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both theme attributes, unstyled | Scaffold unchanged. No overflow or console errors. Separate default viewport axe scan passed |
| 2026-12-24 | Chromium on Windows | 161.0.8219.4 | 02 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both theme attributes, unstyled | No overflow or console errors. PDF matched. Separate default viewport axe scan passed |
| 2026-12-24 | Chromium on Windows | 159.0.8154.6 | 01 | 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844, 320 × 640 | Both theme attributes, no theme styles or motion yet | Dev server showed the heading. Production showed one heading with no horizontal overflow, console warnings or errors at all sizes. Served PDF matched the file byte for byte |

---

## Notes

- 2026-12-25: The owner approved the sharing image description, which closed items 16 and 18. AC-01 to AC-16 passed on the public address that day, with the wording used before item 19. The owner then asked for a slower, more dramatic entrance.
- 2026-12-25: Item 17 is merged and live. The preview needs a Vercel login, so its browser tests ran on the public address after the merge instead, and all passed. The résumé now saves as `Leobert-resume.pdf` there.
- 2026-12-25: The page now says “Leobert Jaspe”, on one line at all six window sizes in the checks. Chromium passed 79 tests, Firefox 78 with one skipped, and WebKit 54 with 25 skipped. Type checking, lint, nine unit tests, the content check and the static build passed.
- 2026-12-25: Item 17. The owner connected Vercel, and `main` is live at the production address. The content check passes. The branch preview needs a Vercel login and sends `X-Robots-Tag: noindex`, so the browser tests could not open it. They ran against the public address instead. Everything passed there except the title and metadata tests, which need this branch, and the résumé file name, which is fixed here. On the local production build of this branch, Chromium passed 79 tests, Firefox 78 with one skipped, and WebKit 54 with 25 skipped. One WebKit spotlight test failed first, because it moved the mouse before the script started. The test now waits. After the merge, repeat the tests on the public address and check that the saved file is `Leobert-resume.pdf`.
- 2026-12-25: The owner answered the item 16 questions. Three résumé lines were replaced in the PDF. A pixel comparison found changes only at those lines, all seven links kept their destinations, and the text extracts in the right order. The content check reports only the production URL. The suite now has 78 tests per browser: Chromium passed 78, Firefox 77 with one skipped, WebKit 53 with 25 skipped. Type checking, lint, nine unit tests and the static build passed.
- 2026-12-25: Item 16 is prepared and waits for the owner. The page text was compared with the résumé and the owner notes, and all seven public links opened. Six thumbnails and descriptions are drafted, each delivered at 25 KB or less. The content check now reports three open items: the ArgoNavis image, its description and the production URL. One WebKit run of the AC-03 test at 1440px failed once. It did not fail again in 219 further attempts, or with fonts, images, scripts and styles delayed. Record a trace if it returns.

- 2026-12-25: Item 15, automated part. AC-10 and AC-14 passed in the browser tests, and the technical part of AC-16 passed. Type checking, lint, nine unit tests and the static build passed. The suite has 63 tests per browser. In the last full run, Firefox passed 62 with one skipped, WebKit passed 53 with ten skipped, and Chromium passed 62 of 63. The failure was a timing assumption in the spotlight test. After the correction, that file passed ten times in a row in all three browsers. The JavaScript file with the project's components is 4.2 KB gzipped and the PDF is 77 KB. Thumbnail sizes can be measured once the images exist. The same 15 content checks remain open.

- 2026-12-24: Item 14 passed type checking, lint, nine unit tests, 41 browser tests and the static build. Next.js warns about metadataBase until deployment. Checked that the generated pages omit localhost links. A separate build with a test origin verified the canonical, absolute social image and alt text, robots reference and one-entry sitemap. The same 15 content checks remain open.

- 2026-12-24: Item 13 passed type checking, lint, nine unit tests, 38 browser tests and the static build. Chromium delivers media query changes during rendering, so the test waits one frame before moving the pointer again.

- 2026-12-24: Item 12 passed type checking, lint, nine unit tests, 33 browser tests and the static production build. The sun moved for 1250ms, the gradient blended for 1000ms and page colors changed over 850ms. Reloading a saved light preference caused no startup animation.

- 2026-12-24: Item 11 passed type checking, lint, eight unit tests, 26 browser tests and the static production build.

- 2026-12-24: Item 10 passed type checking, lint, eight unit tests, 25 browser tests and the static build. Smooth navigation at 390px and 1440px selected About, Experience, Projects and back in reverse order. The 15 outstanding content checks remain unchanged.

- 2026-12-24: Item 09 passed type checking, lint, four unit tests, 20 browser tests and the static build. About stays current until item 10.

- 2026-12-24: Item 08 passed type checking, lint, four unit tests, 16 browser tests and the static build. The content check still reports seven missing screenshots, seven missing descriptions and the production URL. The tracking part of AC-13 awaits item 10.

- 2026-12-24: Item 07 passed type checking, lint, four unit tests, 13 browser tests and the static build. Reviewed a temporary linked role with an outcome and no tags. Personal wording is unchanged.

- 2026-12-24: Item 06 passed type checking, lint, two unit tests, 11 browser tests and the static build. The Projects anchor worked in both layouts without JavaScript. The same 15 content checks remain open. Real phone verification is scheduled for item 15.

- 2026-12-24: Phase 1 checkpoint. The sample page was removed. The shell shows the drafted name, title and introduction. At 1366 × 650, 184px remained for the landscape after the contact gap, above the 140px requirement. Recheck once the actual buttons and navigation are present. Type checking, lint, two unit tests, six browser tests and the static build passed. The same 15 content checks remain open.
- 2026-12-24: Phase 0 checkpoint. Type checking, lint, both unit tests, static production build and Playwright with axe passed. Verified the project order against the owner notes. The content check reports exactly 15 pending items (seven image files, seven descriptions and one production URL). The image paths reserve filenames for future use. Use neutral blocks until the files arrive.
- 2026-12-24: Type, lint, Vitest, static build and Playwright with axe passed for item 02. The content check correctly returned exit code 1 for five missing modules. The default Chromium download ran out of space, so only the new full browser was removed and `npx playwright install --only-shell --no-remove chromium` installed the matching headless browser. Existing browser versions were preserved.
- 2026-12-24: Item 01 used a temporary Next.js scaffold and preserved the résumé, owner notes and original instructions. Next.js appended its managed block. `npm run typecheck`, `npm run lint` and `npm run build` passed. The build listed `○ /`. Four one-off Node tests passed for configuration, dependency versions and instruction preservation. `npm run test` reported a missing script. Browser checks used the existing local Playwright installation.
- 2026-12-24: Removed the phone text and telephone link, centered the remaining contact line and checked the rendered PDF. Two PDF readers confirmed the removal. All seven remaining links kept their original destinations. The original file's embedded Content Credentials applied to the unedited document and were left out of the new PDF.
- 2026-12-24: Confirmed that `design.md` is titled "Developer portfolio design reference". Verified that the one-page PDF opens and its SHA-256 hash stayed the same after the move. The website content files have not been drafted.
- 2026-12-24: Some sections in the context files say "Not applicable". They are kept on purpose, so the files keep a stable structure and each exclusion is a recorded decision.
- 2026-12-24: The measurements marked "derived" and the technical patterns were tried in a disposable prototype, in Chromium only. The prototype was discarded. It does not count as progress on any item. The scope of those checks is listed at the end of `library-docs.md`.
