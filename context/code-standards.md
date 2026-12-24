# Code Standards

Implementation rules for the whole project. AI agents and people follow them in every session. They keep a small codebase small, honest and easy to maintain in short sessions.

---

## Engineering Mindset

- **Read before writing.** Read `project-overview.md` and `architecture.md` before implementing anything. Read `ui-rules.md`, `ui-tokens.md` and `ui-registry.md` before any interface work.
- **Scope is sacred.** Build only the current build-plan item. No extra sections, effects, refactors or dependencies.
- **Static first.** Start with a server component. Add client JavaScript only for an interaction that HTML and CSS cannot provide.
- **Use the platform.** Prefer anchors, CSS and native events to custom replacements.
- **Truth over polish.** A labeled placeholder is better than a convincing invention.
- **Clean over clever.** The owner must be able to read any file after months away.
- **One thing at a time.** Finish one item, update `progress-tracker.md`, then stop.
- **Test the behavior people notice.** Scrolling, the highlight, the theme and the download matter more than internal details.

---

## Repository Conventions

- Package manager: **npm** only. Never commit another lockfile.
- Node.js 24 LTS, recorded in `package.json` under `engines` and in `.nvmrc`.
- Dependencies are pinned to exact versions.
- Scripts in `package.json`:

| Script | Runs |
|---|---|
| `dev` | `next dev` |
| `build` | `next build` |
| `start` | `next start` |
| `typecheck` | `next typegen && tsc --noEmit` |
| `lint` | `biome check` |
| `format` | `biome format --write` |
| `test` | `vitest run` |
| `test:e2e` | `playwright test` |
| `check:content` | `node scripts/check-content.ts` |

---

## TypeScript

- `strict: true`, `noUncheckedIndexedAccess: true` and `noImplicitOverride: true`. Do not relax them.
- Never use `any`. Use `unknown` and narrow it.
- No type assertions, except at a commented boundary such as a DOM lookup.
- No non-null assertions (`!`), except in tests.
- Explicit parameter and return types on exported functions. Components may infer their return type.
- `type` for object shapes and unions. String literal unions instead of `enum`.
- `satisfies` for content objects, so mistakes are reported in the content file.
- `import type` for type-only imports.
- `const` by default.

---

## React Conventions

- Function components and named exports. Exception: Next.js route files, which need a default export.
- One component per file.
- Server components by default. `"use client"` appears only in `SectionNav`, `SunToggle`, `ProjectEntry`, `BackToTop` and `Spotlight`.
- `useEffect` is for browser subscriptions only, and always cleans up. Never use it to derive state.
- Read external state, such as the theme attribute, with `useSyncExternalStore`.
- Pass plain data to client components. Do not import whole content files into them.
- No context providers and no prop drilling past two levels.

---

## File and Folder Naming

| Thing | Convention | Example |
|---|---|---|
| Folders | kebab-case | `components/landscape` |
| Component files | PascalCase | `SectionNav.tsx` |
| Hooks | camelCase starting with `use` | `useActiveSection.ts` |
| Utilities | camelCase | `activeSection.ts` |
| Content files | lowercase noun | `experience.ts` |
| Content types | PascalCase, no component name | `ProjectItem`, not `ProjectEntry` |
| Unit tests | same name plus `.test.ts`, beside the file | `activeSection.test.ts` |
| Browser tests | behavior, in `tests/e2e/` | `active-navigation.spec.ts` |
| Entry IDs | kebab-case, stable | `project-name` |
| Public assets | lowercase kebab-case, no accents or spaces | `project-name.webp` |
| CSS custom properties | kebab-case with a group prefix | `--type-name`, `--sun-hit` |
| Constants | SCREAMING_SNAKE_CASE | `READING_LINE_RATIO` |

- Next.js route files keep the names the framework requires.
- No barrel files (`index.ts` that re-exports a folder).

---

## Component Structure

Every component file follows this order:

```tsx
// 1. "use client", only when needed
// 2. External imports
// 3. "@/" imports
// 4. Types
type Props = { sectionId: SectionId; children: string };

// 5. Component
export function SectionHeading({ sectionId, children }: Props) {
  // Order inside: hooks, derived values, handlers, JSX
  return (
    <div className="mb-heading-content flex items-center gap-[15px]">
      <h2 id={`${sectionId}-heading`} className="text-section uppercase text-title">
        {children}
      </h2>
      <span aria-hidden="true" className="h-px flex-1 bg-rule" />
    </div>
  );
}
```

