# Project Overview

Read this file before any product decision. It defines what the portfolio is, who it is for, what the page contains, how visitors move through it, and what is in and out of scope. If another context file contradicts this one, this file wins for product questions and `architecture.md` wins for technical questions.

---

## About the Project

A fast, responsive, single-page developer portfolio. It helps employers, recruiters and potential collaborators understand who the owner is, what they build, and what they personally contributed to each project.

| Role | Name | Background |
|---|---|---|
| Owner and maintainer | `[PLACEHOLDER: full name, from the résumé]` | `[PLACEHOLDER: professional title, from the résumé]` |

The page has three parts.

1. **Profile column.** Name, professional title, a short introduction, two action buttons, section navigation and contact links.
2. **Reading column.** About, Experience and Projects, always in that order.
3. **Interactive landscape.** A layered mountain illustration at the bottom left. Its sun is the theme control: it rises to switch the page to daylight and sets to return it to night.

**Where personal details come from.** The owner's résumé, saved at `public/resume.pdf`, is the source for names, dates, roles, organizations, skills and claims. The same file is what visitors download. Until it is added and read, every personal detail in the project is a labeled placeholder.

### Current build target

**Context files only.** This phase customizes the Markdown context files. No website code exists yet, and nothing has been scaffolded or deployed. Implementation starts at item 01 in `build-plan.md`, after the owner approves these files.

---

## The Problem It Solves

A recruiter usually gives a portfolio very little time. Many portfolios spend that time on introductions, animations or long lists of tools, and leave the important question unanswered: what did this person actually do?

- Visitors should learn the owner's name, title and focus without scrolling.
- The strongest work and a contact route should be reachable in one or two actions.
- Each project should separate the problem, the owner's contribution and the result, so shared work is described honestly.
- The résumé should download in one action, with no sign-in, form or preview screen.

### Why a website instead of only a résumé

The résumé stays available as a download. The page answers what a PDF usually cannot.

| Visitor's question | What a résumé PDF gives | What the page adds |
|---|---|---|
| Who is this? | Name and title in small type | Name and title as the strongest element, next to a one-sentence purpose |
| What do they build? | One line per project | Thumbnail, problem, contribution, result and tools |
| What did they do themselves? | Often unclear for team work | A separate "My contribution" part in every project |
| Can I see it? | A printed URL at best | Live demo and repository links, when they exist |
| How do I reach them? | An email address | Direct email, GitHub and LinkedIn links |
| Is their front-end work careful? | No evidence | The page itself, including keyboard, touch and reduced-motion behavior |

---

## Users and Roles

There are no accounts and no permissions. The roles below describe goals.

| Role | Who | Where they work | What they do on the page |
|---|---|---|---|
| **Recruiter** | Sourcer, recruiter or HR staff | Often on a laptop with many tabs open, or on a phone | Checks title, recent roles and dates, then downloads the résumé |
| **Hiring manager or engineer** | Technical interviewer or team lead | Laptop or desktop | Reads projects, expands details, opens demos and repositories |
| **Collaborator** | Potential client, founder or open-source contributor | Any device | Reads About and Projects, then sends an email or opens GitHub |
| **Owner** | The developer in the portfolio | Code editor and Git | Maintains content through project files, never through the page |

### Visitor modes

Every visitor sees the same content. The only modes are visual.

- **Dark mode.** The default on a first visit, whatever the operating system preference is.
- **Light mode.** Chosen with the sun and remembered on later visits.

### Visitor-facing screens

Every screen is visitor-facing; there is no separate staff view. Every control must work with a mouse, a keyboard and touch.

---

## The Content Model

Visitors judge the owner's work from what the page says. This section defines that content and the rules that keep it honest.

### Visits

A visit is one page load with no sign-in. Nothing about the visit is recorded, except the visitor's own theme choice in their own browser.

| Visit type | Purpose | Who | Typical path |
|---|---|---|---|
| **Quick check** | Decide whether to keep reading | Recruiter | Profile, first Experience entry, résumé download |
| **Work review** | Judge depth and contribution | Hiring manager or engineer | View my work, one or two expanded projects, a repository |
| **Contact** | Start a conversation | Collaborator | About, one project, email |
| **Return visit** | Find something seen before | Anyone | Section navigation, with the saved theme already applied |

