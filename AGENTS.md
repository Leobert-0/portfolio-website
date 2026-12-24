# AGENTS.md

Instructions for any AI coding agent, and any person, working on this developer portfolio. Read this file first, every session.

<!-- BEGIN:portfolio-agent-rules -->

## Do Not Assume You Know This Stack

Library APIs, conventions and file structures may differ from your training data. Check the installed version in `package.json` and the lockfile, read the documentation shipped with that version, and heed deprecation notices before writing code. Until dependencies are installed, treat the versions in the context files as planning references.

This project uses Next.js with the App Router, React, TypeScript and Tailwind CSS v4. After installation, the matching Next.js documentation is in `node_modules/next/dist/docs/`. Next.js also adds its own block to this file when the development server runs. Commit that block and do not edit it.

<!-- END:portfolio-agent-rules -->

---

## What This Portfolio Is

A fast, responsive, single-page developer portfolio for employers, recruiters and potential collaborators. A visitor should quickly understand who the owner is, what they build, and what they personally contributed. The page has three parts:

1. A **profile column** with the name, title, introduction, two buttons ("View my work" and "Download résumé"), section navigation and contact links.
2. A **reading column** with About, Experience and Projects, always in that order.
3. An **interactive landscape** of layered mountains. Its sun is the only theme control and rises to switch the page from night to day.

It is public and read-only. The owner maintains it through project files. There is no sign-in, database, dashboard or custom backend.

**Current status: planning only.** No website code exists. Check `context/progress-tracker.md` for the present state before assuming otherwise. Do not build, scaffold or deploy until the owner asks for it.

---

## Read Order

| When | Read |
|---|---|
| Every session | This file, then `context/progress-tracker.md` (where are we?), then the current item in `context/build-plan.md` |
| Before any product or content decision | `context/project-overview.md` |
| Before creating files, components, routes or dependencies | `context/architecture.md` |
| Before writing or changing personal content | `public/resume.pdf`, then the Content Authoring Standard in `context/code-standards.md` |
| Before any interface work | `design.md`, `context/ui-rules.md`, `context/ui-tokens.md`, `context/ui-registry.md` |
| Before using any library or browser API | `context/library-docs.md` |
| Before writing any code | `context/code-standards.md` |
| After finishing an item | Update `context/progress-tracker.md` and, for components, `context/ui-registry.md` |

### Which file wins

- The owner's explicit instructions win over every file.
- Product questions and acceptance criteria: `project-overview.md`.
- Technical structure: `architecture.md`.
- Visual decisions: `design.md`, implemented by `ui-tokens.md` and `ui-rules.md`.
- Library usage: `library-docs.md`.
- Personal facts: the résumé and the owner. Never a context file, mockup or reference site.
- If two files conflict, stop, note it in `progress-tracker.md` under Open Questions, and follow the file named above for that kind of question.

---

## Session Workflow

1. Read `progress-tracker.md` and find the next unticked build-plan item.
2. Read that item in `build-plan.md`, and every context section it depends on.
3. Say in a few lines which files you will create or change, and which components you will reuse.
4. Build the static HTML and CSS first. Add behavior afterwards.
5. Run `npm run typecheck`, `npm run lint`, `npm run test` and `npm run build`.
6. Run the browser tests for the acceptance criteria named in the item.
7. Look at the page in both themes, at the window sizes in the Definition of Done.
8. Update `progress-tracker.md` and `ui-registry.md`.
9. Stop. One item per session, unless the owner asks for more.

---

## Golden Rules

### Scope and process

- Build only the current item. No extra sections, effects, refactors or dependencies.
- Never install a package that is not in the approved list in `code-standards.md`. Propose it first.
- Never edit `design.md`.
- Never tick an item that has not been checked. Unbuilt features stay unchecked.
- If a fix fails once, stop guessing. Reproduce the problem and find the cause before the next change.

### Architecture

- `/` is always static. Nothing reads cookies, headers or request data.
- Components are server components, except `SectionNav`, `SunToggle`, `ProjectEntry`, `BackToTop` and `Spotlight`.
- Personal content lives only in `src/content/` and `public/`. Components never contain it.
- CSS decides the layout. JavaScript asks which element scrolls, and never compares window widths.
- Use native scrolling, anchors, buttons and CSS transitions.

### Truthful content

- Use only facts from the résumé or directly from the owner. Do not infer, round up or strengthen them.
- Never invent a name, employer, date, metric, credential, quote, result or link.
- Mark missing content as `[PLACEHOLDER: what is missing]` and track it in `progress-tracker.md`.
- Treat names, jobs, projects and numbers in mockups and previews as fictional.
- Separate the owner's own contribution from the team's work.
- Leave out unverified links. Never publish a dead link or a sample document.
- Everything in `public/` is public. Raise any private detail in the résumé before release.