- Variants use a small typed map of class strings, not conditions spread through the JSX.
- No `className` passthrough on shared parts. Expose a variant instead.
- No inline `style`, except for CSS variables set from measured values.

---

## Styling

- Tokens only, as defined in `ui-tokens.md`.
- Layout changes use the `medium`, `split` and `wide` variants.
- Combine classes with the small `cn()` helper in `lib/cn.ts`, which joins strings. No class-merging library is needed.
- Component CSS that Tailwind cannot express clearly, such as the landscape, goes in the `components` layer of `globals.css`.
- No CSS modules, no CSS-in-JS, no `<style>` tags.
- `!important` appears only in the reduced-motion rule.

---

## Imports and Aliases

- `@/` points to `src/`.
- Relative imports only within the same folder. Never `../../`. Exception: `scripts/`, which Node.js runs without the alias.
- Follow the import rules in `architecture.md`. Reviews check them; there is no extra tool for it.

---

## Error Handling

The page has few ways to fail, and none of them may break reading.

| Failure | Handling |
|---|---|
| Browser storage is blocked or full | Catch it, keep the theme for this visit, stay silent |
| The saved theme has an unknown value | Treat it as `dark` |
| An expected element is missing in a hook | Do nothing and return early. Never throw during scrolling |
| A thumbnail does not load | Alt text in reserved space |
| Content is incomplete | Type error at build time, or a failure in `check:content` |

- An empty `catch` block needs a comment that says why nothing happens.
- No error text is ever shown to visitors.

---

## Logging

- No `console.*` in committed code. The linter enforces this.
- Exception: `scripts/check-content.ts`, which reports to the terminal.
- The browser console stays clean in development and production.

---

## Content Authoring Standard

All personal text lives in `src/content/`. The résumé at `public/resume.pdf` is the starting point, and the owner approves the result.

```
src/content/
├── types.ts
├── site.ts
├── profile.ts
├── sections.ts
├── about.ts
├── experience.ts
└── projects.ts
```

### types.ts

Holds every content type, with the fields listed in `architecture.md`. A field is optional only if the page looks complete without it.

### experience.ts

```ts
export const experience = [
  {
    id: "role-one",
    role: "[PLACEHOLDER: role title]",
    organization: "[PLACEHOLDER: organization]",
    start: "2000-01",
    end: "present",
    contribution: "[PLACEHOLDER: what the owner personally did]",
    technologies: ["[PLACEHOLDER: technology]"],
  },
] satisfies ExperienceItem[];
```

Newest first. Placeholder dates use the year 2000, so nobody mistakes them for real ones.

### projects.ts

Each project answers four questions, in separate fields: what was the problem, what did the owner do, what was the result, and which tools were used. `links` contains only addresses that open.

### profile.ts, about.ts and site.ts

- `profile.ts`: name, title, introduction, verified contact links, résumé download name.
- `about.ts`: two or three paragraphs in the first person.
- `site.ts`: page title, description and production URL.

### Links and files

- Links use HTTPS or `mailto:`.
- A thumbnail is named after its project ID and lists its real width, height and alt text.
- The résumé always stays at `public/resume.pdf`. Only the download name changes.

### Content checklist (definition of done for an entry)

- [ ] Every fact comes from the résumé or directly from the owner.
- [ ] The owner's own contribution is clear, especially for team work.
- [ ] Numbers and outcomes were supplied by the owner.
- [ ] Links open, and the owner wants them public.
- [ ] Images show the real project and contain no private data.
- [ ] No placeholder remains.
- [ ] The owner approved the wording, and the row in `progress-tracker.md` says `approved`.

---

## Frame-Critical Code

Applies to active-section tracking and the spotlight.

- At most one `requestAnimationFrame` callback is waiting at any time.
- Event listeners are passive and only store the latest values. Work happens in the frame.
- In one frame, read all measurements first and write afterwards.
- Set React state only when the result is different from the current one.
- Cancel the waiting frame and remove listeners on cleanup.

---

## Browser Event Code

- Scroll: one capture-phase listener on `document`, so it covers the page and the split layout's scroll area.
- Size: one `ResizeObserver` for the reading column and the three sections, plus the window `resize` event.
- Pointer: `pointermove` on `window`. Ignore events whose `pointerType` is `touch`.
- Never call `preventDefault()` on scroll, wheel, touch or pointer events. Never add a `wheel` listener to pass scrolling on to another element.
- Media queries are read when they are needed, or subscribed to. They are never cached at load.

