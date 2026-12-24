# Leobert Vasquez Jaspe’s Developer Portfolio

A single-page portfolio for my full-stack development and QA work. I’m building it with Next.js, React, TypeScript, and Tailwind CSS.

## Current preview

The profile stays in view on desktop while the reading column scrolls. You can scroll from anywhere in the window, including over the profile. On smaller screens, the columns stack and the whole page scrolls. Press Tab, then Enter to skip to the reading column.

The profile links to my projects, résumé, GitHub and email. About, Experience and all seven projects are visible in the reading column. Select a project title to see my contribution and the result. You can keep multiple projects open.

Use the section links to jump to About, Experience or Projects. The teal marker follows the section you're reading. On smaller screens the links stay at the top while you scroll. Back to top returns to the start of the page.

The mountain illustration sits below the profile on desktop and mirrors across the top on smaller screens. Click or tap the sun to switch between night and day. You can also focus it and press Enter or Space. The page starts in dark mode and remembers your choice when browser storage is available. Blank thumbnails reserve space for project screenshots.

A soft glow follows the mouse. It stays still on touchscreens and when reduced motion is enabled. Reduced motion also makes theme changes and navigation immediate.

## Run locally

Use Node.js 24 and npm. The first build needs internet access to download the Inter font. No environment variables are required.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Verify changes

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

Install Chromium once, then run the browser and accessibility tests. Playwright starts a production build on port 3100.

```sh
npx playwright install --only-shell chromium
npm run test:e2e
```

Run `npm run check:content` to list outstanding content before publishing. It currently reports the missing screenshots, their descriptions, and the production URL.

At deployment, set `site.url` in [site.ts](src/content/site.ts) to the public HTTPS address and rebuild. This enables the canonical link, social image tags and sitemap entry. Until then, Next.js can warn about the missing metadata base. The generated pages omit the local image URL.

## Project guide

- [Content](src/content/) holds the profile, About text, experience, and projects.
- [Layout components](src/components/layout/) define the profile, reading column, and keyboard skip link.
- [Design tokens](src/styles/tokens.css) define both palettes, typography, spacing, and motion.
- [Progress tracker](context/progress-tracker.md) records completed work and outstanding decisions.
