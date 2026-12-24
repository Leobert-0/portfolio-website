# Library Docs

How to use each dependency and browser API in this project. Next.js, Tailwind CSS and Lucide change quickly, and older examples are often wrong for the versions planned here. This file records the patterns the project uses and the traps already found.

---

## Authority Order

When information conflicts, trust sources in this order:

1. **Documentation shipped with the installed version.** Next.js includes its own docs at `node_modules/next/dist/docs/`.
2. **Documentation tools available in the session**, for the exact installed version.
3. **This file.**
4. **Official documentation websites**, linked in each section.
5. **Training knowledge.** Use it only when nothing above covers the question, and say so in the progress notes.

If this file is wrong because a library changed, correct it in the same change and record it in `progress-tracker.md`.

---

## Before Using Any Library

1. Check the installed version in `package.json` and compare it with the table below.
2. Read the relevant section here.
3. If the API you need is not covered, read the official docs for that version before writing code.
4. Never copy code written for another major version. Common traps are Tailwind v3 configuration, Next.js Pages Router examples and Lucide 0.x icon names.
5. Add any new pattern you establish to this file.

---

## Versions

Planning references, read from the npm registry on 24 December 2026. See `progress-tracker.md` for the installed versions and the remaining item 02 tools. Do not upgrade a major version without a recorded decision.

| Package | Version seen | Notes |
|---|---|---|
| `next` | 16.5.3 | App Router. Turbopack is the default for development and builds |
| `react`, `react-dom` | 19.3.1 | |
| `typescript` | 5.9.3 | What the Next.js scaffold installs. 7.1.2 is the newest and works with `next build`, but is not needed |
| `tailwindcss` | 4.3.5 | CSS-first configuration |
| `@tailwindcss/turbopack` | 4.3.5 | How the current scaffold connects Tailwind. Keep the same version as `tailwindcss` |
| `lucide-react` | 1.96.0 | No GitHub or LinkedIn icon since version 1 |
| `@biomejs/biome` | 2.6.12 | The scaffold installs 2.4.2. Update it once at setup |
| `vitest` | 5.1.2 | Needs Node.js 22.12 or newer, and `@types/node` 22 or newer |
| `@playwright/test` | 1.66.1 | |
| `@axe-core/playwright` | 4.14.1 | |
| `@types/node` | 24.x | The scaffold installs 20.x, which conflicts with Vitest 5 |
| `@types/react`, `@types/react-dom` | 19.3.4, 19.3.0 | |

---

## npm and Project Setup

### `package.json` scripts

The script list is in `code-standards.md`. Three notes:

- Set `"type": "module"`, so Node.js runs the content script without a warning.
- `typecheck` runs `next typegen` first, because `LayoutProps` and route types are generated.
- `check:content` runs a TypeScript file directly with Node.js. This works from Node.js 22.18, as long as the script uses only erasable type syntax and imports project files with their `.ts` extension.

### `next.config.ts`

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { agentUpgrade: false },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
```

The scaffold may also turn on `cacheComponents` and `partialPrefetching`. Remove both. They help sites with several routes and request-time content.

### Scaffolding around existing files

`create-next-app` stops if the folder already contains `AGENTS.md`, `design.md`, `context/` or `public/`. Do not delete them to satisfy it.

1. Scaffold into a temporary folder outside the project:

```bash
npx create-next-app@16.5.3 portfolio-scaffold --ts --tailwind --biome --app --src-dir --import-alias "@/*" --use-npm --empty --disable-git --skip-install --yes
```

2. Copy everything except its `AGENTS.md` and `README.md` into the project.
3. Delete the temporary folder, then install the pinned versions.

### Files that Next.js writes to `AGENTS.md`

`next dev` adds a block between `<!-- BEGIN:nextjs-agent-rules -->` and `<!-- END:nextjs-agent-rules -->`, and keeps the rest of the file. The block tells agents to read the bundled docs. Commit it and do not edit it.

A second block, for automatic upgrade reminders, is turned off by `agentUpgrade: false`. Upgrades are the owner's decision.

### `tsconfig.json`

Keep the scaffold's file, and add these to `compilerOptions`. The last one is for `scripts/check-content.ts`.

```json
"noUncheckedIndexedAccess": true,
"noImplicitOverride": true,
"allowImportingTsExtensions": true
```

---

## Next.js App Router

Docs: https://nextjs.org/docs/app and `node_modules/next/dist/docs/app/`

Purpose here: render one static page, load the font, optimize images and generate metadata. Nothing else.

### Production build check

`npm run build` must list the page like this:

```
Route (app)
┌ ○ /
└ ○ /_not-found