---

## State and Transitions

- No state machine library. The theme has two values, and CSS transitions handle everything between them.
- The source of truth for the theme is the `data-theme` attribute on `<html>`. React reads it and never keeps a second copy.
- Never time an animation with `setTimeout`. Never wait for a transition to end before accepting input.

---

## Data Access

- Server components import content directly.
- There is no fetching, caching or loading state.

---

## Internationalization

Not applicable: the page is English only. Interface labels may be written in components. Personal text may not.

---

## AI and Agent Code

Not applicable: the page has no AI feature. Rules for AI agents that work on the code are in `AGENTS.md`.

---

## Analytics Events

Not applicable: no events are recorded.

| Event | When | Key properties |
|---|---|---|
| None | Not applicable | Not applicable |

---

## Shared Constants

Defined once, imported everywhere. Never repeat these numbers in code.

| Constant | Value | Where |
|---|---|---|
| `READING_LINE_RATIO` | 0.29 | `src/lib/constants.ts` |
| `END_TOLERANCE_PX` | 2 | `src/lib/constants.ts` |
| `THEME_STORAGE_KEY` | `"portfolio-theme"` | `src/lib/constants.ts` |
| `PLACEHOLDER_PREFIX` | `"[PLACEHOLDER: "` | `src/lib/constants.ts` |

Durations and layout thresholds are CSS tokens and are not duplicated in JavaScript. Browser tests may state them as expected values.

---

## Native Code

Not applicable: the project is a website only.

---

## API Standards

Not applicable: there is no API.

---

## Database Standards

Not applicable: there is no database.

---

## Security and Privacy in Code

- No secrets, tokens or private notes in the repository. Everything in `public/` and `src/content/` becomes public.
- No third-party scripts, embeds, fonts or trackers at runtime.
- The only use of `dangerouslySetInnerHTML` is the constant theme script.
- Links that open a new tab use `rel="noopener noreferrer"`.
- Test files and commits never contain personal details that are not already approved for the page.

---

## Testing Standards

- Vitest for pure functions. Playwright for behavior. No snapshot tests.
- Browser tests run against the production build, because development mode behaves differently.
- Query by role and accessible name, as a visitor would.
- Behavior tests use placeholder or approved content without depending on its exact words.

| Criterion | Unit | Browser | Person |
|---|---|---|---|
| AC-01 Desktop scrolling | | ✓ | |
| AC-02 Layout changes | | ✓ | ✓ |
| AC-03 Active navigation | ✓ | ✓ | |
| AC-04 Short last section | ✓ | ✓ | |
| AC-05 Navigation actions | | ✓ | |
| AC-06 Theme change | | ✓ | ✓ |
| AC-07 Theme stability | | ✓ | |
| AC-08 Theme memory | ✓ | ✓ | |
| AC-09 Résumé download | | ✓ | ✓ |
| AC-10 Mobile layout | | ✓ | ✓ |
| AC-11 Reduced motion | | ✓ | |
| AC-12 Spotlight | | ✓ | ✓ |
| AC-13 Project details | | ✓ | |
| AC-14 Accessibility | | ✓ | ✓ |
| AC-15 Approved content | ✓ | | ✓ |
| AC-16 Static and fast | | ✓ | ✓ |

---

## Git Conventions

- One branch per build-plan item: `feat/09-section-nav`, `fix/sun-focus-ring`, `content/update-experience`.
- Conventional commit messages: `feat(nav): track the active section`, `docs(context): update progress`.
- Merge to `main` only when checks pass and the preview has been reviewed. `main` publishes to production.
- Never commit `node_modules`, `.next`, test reports or `.env` files.

---

## Comments

- Do not repeat what the code says.
- Explain why: a browser difference, a derived value, a decision that looks odd.
- A workaround names the pitfall in `library-docs.md` that explains it.
- No TODO comments. Open work goes into `progress-tracker.md`.

---

## Performance Budgets

Measured on the production build, with the mobile profile of Lighthouse or PageSpeed Insights.

| Metric | Budget |
|---|---|
| Largest Contentful Paint | under 2.5 s |
| Cumulative Layout Shift | under 0.1 |
| Interaction to Next Paint | under 200 ms |
| JavaScript written for this project | under 15 KB gzipped |
| Each thumbnail as delivered | under 60 KB |
| Résumé PDF | under 1 MB |
| Third-party requests | 0 |