### Core content set

The fixed content set. The order never changes, and navigation never reorders or hides it.

| # | Section | Anchor | Required content | Source |
|---|---|---|---|---|
| 0 | Profile | None | Name, professional title, two- to three-line introduction, two buttons, navigation, verified contact links | Résumé, then owner approval |
| 1 | About | `#about` | Two or three short first-person paragraphs: background, interests, the problems the owner likes solving, one personal detail | Résumé plus owner input |
| 2 | Experience | `#experience` | Roles in reverse chronological order with dates, organization, contribution, outcome and technology tags | Résumé |
| 3 | Projects | `#projects` | Selected work with thumbnail, problem, contribution, result and tools; demo and repository links only when they exist | Résumé plus owner input |

### Content states

Every content item has one of these states. They are tracked in `progress-tracker.md` and never shown to visitors.

| State | Meaning | Allowed in production |
|---|---|---|
| `missing` | Nothing usable has been supplied | No. Required items block release; optional items are left out |
| `placeholder` | Labeled `[PLACEHOLDER: ...]` text or a neutral placeholder image | No |
| `drafted` | Written from the résumé or owner notes, not yet checked by the owner | No |
| `approved` | The owner confirmed the wording, dates, numbers and links | Yes |

### Evidence tiers for claims (editing only)

These tiers guide writing and review. They are not displayed.

| Tier | Label | Rule |
|---|---|---|
| 1 | Verifiable | Backed by a public link, repository, publication or certificate. Link it when the owner approves. |
| 2 | Owner-stated | Appears in the résumé or was stated by the owner. Use it as stated, without rounding up or strengthening it. |
| 3 | Unsupported | Found in a mockup, guessed, or inferred from other facts. Never publish it. |

### Résumé baseline and change detection

The approved résumé is the baseline. When the owner replaces `public/resume.pdf`, compare the new file with `src/content/` and update both in the same change, so the page and the download never disagree.

---

## Pages

### Public website (`src/app`)

One responsive page covers phones, tablets and desktops.

| ID | Route | Screen | Who | Purpose |
|---|---|---|---|---|
| P-01 | `/` | Portfolio | All visitors | The whole portfolio: profile, About, Experience, Projects |
| P-02 | Any unknown route | Not found | Visitors with a wrong link | A short message and a link back to `/` |

The regions of P-01 use the IDs R-01 to R-10, specified in `ui-rules.md` under Screen Specifications.

### Admin console

Not applicable: the portfolio is read-only. There is no private console, dashboard or content editor. The owner edits files in the repository.

### API

Not applicable: there is no custom backend, database or API route.

---

## Navigation

### Mobile

- Below the two-column threshold, the page uses normal document scrolling.
- About, Experience and Projects appear in one horizontal row that stays available at the top while the visitor reads.
- The current item has a teal underline and a brighter label.
- The active section is tracked against the page.

### Desktop

- The profile column stays still and only the reading column moves. There is one scrollbar, and no second page scrollbar.
- Scrolling works wherever the pointer is, including over the profile column and the empty margins.
- The three links are stacked. Each has a leading horizontal line that extends when its section is current.
- The active section is tracked against the position of the reading column.

---

## Core User Flows

### First visit (P-01)

1. The page opens in dark mode with the name, title, introduction and both buttons visible.
2. On a typical desktop, About and the start of Experience are visible at the same time.
3. About is the highlighted navigation item.

### Sign up and give consent

Not applicable: visitors never register, and no personal data is collected, so no consent step or cookie banner is planned.

### Read the page from top to bottom (R-07 to R-10)

1. The visitor scrolls. On desktop only the reading column moves, wherever the pointer is. On mobile the whole page moves.
2. The highlight moves from About to Experience to Projects, one item at a time.
3. At the very end, Projects is highlighted even when that section is short.
4. Back to top returns to the beginning, and About becomes current again.

### Open a project (R-09)

| Step | What happens | Notes |
|---|---|---|
| 1. Scan | Thumbnail, title, short problem statement and tags | Visible without expanding |
| 2. Expand | A disclosure button reveals the contribution and result inline | Works with mouse, touch, Enter and Space |
| 3. Verify | Live demo and repository links, outside the disclosure button | Shown only when verified |
| 4. Collapse | The same button closes the details | The reading position stays stable |