### Scrolling and motion

- There is one vertical scroll surface at a time. In the two-column layout, it is a scroll area that spans the whole window, with the profile column pinned inside it. In the stacked layout, it is the page.
- In the two-column layout, scrolling works wherever the pointer is, including over the left column. Only the right column moves.
- Exactly one navigation link has `aria-current="location"`.
- Navigation never reorders, unmounts or hides content.
- The sun toggles on click, tap, Enter and Space only. It can be reversed at any moment.
- A theme change keeps the scroll position, focus, expanded projects and active section.
- Pointer coordinates and scroll positions never go through React state on every event.
- With reduced motion, theme changes and navigation are immediate, and the spotlight rests.

### UI

- Tokens only. No raw colors, default Tailwind classes or viewport breakpoints.
- Orange and gold belong to the sun and its light. Teal marks actions and selection.
- Start in dark mode on the first visit, whatever the system preference is.
- No location, clock or decorative period after the name. Keep the system cursor.
- Every control works with a mouse, keyboard and touch, and shows its focus.
- The design is original. The reference sites inspire layout and mood. Their text, code, artwork and identity are never copied.
- Check `ui-registry.md` before building any component, and update it afterwards.

---

## Git Hygiene and Pull Requests

- `main` is production. Vercel publishes it. Do not work on it directly.
- Create one branch per build-plan item or content update. Follow the names in `context/code-standards.md`.
- Commit at meaningful points. Do not mix unrelated changes, and do not split work only to increase the number of commits.
- Before committing, look at the staged changes and keep the owner's unrelated edits out.
- Commit, push, merge or deploy only when the owner asks.
- Never rewrite the history of `main`.
- Never commit secrets, build output or test reports.

---

## Repository Map

```
portfolio/
├── AGENTS.md              ← you are here
├── design.md              ← visual reference, never edited
├── context/               ← the other nine context files
├── public/
│   ├── resume.pdf         ← content source and public download
│   └── projects/          ← project thumbnails
├── src/
│   ├── app/               ← layout, page, not-found, metadata, global CSS
│   ├── components/        ← layout, profile, landscape, sections, entries, effects, ui
│   ├── content/           ← all personal content, typed
│   ├── hooks/             ← scroll surface, active section, theme
│   ├── lib/               ← pure functions and constants
│   └── styles/            ← tokens.css
├── scripts/               ← content check
└── tests/e2e/             ← browser tests
```

Only `AGENTS.md`, `design.md` and `context/` exist before item 01. The owner adds `public/resume.pdf`.

---

## Commands

Available after items 01 and 02.

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Development server at `localhost:3000` |
| `npm run typecheck` | Check types |
| `npm run lint` | Check code style and common mistakes |
| `npm run test` | Unit tests |
| `npm run test:e2e` | Browser and accessibility tests |
| `npm run build` | Production build. `/` must be listed as static |
| `npm run check:content` | List remaining placeholders and missing files |

There are no environment variables.

---

## Skills and Documentation Tools

- For Next.js questions, search the bundled docs first: `node_modules/next/dist/docs/`.
- For other libraries, use a documentation tool for the installed version if the session has one. Otherwise, use the official links in `context/library-docs.md`.
- Never put personal details from the résumé into a search query or an outside tool.
- General design or coding skills never override `design.md`, the tokens, the approved dependencies or the scope.
- Keep lasting project knowledge in `context/`, not in files made by a tool.

### Available Local Skills

No project skills are installed. If the owner adds some, list them here.

| Skill | When to use |
|---|---|
| None | Not applicable |

---

## Environment Notes

- Node.js 24 LTS and npm.
- Builds download the Inter font, so they need network access.
- Scaffolding needs a temporary folder, because this folder already contains files. Follow `context/library-docs.md`.
- Browser tests need a one-time `npx playwright install chromium`.
- The owner controls the Vercel account and the production address.

---

## When Unsure

- Unsure what to build: read the build-plan item again. If it is still unclear, add an Open Question to `progress-tracker.md` and choose the smallest reasonable interpretation.
- Unsure about a personal fact: do not guess. Use a labeled placeholder and ask the owner.
- Unsure about a library: check `library-docs.md`, then the official docs for the installed version.
- Unsure about a visual detail: check `design.md`, then `ui-rules.md`, then the closest component in `ui-registry.md`.
- Unsure whether something may be public: leave it out and ask.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