React and Next.js account for most of the JavaScript. A nearly empty test build of the planned stack produced about 180 KB gzipped across all emitted scripts. Treat that as the baseline, not as something to optimize away.

---

## Dependencies

Never install a package without checking whether the platform already does the job. Approved dependencies:

**Runtime**
- `next`, `react`, `react-dom`
- `lucide-react`

**Styling, build time**
- `tailwindcss`, `@tailwindcss/turbopack`

**Tooling**
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
- `@biomejs/biome`
- `vitest`
- `@playwright/test`, `@axe-core/playwright`

Do not install anything else without the owner's approval, a one-line reason here, and an entry in `library-docs.md`.

---

## Templates

Short patterns for the parts that are easy to get wrong. They show the approach and are not finished components.

### Section

```tsx
export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="scroll-mt-14 split:scroll-mt-panel-y">
      <SectionHeading sectionId="about">About</SectionHeading>
      {about.paragraphs.map((text) => (
        <p key={text} className="mt-paragraph text-about text-copy">{text}</p>
      ))}
    </section>
  );
}
```

### Theme hook

```ts
type Theme = "dark" | "light";

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "light" ? "light" : "dark";

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "dark");
}
```

### Scroll surface lookup

```ts
export function getScrollSurface(): Element | null {
  const area = document.querySelector("[data-scroll-surface]");
  if (area && getComputedStyle(area).overflowY === "auto") return area;
  return document.scrollingElement;
}
```

### Spotlight frame loop

```ts
const canFollow = matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
);
let frame = 0;
let x = 0;
let y = 0;

function onPointerMove(event: PointerEvent): void {
  if (!canFollow.matches || event.pointerType === "touch") return;
  x = event.clientX;
  y = event.clientY;
  if (frame !== 0) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    document.documentElement.style.setProperty("--spot-x", `${x}px`);
    document.documentElement.style.setProperty("--spot-y", `${y}px`);
  });
}
```

### Active section function

```ts
export function getActiveSection(input: ActiveSectionInput): SectionId {
  const { headingTops, topInset, visibleHeight, scrollTop, scrollHeight, clientHeight } = input;
  const maxScroll = scrollHeight - clientHeight;
  if (maxScroll > END_TOLERANCE_PX && scrollTop >= maxScroll - END_TOLERANCE_PX) return "projects";

  const readingLine = topInset + visibleHeight * READING_LINE_RATIO;
  let active: SectionId = "about";
  for (const id of SECTION_IDS) {
    if (headingTops[id] <= readingLine) active = id;
  }
  return active;
}
```

### Browser test

```ts
test("AC-07 a theme change keeps the reading position", async ({ page }) => {
  await page.goto("/");
  const area = page.locator("[data-scroll-surface]");
  await area.evaluate((el) => el.scrollTo({ top: 400, behavior: "instant" }));
  const before = await area.evaluate((el) => el.scrollTop);

  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await area.evaluate((el) => el.scrollTop)).toBe(before);
});
```

---

## Pull Request Review Checklist

- [ ] Matches exactly one build-plan item or one content update.
- [ ] Every new personal fact has a source, and the owner can approve it.
- [ ] No raw colors, default Tailwind classes, viewport breakpoints or unlisted arbitrary values.
- [ ] Uses existing components. New ones are in `ui-registry.md`.
- [ ] No new client component without a reason recorded in `architecture.md`.
- [ ] Works with keyboard, touch and mouse, in both themes and both layouts.
- [ ] Reduced motion was checked for anything that moves.
- [ ] No new dependency without approval.
- [ ] Listeners, observers and frames are cleaned up.
- [ ] The build still reports `/` as static.
- [ ] `progress-tracker.md` is updated.

---

## Definition of Done (any build-plan item)

- [ ] Meets the item's "Done when" line and the acceptance criteria it names, and nothing more.
- [ ] `typecheck`, `lint`, `test`, `build` and the relevant browser tests pass.
- [ ] Checked at 1440 × 900, 1366 × 650, 1024 × 768, 699 × 768, 390 × 844 and 320 × 640.
- [ ] Checked in dark and light mode.
- [ ] The browser console is clean.
- [ ] `ui-registry.md` and `progress-tracker.md` are updated.