### Switch the theme with the sun (R-06)

1. In dark mode, the sun sits partly behind the far ridge. Hovering or focusing it adds a warm glow and never changes the theme.
2. Clicking, tapping, Enter or Space raises the sun over about 1.25 seconds while the whole interface turns to daylight.
3. The scroll position, focus, expanded projects and active section stay the same.
4. Activating the sun again reverses the animation, also in the middle of a transition.
5. The choice is saved for later visits.

### Move with section navigation (R-04)

1. The visitor activates About, Experience or Projects.
2. The active scroll area moves to that section.
3. Nothing is reordered or hidden, and the highlight follows what is on screen.

### Download the résumé or make contact (R-03, R-05)

1. **Download résumé** saves the actual PDF in one activation.
2. The GitHub, LinkedIn and email links open their destinations directly.
3. A destination that has not been verified is left out, not shown as a dead link.

### Update the content (owner)

1. Edit the typed files in `src/content/` and replace assets in `public/`.
2. Run the checks listed in `AGENTS.md`.
3. Review the preview deployment.
4. Merge to `main` to publish.

---

## Data Architecture

### Main entities

| Entity | Key fields | Notes |
|---|---|---|
| `SiteMeta` | title, description, url, locale | Used for page metadata |
| `Profile` | name, title, introduction, résumé file and download name | One record |
| `ContactLink` | kind (`github`, `linkedin`, `email`), href, label | Zero to three; unverified links are omitted |
| `SectionDefinition` | id, label | Exactly `about`, `experience`, `projects` |
| `AboutContent` | paragraphs | Two or three |
| `ExperienceItem` | id, role, organization, start, end, contribution, outcome, technologies | Reverse chronological order |
| `ProjectItem` | id, title, problem, contribution, result, technologies, thumbnail, links | Selected work only |

Field types are in `architecture.md` under Data Layer.

### Where data lives

- **Content:** typed TypeScript files in `src/content/`, compiled into the page at build time.
- **Files:** `public/resume.pdf` and images in `public/projects/`.
- **Visitor preference:** one `localStorage` value, `portfolio-theme`, in the visitor's own browser.

---

## Features In Scope (first public release)

- One statically generated page with About, Experience and Projects
- Two-column desktop layout with an independently scrolling reading column, and a stacked layout on smaller screens
- "View my work" and one-click "Download résumé"
- Section navigation with exactly one active item in both scroll directions
- Expandable project details, with demo and repository links when available
- Accessible GitHub, LinkedIn and email links
- Dark and light themes, controlled by the sun and remembered across visits
- Soft cursor spotlight on devices with a fine pointer
- Reduced-motion behavior for every animation
- Page metadata, a social preview image and icons
- A static deployment on Vercel

## Features Out of Scope (first public release)

- Accounts, authentication or private areas
- A database, admin dashboard, content management system or custom backend
- A contact form
- A blog, article list or project archive
- Analytics, tracking cookies or advertising
- Multiple languages
- A chat assistant or any AI feature
- A location, a clock, or a decorative period after the owner's name
- A custom cursor that replaces the system one

### Placeholders and owner-approved content

Placeholders keep the layout testable before real content arrives.

How placeholders are handled:

- Every placeholder starts with `[PLACEHOLDER: ` and says what is missing, for example `[PLACEHOLDER: outcome of this role]`.
- Placeholder text never looks like a real claim. No invented names, employers, dates, numbers, quotes or links.
- Placeholder images are plain neutral blocks with the correct dimensions.
- `npm run check:content` lists every remaining placeholder and fails if one exists. It is a release gate in `build-plan.md`.

| Placeholder | Stands in for | Replaced by |
|---|---|---|
| Profile text | Name, title, introduction | Approved text from the résumé |
| Contact links | GitHub, LinkedIn, email | Verified destinations from the owner |
| Experience entries | Roles, dates, contributions, outcomes | Approved entries from the résumé |
| Project entries | Problem, contribution, result, tools, links | Approved entries from the résumé and the owner |
| Thumbnails | Project images, 330 × 204 proportions | Owner-approved images in `public/projects/` |
| Résumé file | `public/resume.pdf` | The owner's actual PDF |