○  (Static)  prerendered as static content
```

Any other symbol next to `/` means that something reads request data. Find it and remove it.

---

## Next.js Features Used

### Setup

One root layout, one page and one not-found page in `src/app/`. No route groups, dynamic routes or parallel routes.

### Static rendering

Static is the default when a page reads no cookies, headers or search parameters. `output: "export"` is not used, because it disables the default image optimization.

Docs: https://nextjs.org/docs/app/guides/static-exports

### Server and client components

Components are server components unless the file starts with `"use client"`. Props that pass from server to client must be plain data. An icon component cannot be passed as a prop to a client component, but a rendered icon can be passed as children.

Docs: https://nextjs.org/docs/app/getting-started/server-and-client-components

### Theme before the first paint

A small script in `<head>` runs before anything is painted:

```tsx
<html
  lang="en"
  data-theme="dark"
  data-scroll-behavior="smooth"
  className={inter.variable}
  suppressHydrationWarning
>
  <head>
    <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
  </head>
```

```js
(function(){try{if(localStorage.getItem("portfolio-theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}})()
```

- `suppressHydrationWarning` is needed on `<html>`, because the script may change its attribute before React starts.
- Do not store the theme in a cookie that the server reads. That would make the page dynamic.

Docs: https://nextjs.org/docs/app/guides/preventing-flash-before-hydration

### Fonts

`next/font/google` downloads Inter during the build and serves it from the site itself. The visitor's browser never contacts Google. The build machine needs network access. If a build must work offline, use `next/font/local` with the variable WOFF2 file.

Docs: https://nextjs.org/docs/app/getting-started/fonts

### Images

- Use `next/image` for project thumbnails, with `width`, `height`, `alt` and `sizes`.
- Suggested `sizes`: `150px`, because the 24% column never gets wider than that. Confirm against the real layout in item 08.
- `priority` is deprecated since version 16. No image here needs its replacement, `preload`.
- Inline SVG is used for the landscape, not `next/image`.

Docs: https://nextjs.org/docs/app/api-reference/components/image

### Smooth scrolling

CSS sets `scroll-behavior: smooth`. The attribute `data-scroll-behavior="smooth"` on `<html>` tells Next.js about it and prevents a development warning. Use plain `<a href="#projects">` links for sections, not `next/link`.

Docs: https://nextjs.org/docs/messages/missing-data-scroll-behavior

### Metadata

Export the shared title, description and `metadataBase` from the root layout. Set the canonical URL and Open Graph fields in `page.tsx` so they apply only to the portfolio. All values come from `src/content/site.ts`.

Next.js 16.5.3 can override a layout's image settings with a colocated `opengraph-image.png`. Until the production URL is set, use `images: []` on the page and the not-found route to prevent localhost image tags. The build can still warn about the missing base while resolving the image. Verify the final HTML.

Docs: https://nextjs.org/docs/app/getting-started/metadata-and-og-images

### Social preview and icons

File-based: `opengraph-image.png` with an `opengraph-image.alt.txt` beside it, and `icon.svg`. Next.js adds the tags.

Docs: https://nextjs.org/docs/app/api-reference/file-conventions/metadata

### Robots and sitemap

`robots.ts` allows everything. Once the production address is set, it points to the sitemap and `sitemap.ts` lists the single page. Preview deployments should not be indexed. Confirm how Vercel handles this in item 17.

### Not found page

`not-found.tsx` renders P-02 for every unknown address. It uses the root layout, so the saved theme applies.

### Features not used

Server Actions, Route Handlers, Proxy, Draft Mode, Cache Components, Partial Prefetching, View Transitions, `next/script` and the React Compiler.

---

## Native Scrolling

Docs: https://developer.mozilla.org/en-US/docs/Web/API/Document/scroll_event

- `scroll` events do not bubble from the split layout's scroll area, but they can be captured. One listener on `document` with `{ capture: true, passive: true }` receives scrolling from both surfaces.
- A wheel or touch gesture scrolls the nearest scrollable ancestor under the pointer. The profile column must therefore sit inside the scroll area, pinned with `position: sticky`, and not beside it.
- Anchors scroll nested containers correctly without JavaScript.
- In Chromium and Firefox, Enter on a section link can leave focus on the body after native fragment navigation. Restore focus with `focus({ preventScroll: true })` on the next frame only if the browser cleared it. Do not use `event.detail` to recognize the keyboard, because Firefox reports 1 for Enter.
- Firefox gives every scroll area its own Tab stop, and does not scroll to a focused control that is already partly in view.
- Observe the navigation height for wrapped rows. Set `--space-nav-height` on the grid so stacked scroll margins clear the entire navigation.
- `scroll-margin-top` on a section keeps its heading clear of the sticky navigation.
- `scrollTo({ behavior: "instant" })` ignores CSS smooth scrolling. Use it in tests.

---

## Pointer Events and Animation Frames

Docs: https://developer.mozilla.org/en-US/docs/Web/API/Pointer_events

- `clientX` and `clientY` match the fixed spotlight layer directly, whatever the scroll position is.
- `pointerType` separates mouse, pen and touch. A laptop with a touchscreen can send all three.
- `requestAnimationFrame` limits writes to one per painted frame.

---

## CSS Platform Features

### Container queries and units

Docs: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries

- `cqw` is 1% of the width of the nearest query container. Without one, it falls back to the small viewport width.
- An element cannot query itself. Tokens are set on `.portfolio-grid`, one level inside `.portfolio`.
- The landscape is a second container. `cqw` has a different meaning inside it.

### Registered custom properties

Docs: https://developer.mozilla.org/en-US/docs/Web/CSS/@property

Unregistered variables change at once. Registered as `<color>`, they can transition. One transition on `<html>` then blends the whole page, and reversing it needs no code.

### The `:has()` selector

Docs: https://developer.mozilla.org/en-US/docs/Web/CSS/:has

The sun button sits above the ridges, and the disc sits behind them. `.scene:has(button:hover)` lets the disc react to the button without JavaScript.

---

## Tailwind CSS v4

Docs: https://tailwindcss.com/docs

- Purpose: utility classes generated from the project's tokens.
- There is no `tailwind.config.ts`. Tokens live in `@theme` in `src/styles/tokens.css`.
- `--color-*: initial` and similar lines remove the defaults.
- `@theme inline` is used for tokens that point to other variables, so they follow the theme and the layout.
- `@custom-variant` defines `medium`, `split` and `wide`. The version with braces and `@slot` can combine a container query with a media query.
- The Tailwind website still shows a PostCSS setup for Next.js. The Next.js 16.5 scaffold uses `@tailwindcss/turbopack` instead. Follow the scaffold, and do not install both.
- Version 3 habits to avoid: `@tailwind base`, `theme.extend`, `darkMode`, and `dark:` variants.

---

## Lucide React

Docs: https://lucide.dev/guide/packages/lucide-react

- Purpose: interface icons.
- Icons used: `ArrowDown`, `Download`, `Maximize2`, `X`, `ArrowUp`, `Mail`, `ExternalLink`, `Lock`.
- Import by name, so only used icons are shipped: `import { ArrowDown } from "lucide-react"`.
- Set the size with the `size` prop. Icons take the text color.
- An icon next to a visible label is decorative. An icon-only link gets its name from the link's `aria-label`.

---

## GitHub and LinkedIn Marks

Not a dependency. These are official image files in `public/brand/`, downloaded on 2026-12-25 from https://brand.github.com/GitHub_Logos.zip and the in-logo pack on https://brand.linkedin.com/downloads.

| Mark | Source | Rules that affect this project |
|---|---|---|
| GitHub | https://brand.github.com/foundations/logo | Fine as a link to a profile. Do not change its color or proportions |
| LinkedIn | https://www.brand.linkedin.com/in-logo | Only the blue, black or white versions offered for download |

Use the white versions in dark mode and the black versions in light mode. If the owner prefers not to use logos, replace them with the text links "GitHub" and "LinkedIn", which need no files.

---

## Animation Libraries

Not applicable: CSS transitions and keyframes cover every movement. Do not add Motion, GSAP or similar.

---

## Routing Libraries

Not applicable: Next.js provides the only route.

---

## Data Fetching Libraries

Not applicable: no data is fetched.

---

## State Machine Libraries

Not applicable: the theme has two values.

---

## State Stores

Not applicable: state is local, or lives on `<html>`.

---

## Runtime Validation Libraries

Not applicable: content is checked by TypeScript and by `check:content`.

---

## Translation Libraries

Not applicable: the page is in English only.

---

## Chart Libraries

Not applicable: there are no charts.

---

## Form Libraries

Not applicable: there are no forms.

---

## Utilities

| Need | Approach |
|---|---|
| Joining class names | A few lines in `src/lib/cn.ts` |
| Formatting dates | `Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" })` |
| Smooth theme change | CSS |

Always pass `timeZone: "UTC"` for `YYYY-MM` values. Otherwise a month can shift by one on machines west of UTC.

---

## Vitest

Docs: https://vitest.dev/guide/

Purpose: fast tests for pure functions.

```ts
// vitest.config.ts
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
```

---

## Playwright (behavior and accessibility)

Docs: https://playwright.dev/docs/intro

```ts
// playwright.config.ts
const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL },
  webServer: {
    command: "npm run build && npm run start -- --hostname 127.0.0.1 --port 3100",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
```

- Use a dedicated loopback port for production tests so the development server at port 3000 cannot be mistaken for a production build.
- For AC-01, use `page.mouse.wheel` and Chromium touch events through `page.context().newCDPSession(page)` on a touch-enabled context. Wait for a changed scroll offset and verify the pinned position again at the end. Device review still requires a real phone.
- Install the browsers once with `npx playwright install chromium firefox webkit`. The configuration runs every test in all three. Use `--project=chromium` for a quick check.
- WebKit follows Safari's default and leaves links out of the plain Tab order. Tests focus them directly there.
- To test the browser's text size, use `Page.setFontSizes` in Chromium and the `font.size.variable.x-western` preference in Firefox. A font size set by the page does not change media queries.
- With JavaScript off, Firefox never settles a promise inside `page.evaluate`. Poll a plain value instead.
- Reduced motion: `page.emulateMedia({ reducedMotion: "reduce" })`.
- Download: wait for the `download` event, then compare the file with `public/resume.pdf`.
- Smooth scrolling takes time. Wait for the result, such as `aria-current` on the expected link, not for a fixed delay.

---

## Biome

Docs: https://biomejs.dev/

```json
{
  "$schema": "https://biomejs.dev/schemas/2.6.12/schema.json",
  "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
  "files": { "ignoreUnknown": true, "includes": ["**", "!node_modules", "!.next"] },
  "formatter": { "indentStyle": "space", "indentWidth": 2, "lineWidth": 100 },
  "markdown": { "formatter": { "enabled": false } },
  "css": { "parser": { "tailwindDirectives": true } },
  "linter": {
    "rules": {
      "preset": "recommended",
      "suspicious": { "noExplicitAny": "error", "noConsole": "error" },
      "style": { "noNonNullAssertion": "error", "useImportType": "error" }
    },
    "domains": { "next": "recommended", "react": "recommended" }
  },
  "assist": { "actions": { "source": { "organizeImports": "on" } } }
}
```

- `"preset": "recommended"` replaces `"recommended": true`, which is deprecated.
- `tailwindDirectives` is required, or `@theme` and `@custom-variant` are reported as errors.
- Disable Markdown formatting so `biome format --write` preserves `design.md`, the planning documents and the managed blocks in `AGENTS.md`.

---

## Server Frameworks

Not applicable: there is no server application.

### API clients

Not applicable: there is no API to call.

---

## Database Libraries

Not applicable: there is no database.

---

## Containers

Not applicable: `npm run dev` is the whole local setup.

---

## Vercel (hosting)

Docs: https://vercel.com/docs/frameworks/full-stack/nextjs

- Purpose: build from Git and serve the static page.
- Next.js is detected automatically, so no `vercel.json` is needed at first.
- Pull requests get preview URLs. `main` publishes to production.
- `next/image` optimization runs on Vercel and has usage limits on each plan. A handful of thumbnails is a small load. Check the current limits before launch.
- Do not turn on Web Analytics or Speed Insights without the owner's decision, because both add a script.

---

## Recipes

### Find the active scroll surface

Read the computed `overflow-y` of the element marked `data-scroll-surface`. The pattern is in `code-standards.md` under Templates. Never compare window widths in JavaScript.

### Download the résumé

```tsx
<a href="/resume.pdf" download={profile.resume.downloadName}>Resume</a>
```

The `download` attribute works because the file is on the same site. A file name in the `Content-Disposition` response header takes priority over it, so `next.config.ts` sends the same name. Some mobile browsers open the PDF in a viewer instead and offer to save it there. Note what happens on a real phone in item 15.

### Track layout changes

One `ResizeObserver` watches the reading column and the three sections. It covers loaded thumbnails and the arrival of the font.

### Save the theme safely

Set `data-theme` first, then write to storage inside `try` and `catch`. The visible change must not depend on the write.

### Keep placeholders findable

Always start with `[PLACEHOLDER: `. The check searches `src/content/` and `src/app/` for this text, and confirms that `public/resume.pdf` and every listed thumbnail exist.

### Replace the thumbnails

Export at 660 × 408 pixels or larger, as WebP. Save the file as `public/projects/<project-id>.webp`, then update its size and alt text in `projects.ts`.

### Links that open a new tab

```tsx
<a href={link} target="_blank" rel="noopener noreferrer" aria-label="Live demo of Example (opens in a new tab)">
```

### Check contrast after a token change

Recalculate the affected rows in `ui-tokens.md` under Measured contrast. Include the spotlight and the entry highlight in the background color, not only the page color.

### Accessibility scan

```ts
import AxeBuilder from "@axe-core/playwright";

const results = await new AxeBuilder({ page }).analyze();
expect(results.violations).toEqual([]);
```

Run it after the theme change has finished. Colors measured in the middle of a blend give false failures.

---

## Known Pitfalls

| Pitfall | Fix |
|---|---|
| `create-next-app` refuses to run in the project folder | Scaffold in a temporary folder and copy the files |
| `Github` or `Linkedin` cannot be imported from `lucide-react` | Expected in version 1. Use `BrandMark` |
| Installing Vitest fails with a peer dependency error | Use `@types/node` 24 |
| The build fails while loading Inter | The build machine has no network access. See Fonts |
| `md:` or `bg-slate-900` does nothing | By design. Use `split:` and project tokens |
| Layout tokens never change | They were set on the container itself. Set them on `.portfolio-grid` |
| Sizes inside the landscape are wrong | `cqw` refers to the scene there, not to the portfolio |
| The sun's focus ring disappears behind a mountain | The ring belongs to the button above the artwork, not to the disc |
| The top of the sun's focus ring is cut off on mobile | Keep the 8px space above the landscape band |
| The sun has no space on a laptop screen | Use the short desktop tokens. See `ui-tokens.md` |
| Sticky navigation stops after the profile on mobile | Its parent must use `display: contents` in the stacked layout |
| Clicking Experience highlights Projects | The page reached its end first. Add space at the end of the reading column |
| Page Down does nothing right after the page loads on desktop | Nothing has focus yet. It works after the first click or Tab, anywhere on the page |
| Scrolling stops working over the left column | The profile is outside the scroll area, or `overflow-y` was set on the reading column. Set it on the grid and pin the profile |
| The scroll area does not reach the window edges on wide screens | The negative margins on `.portfolio-grid` are missing. See `ui-tokens.md` |
| The sun glides into place on load in Firefox | A transition on `left` or `top`. Transition `--sun-rise` instead |
| The profile is cut off with large browser text | A height threshold in `px`. Use `rem` |
| The wrong theme flashes on load | The theme script is missing from `<head>`, or runs too late |
| A hydration warning appears on `<html>` | Add `suppressHydrationWarning` to `<html>` only |

---

## Verified During Planning

Checked on 24 December 2026 in a disposable project that is not part of this repository.

- The versions in the table above install together. The code patterns pass type checking, the configuration and token files pass linting, and the build reports `/` as static.
- `tokens.css`, the base styles, `next.config.ts`, `biome.json` and the Vitest configuration in these files work as written.
- In Chromium: the highlight sequence in both directions on desktop and mobile, reversal of the sun in mid-movement, unchanged scroll position, the saved theme before the first paint, blocked storage, reduced motion, the download, and the skip link. On desktop sizes, also scrolling with the wheel and by touch over the left column, the sun and the empty margins.
- Not checked: Safari, Firefox, real phones, the final artwork, real content and a Vercel deployment.