The mockup identity, jobs, projects and metrics shown in design previews are fictional. Never copy them into the project.

---

## Analytics Events

None. The first release records no events and loads no analytics script.

| Event | When | Key properties |
|---|---|---|
| None | Not applicable | Not applicable |

If the owner later asks for analytics, add the approach, the privacy impact and every event name here and in `code-standards.md` before writing code.

---

## Target User

**Primary visitor:** a recruiter comparing several candidates. They have the page open for a short time, may be on a phone, and want the title, recent experience, evidence of work and the résumé. They leave if any of these is hard to find.

**Secondary visitor:** an engineer or hiring manager who has already seen the résumé. They want to know what the owner personally did, how the work turned out, and whether the code can be read.

**Collaborator:** someone with a project in mind. They want to know what problems the owner enjoys solving and how to reach them.

**Owner:** maintains the site in a few hours at a time. Content changes must be small file edits with clear type errors, not layout work.

Design every part of the page for the recruiter's time, the engineer's skepticism and the owner's limited maintenance time.

---

## Success Criteria

This is the single list of acceptance criteria. Other files refer to these IDs and do not restate them with different numbers.

The first release is successful when all of these pass:

1. **AC-01 Desktop scrolling.** At 1440 × 900, 1366 × 650 and 1024 × 768, the profile stays in place while the reading column scrolls. A mouse wheel, trackpad or touch drag scrolls it from any part of the window, including over the left column. The document itself has nothing to scroll, so a second scrollbar never appears.
2. **AC-02 Layout changes.** The layout is two-column at a container width of 700px and stacked at 699px. It is also stacked when the window is shorter than 640px. Nothing overflows horizontally at 320, 390, 535, 536, 699, 700, 875, 876, 1024, 1440 and 1920px.
3. **AC-03 Active navigation.** Scrolling from top to bottom highlights About, Experience, then Projects. Scrolling back reverses the order. Exactly one link has `aria-current="location"` at every step.
4. **AC-04 Short last section.** When a scrollable area is within 2px of its end, Projects is active, even if its heading never reaches the reading line.
5. **AC-05 Navigation actions.** Navigation links and "View my work" bring the target heading into view, clear of any sticky navigation. The document order and the visible content are the same before and after.
6. **AC-06 Theme change.** Click, tap, Enter and Space each toggle the theme. The sun takes 1250ms to rise or set. Activating it during the transition reverses it from its current position, with no jump. The accessible label always describes the next action.
7. **AC-07 Theme stability.** Changing the theme keeps the exact scroll position, the focused element, expanded projects and the active section.
8. **AC-08 Theme memory.** The first visit is dark, whatever the system preference is. After a reload, the saved theme is applied before the first paint, with no sunrise animation. If browser storage is blocked, the switch still works for the current visit.
9. **AC-09 Résumé download.** One activation of "Download résumé" downloads a file identical to `public/resume.pdf`, with the approved file name. No sign-in, dialog or preview page appears.
10. **AC-10 Mobile layout.** At 390 × 844 and 320 × 640, the page scrolls normally and the section links stay available. The résumé button and the sun can be used without horizontal scrolling. The sun's target never overlaps the name, text or buttons.
11. **AC-11 Reduced motion.** With reduced motion on, theme changes and navigation are immediate, the spotlight does not follow the pointer, and lines and chevrons change without movement. Every control and selected state stays visible.
12. **AC-12 Spotlight.** With a fine pointer, the glow follows the pointer with at most one update per animation frame. It never blocks a click, text selection or scrolling. Touch input never moves it.
13. **AC-13 Project details.** Each disclosure works with pointer, touch and keyboard, and reports its state through `aria-expanded`. The active section is recalculated after a project opens or closes.
14. **AC-14 Accessibility.** Automated checks report no violations in either theme, in both layouts. Text keeps a contrast of at least 4.5:1 under the brightest part of the spotlight. Focus is always visible.
15. **AC-15 Approved content.** No placeholder, sample identity or dead link remains. Every claim, date, image and link is marked `approved` in `progress-tracker.md`.
16. **AC-16 Static and fast.** The production build reports `/` as static. The browser console is clean. The performance budgets in `code-standards.md` are met.
