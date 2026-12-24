# UI Tokens

Design tokens for the portfolio, implemented with CSS custom properties and Tailwind CSS v4. Every color, font size, spacing step, radius and motion value used in code comes from this file. `design.md` explains the intent and is never edited. If this file and `design.md` disagree, correct this file.

Values marked **derived** do not appear in `design.md`. They fill a gap that the design leaves open, and each one says why.

---

## How to Use

Tailwind v4 generates utilities from the theme:

- `--color-title` gives `text-title`, `bg-title`, `border-title`
- `--text-name`, with its line height, tracking and weight, gives `text-name`
- `--spacing-gutter` gives `px-gutter`, `pl-gutter`, `pr-gutter`
- `--radius-action` gives `rounded-action`
- `@custom-variant split` gives `split:grid`, `split:h-dvh`

```tsx
// Correct: token utilities
<p className="text-about text-copy mt-paragraph">

// Never: raw values, or Tailwind defaults (they are removed)
<p className="text-[#a8b7cf]">        // forbidden
<p className="text-slate-400 mt-3">   // forbidden

// Never: a theme check in a component. Tokens already change with the theme
<p className={isDark ? "text-title" : "text-copy"}>   // forbidden
```

The default Tailwind palette, type scale, radii, shadows and breakpoints are removed. If a class such as `bg-slate-900` or `md:flex` produces no style, that is by design.

---

## File Locations

| File | Purpose |
|---|---|
| `src/styles/tokens.css` | The block below. Single source of truth |
| `src/app/globals.css` | Imports Tailwind and the tokens, then sets base styles |
| `src/app/layout.tsx` | Loads Inter and applies the saved theme before the first paint |
| `src/lib/constants.ts` | The few values that JavaScript needs, such as the reading line |

---

## tokens.css: Complete Token Definition

```css
/* src/styles/tokens.css */

/* 0. Registered colors, so one transition on the root blends the whole page. */
@property --paper {
  syntax: "<color>";
  inherits: true;
  initial-value: #0e172a;
}

@property --title {
  syntax: "<color>";
  inherits: true;
  initial-value: #e7eff9;
}

@property --copy {
  syntax: "<color>";
  inherits: true;
  initial-value: #a8b7cf;
}

@property --quiet {
  syntax: "<color>";
  inherits: true;
  initial-value: #97abc7;
}

@property --teal {
  syntax: "<color>";
  inherits: true;
  initial-value: #73e5d3;
}

@property --ink {
  syntax: "<color>";
  inherits: true;
  initial-value: #0c1b2e;
}

@property --fill {
  syntax: "<color>";
  inherits: true;
  initial-value: #a3f5e9;
}

@property --edge {
  syntax: "<color>";
  inherits: true;
  initial-value: #60748e;
}

@property --rule {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(162 187 221 / 0.19);
}

@property --tint {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(45 212 191 / 0.1);
}

@property --row {
  syntax: "<color>";
  inherits: true;
  initial-value: rgb(130 169 218 / 0.075);
}

@property --thumb {
  syntax: "<color>";
  inherits: true;
  initial-value: #445876;
}

/* Sun position between night (0) and day (1). */
@property --sun-rise {
  syntax: "<number>";
  inherits: true;
  initial-value: 0;
}

/* 1. Theme values. Dark is the default and the first-visit theme. */
:root,
[data-theme="dark"] {
  color-scheme: dark;
  --paper: #0e172a;
  --title: #e7eff9;
  --copy: #a8b7cf;
  --quiet: #97abc7;
  --teal: #73e5d3;
  --ink: #0c1b2e;
  --fill: #a3f5e9;
  --edge: #60748e;
  --rule: rgb(162 187 221 / 0.19);
  --tint: rgb(45 212 191 / 0.1);
  --row: rgb(130 169 218 / 0.075);
  --thumb: #445876;
  --focus: var(--title);

  --ridge-1: #364966;
  --ridge-2: #293e5f;
  --ridge-3: #213451;
  --ridge-4: #192c49;
  --ridge-5: #13243e;
  --bird: #a5b6cf;

  --spot-core: rgb(56 111 236 / 0.206);
  --spot-mid: rgb(40 103 225 / 0.09);

  /* Both discs are always drawn. Only their opacity changes with the theme. */
  --sun-night: linear-gradient(170deg, #ffb277 2%, #ff845d 54%, #e96d52 100%);
  --sun-day: linear-gradient(155deg, #ffca59, #fb8a3e);
  --sun-halo: rgb(255 132 93 / 0.53);
}

[data-theme="light"] {
  color-scheme: light;
  --paper: #faf8f1;
  --title: #14283c;
  --copy: #46596b;
  --quiet: #52687a;
  --teal: #086961;
  --ink: #fffef7;
  --fill: #0b554f;
  --edge: #8da49f;
  --rule: rgb(55 80 100 / 0.2);
  --tint: rgb(13 139 117 / 0.1);
  --row: rgb(63 133 134 / 0.07);
  --thumb: #b1c6c0;

  --ridge-1: #ebc7a9;
  --ridge-2: #c2ced0;
  --ridge-3: #97b4bb;
  --ridge-4: #69949e;
  --ridge-5: #426d7b;
  --bird: #4d697b;

  --spot-core: rgb(255 195 102 / 0.239);
  --spot-mid: rgb(255 195 102 / 0.129);
  --sun-halo: rgb(255 202 89 / 0.6);
}

/* 2. Layout-dependent values. The stacked layout is the base. */
:root {
  --type-name: clamp(1.875rem, 9.3cqw, 2.625rem);
  --type-about: 0.875rem;
  --type-body: 0.84375rem;
  --type-nav-tracking: 0.09em;
  --space-gutter: 5cqw;
  --space-panel-y: 30px;
  --space-title-intro: 21px;
  --space-intro-actions: 18px;
  --space-actions-nav: 15px;
  --space-sections: 42px;

  --sun-night-x: 66%;
  --sun-night-y: 46%;
  --sun-day-x: 63%;
  --sun-day-y: 23%;
  --sun-hit: 48px;
  --sun-disc: 78%;
}

@container portfolio (width >= 536px) {
  .portfolio-grid {
    --space-gutter: 6cqw;
  }
}

@container portfolio (width >= 700px) {
  @media (height >= 40rem) {
    .portfolio-grid {
      --type-name: clamp(2.375rem, 5.65cqw, 3.875rem);
      --type-about: clamp(0.8125rem, 1.5cqw, 0.9375rem);
      --type-body: clamp(0.78125rem, 1.36cqw, 0.875rem);
      --type-nav-tracking: 0.14em;
      --space-gutter: 4.3cqw;
      --space-panel-y: 6cqw;
      --space-title-intro: 14px;
      --space-intro-actions: 26px;
      --space-actions-nav: clamp(32px, 5.6cqw, 63px);
      --space-sections: clamp(54px, 7.5cqw, 80px);

      --sun-night-x: 34%;
      --sun-night-y: 48%;
      --sun-day-x: 37%;
      --sun-day-y: 19%;
      --sun-hit: max(54px, 17cqw);
      --sun-disc: 88%;
    }
  }
}

@container portfolio (width >= 876px) {
  @media (height >= 40rem) {
    .portfolio-grid {
      --space-gutter: 6cqw;
      --space-panel-y: 5.8cqw;
    }
  }
}

/* Short desktop windows, such as a 1366 x 768 laptop with browser toolbars. */
@container portfolio (width >= 700px) {
  @media (40rem <= height < 50rem) {
    .portfolio-grid {
      --type-name: clamp(2.375rem, min(5.65cqw, 6.4dvh), 3.875rem);
      --space-panel-y: min(5.8cqw, 6dvh);
      --space-actions-nav: 32px;
    }
  }
}

/* 3. Tailwind theme. Defaults are removed so only portfolio tokens exist. */
@theme {
  --color-*: initial;
  --font-*: initial;
  --text-*: initial;
  --font-weight-*: initial;
  --tracking-*: initial;
  --leading-*: initial;
  --radius-*: initial;
  --shadow-*: initial;
  --ease-*: initial;
  --animate-*: initial;
  --breakpoint-*: initial;
  --container-*: initial;

  --radius-thumb: 5px;
  --radius-row: 8px;
  --radius-tag: 24px;
  --radius-action: 50px;

  --ease-sunrise: cubic-bezier(0.36, 0, 0.18, 1);

  --spacing-name-title: 9px;
  --spacing-heading-content: 16px;
  --spacing-paragraph: 12px;
  --spacing-entries: 32px;
  --spacing-entry-body: 6px;
  --spacing-entry-tags: 12px;
}

@theme inline {
  --color-paper: var(--paper);
  --color-title: var(--title);
  --color-copy: var(--copy);
  --color-quiet: var(--quiet);
  --color-teal: var(--teal);
  --color-ink: var(--ink);
  --color-fill: var(--fill);
  --color-edge: var(--edge);
  --color-rule: var(--rule);
  --color-tint: var(--tint);
  --color-row: var(--row);
  --color-thumb: var(--thumb);
  --color-focus: var(--focus);

  --font-sans: var(--font-inter), system-ui, sans-serif;

  --text-name: var(--type-name);
  --text-name--line-height: 1.09;
  --text-name--letter-spacing: -0.064em;
  --text-name--font-weight: 730;

  --text-role: clamp(1.0625rem, 2.1cqw, 1.375rem);
  --text-role--line-height: 1.35;
  --text-role--letter-spacing: -0.035em;
  --text-role--font-weight: 550;

  --text-intro: clamp(0.875rem, 1.58cqw, 1rem);
  --text-intro--line-height: 1.55;
  --text-intro--font-weight: 400;

  --text-about: var(--type-about);
  --text-about--line-height: 1.65;
  --text-about--letter-spacing: -0.008em;
  --text-about--font-weight: 400;

  --text-section: 0.6875rem;
  --text-section--line-height: 1.5;
  --text-section--letter-spacing: 0.16em;
  --text-section--font-weight: 700;

  --text-nav: 0.6875rem;
  --text-nav--line-height: 1.6;
  --text-nav--letter-spacing: var(--type-nav-tracking);
  --text-nav--font-weight: 650;

  --text-entry: clamp(0.875rem, 1.58cqw, 1rem);
  --text-entry--line-height: 1.4;
  --text-entry--letter-spacing: -0.025em;
  --text-entry--font-weight: 600;

  --text-body: var(--type-body);
  --text-body--line-height: 1.58;
  --text-body--font-weight: 400;

  --text-action: clamp(0.75rem, 1.32cqw, 0.875rem);
  --text-action--line-height: 1.6;
  --text-action--letter-spacing: -0.015em;
  --text-action--font-weight: 600;

  --text-date: 0.6875rem;
  --text-date--line-height: 1.5;
  --text-date--letter-spacing: 0.02em;
  --text-date--font-weight: 550;

  --text-tag: 0.71875rem;
  --text-tag--line-height: 1.25;
  --text-tag--font-weight: 550;

  --spacing-gutter: var(--space-gutter);
  --spacing-panel-y: var(--space-panel-y);
  --spacing-title-intro: var(--space-title-intro);
  --spacing-intro-actions: var(--space-intro-actions);
  --spacing-actions-nav: var(--space-actions-nav);
  --spacing-nav-clearance: calc(var(--space-nav-height, 3.5rem) + var(--spacing-paragraph));
  --spacing-sections: var(--space-sections);
}

/* 4. Layout variants. Use these instead of viewport breakpoints. */
@custom-variant medium (@container portfolio (width >= 536px));

@custom-variant split {
  @container portfolio (width >= 700px) {
    @media (height >= 40rem) {
      @slot;
    }
  }
}

@custom-variant wide {
  @container portfolio (width >= 876px) {
    @media (height >= 40rem) {
      @slot;
    }
  }
}

/* 5. Motion values that CSS and tests both read. */
:root {
  --motion-nav: 240ms;
  --motion-sun: 1250ms;
  --motion-disc: 1000ms;
  --motion-paper: 850ms;
}

/* 6. The blend itself. Theme values change on <html>, so every token follows. */
:root {
  transition-duration: var(--motion-paper);
  transition-property:
    --paper, --title, --copy, --quiet, --teal, --ink, --fill, --edge, --rule, --tint, --row, --thumb;
  transition-timing-function: var(--ease-sunrise);
}
```

Tailwind's default `--spacing` step of 4px stays available for small internal gaps, such as `gap-2`. Use a named spacing token wherever the table under Spacing defines one.

---

## Component Library Alias Layer

Not applicable: no component library is used, so there are no third-party token names to map.

---

## Font Setup and Base Styles

Inter is loaded once in `src/app/layout.tsx` as a variable font. The design uses weights 550, 650 and 730, which only exist in the variable version, so never list fixed weights.

```tsx
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
```

```css
/* src/app/globals.css */
/* biome-ignore-all lint/complexity/noImportantStyles: reduced motion must win over every utility. */
@import "tailwindcss";
@import "../styles/tokens.css";

@layer base {
  html {
    background: var(--paper);
    scroll-behavior: smooth;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  body {
    font-family: var(--font-inter), system-ui, sans-serif;
    color: var(--copy);
  }

  :focus-visible {
    outline: 2px solid var(--focus);
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      scroll-behavior: auto !important;
      transition-duration: 0s !important;
      animation-duration: 0s !important;
    }
  }
}

@layer components {
  .portfolio {
    container: portfolio / inline-size;
    position: relative;
    z-index: 1;
    max-width: 1200px;
    margin-inline: auto;
  }

  /* Split layout: the grid is the only scroll area. It reaches the window edges, */
  /* and equal padding keeps its content inside the 1200px container. */
  @container portfolio (width >= 700px) {
    @media (height >= 40rem) {
      .portfolio-grid {
        height: 100dvh;
        overflow-y: auto;
        margin-inline: calc(50% - 50vw);
        padding-inline: calc(50vw - 50%);
        scroll-behavior: smooth;
        scrollbar-width: thin;
        scrollbar-color: var(--thumb) transparent;
      }
    }
  }
}
```

The focus ring color `--focus` is **derived**. `design.md` asks for a distinct 2px ring with a 3px offset and gives no color. It uses the title color, because teal reaches only 1.16:1 to 4.14:1 against the light-mode ridges.

---

## App Wiring

One stylesheet, imported once in `src/app/layout.tsx`. `src/` is the only folder that contains class names, and Tailwind finds it without extra `@source` lines.

The outer wrapper is the query container, and the grid sits directly inside it:

```tsx
<div className="portfolio">            {/* container: portfolio / inline-size; max 1200px */}
  <div className="portfolio-grid">     {/* receives the layout-dependent tokens */}
```

An element cannot query itself. If the layout tokens were set on `.portfolio`, they would never change.

---

## Tokens in TypeScript

JavaScript reads no colors. It needs only these values, from `src/lib/constants.ts`:

| Constant | Value | Source |
|---|---|---|
| `READING_LINE_RATIO` | 0.29 | `design.md` |
| `END_TOLERANCE_PX` | 2 | `design.md` |
| `THEME_STORAGE_KEY` | `"portfolio-theme"` | derived |

Layout thresholds and durations exist only in CSS. JavaScript never repeats them.

---

## Color Usage Guide

### Page layout

| Element | Class |
|---|---|
| Page background | `bg-paper` on `<html>` only |
| Columns, sections, entries at rest | No background |
| Sticky navigation, stacked layout | `bg-paper`, so text does not show through |
| Section rule | `bg-rule`, 1px tall |

### Text

| Element | Class |
|---|---|
| Name, titles, emphasized words, active navigation | `text-title` |
| Paragraphs and descriptions | `text-copy` |
| Dates, idle navigation, quiet icons | `text-quiet` |
| Text links, tag text, hovered entry titles | `text-teal` |
| Text on the primary button | `text-ink` |

### Call to action

| Element | Resting | Hover and focus |
|---|---|---|
| View my work | `bg-teal text-ink border-teal` | `bg-fill border-fill` |
| Download résumé | `text-title border-edge`, transparent fill | `text-teal border-teal bg-tint` |

### Selection states

| State | Treatment |
|---|---|
| Current section, split layout | Line extends from 29px to 58px and turns teal; label uses `text-title` |
| Current section, stacked layout | 2px teal underline; label uses `text-title` |
| Hovered or focused entry, or one with an open dialog | `bg-row`, title in `text-teal` |

### Status

Not applicable: there are no success, warning or error states, because nothing is submitted or loaded after the first paint.

### Orange and gold rules

| Allowed | Never |
|---|---|
| The sun disc and its halo | Buttons, links, tags or headings |
| The warm spotlight in light mode | A marker for the current section |

### Landscape colors

| Element | Token |
|---|---|
| Ridges, farthest to nearest | `--ridge-1` to `--ridge-5` |
| Birds | `--bird` |
| Sun disc in dark and light mode | `--sun-night`, `--sun-day` |
| Sun halo on hover and focus | `--sun-halo` (derived) |
| Contour lines | `color-mix(in srgb, var(--title) 14%, transparent)` (derived) |

### Measured contrast

Calculated from the token values during planning. "Worst case" is a hovered entry under the brightest part of the spotlight. WCAG AA asks for 4.5:1 for text of this size.

| Text | Dark, page | Dark, worst case | Light, page | Light, worst case |
|---|---|---|---|---|
| `title` | 15.42 | 10.77 | 14.13 | 11.88 |
| `copy` | 8.80 | 6.15 | 6.81 | 5.72 |
| `quiet` | 7.63 | 5.33 | 5.46 | 4.59 |
| `teal` | 11.81 | 8.25 | 6.17 | 5.18 |
| `teal` on a `tint` tag | 9.82 | 6.76 | 5.46 | 4.63 |
| `ink` on `teal` | 11.45 | Same | 6.48 | Same |

- `quiet` text on `tint` drops to 4.10 in light mode. Never combine them.
- The secondary button outline is 3.73 in dark mode and 2.49 in light mode. The label identifies the button without it. Never rely on the outline alone.
- The focus ring is at least 7.87:1 against every dark ridge. In light mode it is 2.65:1 against the nearest ridge, so nothing focusable may sit there.

---

## Typography Utilities

| Element | Class | Size | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Name | `text-name` | 38px / 5.65cqw / 62px | 730 | 1.09 | -0.064em |
| Professional title | `text-role` | 17px / 2.1cqw / 22px | 550 | 1.35 | -0.035em |
| Profile introduction | `text-intro` | 14px / 1.58cqw / 16px | 400 | 1.55 | normal |
| About paragraphs | `text-about` | 13px / 1.5cqw / 15px | 400 | 1.65 | -0.008em |
| Section headings | `text-section uppercase` | 11px | 700 | 1.5 | 0.16em |
| Navigation | `text-nav uppercase` | 11px | 650 | 1.6 | 0.14em |
| Role and project titles | `text-entry` | 14px / 1.58cqw / 16px | 600 | 1.4 | -0.025em |
| Entry descriptions | `text-body` | 12.5px / 1.36cqw / 14px | 400 | 1.58 | normal |
| Action labels | `text-action` | 12px / 1.32cqw / 14px | 600 | 1.6 | -0.015em |
| Dates | `text-date` | 11px | 550 | 1.5 | 0.02em |
| Technology tags | `text-tag` | 11.5px | 550 | 1.25 | normal |

Three values are the minimum, the fluid preference and the maximum of a `clamp()`. One `cqw` is 1% of the portfolio container's width. Overrides for the stacked layout are at the end of this file.

### Browser text size

Visitors can raise the default text size in their browser. Pixel sizes ignore that setting, so every size above is written in `rem` in `tokens.css` (11px is `0.6875rem`). Never write a font size in `px`, and never give a text container a fixed height.

---

## Spacing

| Token | Split layout | Stacked layout | Use |
|---|---|---|---|
| `gutter` | 6cqw; 4.3cqw from 700 to 875px | 6cqw; 5cqw up to 535px | Outer page padding |
| `panel-y` | 5.8cqw; 6cqw from 700 to 875px | 30px | Top of the name and of About, end of the reading column |
| `name-title` | 9px | 9px | Name to title |
| `title-intro` | 14px | 21px | Title to introduction |
| `intro-actions` | 26px | 18px | Introduction to buttons |
| `actions-nav` | `clamp(32px, 5.6cqw, 63px)` | 15px | Buttons to navigation |
| `sections` | `clamp(54px, 7.5cqw, 80px)` | 42px | Between sections |
| `heading-content` | 16px | 16px | Section heading to content |
| `paragraph` | 12px | 12px | Between paragraphs |
| `entries` | 32px | 32px | Between experience or project entries |
| `entry-body` | 6px | 6px | Entry title to description |
| `entry-tags` | 12px | 12px | Description to tags |

### Layout constants

| Constant | Value | Source |
|---|---|---|
| Maximum container width | 1200px | `design.md` |
| Two-column threshold | Container 700px | `design.md` |
| Wide proportions | Container 876px: 48% and 52%, instead of 47% and 53% | `design.md` |
| Medium stacked threshold | Container 536px | `design.md` |
| Two-column minimum height | Window 40rem, which is 640px at the default text size | derived |
| Short desktop range | Window 40rem up to 50rem, 640 to 799px at the default text size | derived |
| Padding beside the column gap | 2cqw each side; profile side 1cqw from 700 to 875px | `design.md` |
| Introduction width | 31ch | `design.md` |
| Entry columns | 24% for dates or thumbnail, 4.3% gap, remainder for text | `design.md` |
| Entry highlight | Extends 10px vertically and 12px horizontally | `design.md` |
| Navigation row, split layout | 39px tall, 13px between line and label | `design.md` |
| Smallest touch target | 44px; 48px for the sun | `design.md` |

**Why the short desktop range exists.** `design.md` asks for the artwork to shrink first, then for a switch to the stacked layout. With a two-line name at full size, the profile text alone is about 640px tall. A 1366 × 768 laptop shows roughly 650px of page, which left no space for the landscape or the sun. In this range, the name and the vertical gaps also shrink with the window height. In the prototype, the landscape stayed at least 148px tall at every two-column size tested.

**Why the height thresholds use `rem`.** In a media query, `rem` follows the text size chosen in the browser. The pinned profile cannot scroll, so at a 32px text size its contact links ended up below a 900px window. With `40rem`, larger text switches to the stacked layout before anything clips.

These numbers were measured with a 21-character name and a three-line introduction. Measure again with the approved content in build-plan item 05.

---

## Radius

| Class | Value | Use |
|---|---|---|
| `rounded-thumb` | 5px | Project thumbnails |
| `rounded-row` | 8px | Highlighted entries |
| `rounded-tag` | 24px | Technology tags |
| `rounded-action` | 50px | The two buttons |
| `rounded-full` | Full circle | The sun button |

---

## Elevation

| Class | Use |
|---|---|
| None | Everything |

The design separates content with alignment, spacing and type, not with shadows. The sun's halo is light, not elevation, and is the only `box-shadow` in the project.

---

## Z-Index Scale

| Layer | Value | Elements |
|---|---|---|
| Spotlight | 0 | `Spotlight`, outside the portfolio container |
| Page content | 1 | The portfolio container |
| Sun disc | 1, inside the scene | Behind the ridges |
| Ridges and birds | 2, inside the scene | Decorative |
| Sun button | 3, inside the scene | Above the artwork, so its focus ring is complete |
| Sticky navigation | 10, inside the container | Stacked layout only |
| Skip link | 100 | Visible only while focused |

---

## Motion Tokens

| Token | Value | Use |
|---|---|---|
| `--motion-nav` | 240ms | Navigation lines, chevrons, hover changes, sun lift |
| `--motion-sun` | 1250ms | Sun path and ridge colors |
| `--motion-disc` | 1000ms | Disc color crossfade |
| `--motion-paper` | 850ms | Page colors |
| `--motion-dialog` | 320ms | Opening and closing a project dialog |
| `--motion-enter` | 1300ms | Each part of the entrance. The ridges and the sun take twice as long |
| `--motion-enter-step` | 120ms | Delay between one part and the next |
| `--ease-sunrise` | `cubic-bezier(.36, 0, .18, 1)` | Sun path, ridges, page colors |
| `--ease-enter` | `cubic-bezier(.22, 1, .36, 1)` | Entrance and dialog panel |

- With reduced motion, every duration is 0 and smooth scrolling is off.
- An element with its own `color` transition, such as a navigation label, trails the page blend by up to 240ms. That is expected and settles before the sun stops.

---

## Component Tokens

Class recipes. The entries in `ui-registry.md` must match these.

### Layout shell

- Grid: `split:grid-cols-[47%_53%] wide:grid-cols-[48%_52%]`. The horizontal padding on the scroll surface centers both tracks together.
- Profile: `split:pr-[1cqw] wide:pr-[2cqw]` inside the gap. The introduction is `max-w-[31ch]`. Reading column: `pt-[26px] split:pt-panel-y split:pl-[2cqw]`.
- Sticky boundary: `split:-mb-px` (derived). A one-pixel allowance keeps the profile pinned when the browser rounds a fractional scroll height up to a whole pixel at the end of the grid.
- Landscape slot: `mt-[8px] h-[115px]` in the stack. On medium stacked containers, reserve the right two fifths for the band (derived). At split sizes, keep a 16px gap below contacts and fit the 2:1 block inside the remaining space. A maximum width of `200cqh` inside the slot is twice its height (derived).
- Skip link: `z-[100]`, inset by the 16px heading gap, with the primary action colors and 44px minimum height.
- Temporary blocks reuse the 4px spacing step, fractional widths, `row`, `rule` and `tint`. A project block uses `aspect-[330/204]` and an entry row uses `grid-cols-[24%_1fr] gap-x-[4.3%]`. The blocks are decorative.

### Buttons

```
Shared:     inline-flex min-h-11 items-center gap-2 rounded-action border text-action
            px-[clamp(12px,1.6cqw,19px)]; trailing Lucide icon at 16px
Primary:    border-teal bg-teal text-ink; hover and focus: border-fill bg-fill
Secondary:  border-edge bg-transparent text-title; hover and focus: border-teal bg-tint text-teal
Pair:       flex flex-wrap; gap 10px, 8px on compact widths, 6px below 348px
```

### Inputs

Not applicable: the page has no form fields.

### Entries

```
Entry:            grid, 24% | 4.3% gap | remainder
Experience:       up to 535px, one column with the date 5px above the title
Entry highlight:  absolute, extends 10px and 12px, rounded-row, bg-row, no layout shift
Title:            text-entry text-title; teal while highlighted
Body:             text-body text-copy mt-entry-body
Tags:             mt-entry-tags
Thumbnail:        rounded-thumb, aspect ratio 330 / 204
```

### Technology tags

```
Tag:   inline-flex rounded-tag bg-tint text-tag text-teal px-2.5 py-[5px]
List:  flex flex-wrap gap-1.5; a real <ul>
```

### Lists

```
Experience and Projects:  <ol> or <ul> without markers; space between entries: entries (32px)
```

### Navigation

```
Split link:    flex h-[39px] items-center gap-[13px] text-nav uppercase text-quiet
Split line:    29px × 1px, current color; active 58px, teal
Stacked row:   sticky top-0 z-10 flex flex-wrap bg-paper px-gutter
Stacked link:  min-h-11; active: 2px teal underline
Focus clearance (derived): links and buttons use the same clearance as scroll-margin above, and the 12px paragraph gap below. In the split layout both are 12px. The scroll area draws its own ring 2px inside the window.
Anchor clearance (derived): scroll-mt-nav-clearance uses the measured navigation height plus the paragraph gap. The fallback is one 44px row and 6px above and below for the focus ring, scaled with browser text.
Active label:  text-title
Hover, focus:  brighten the label only; never move the active marker
```

### Sun and landscape

```
Scene:     container: scene / size; aspect ratio 2 / 1; right edge fades from 63% to 100%
Edge masks (derived): soften the outer edge by the width of the page margin, capped at 16% of the artwork. The stacked band mirrors the horizontal mask and fades vertically from 63% to its bottom.
Contours (derived): 1 SVG unit strokes use the contour color above. Coordinates are local to the 600 × 300 artwork.
Split:     fills the space left under the contact links, up to 48cqw wide, anchored bottom left
Stacked:   115px tall, mirrored, bottom edge fades out, 8px below the window edge (derived)
Position:  between --sun-night-x/y and --sun-day-x/y, measured to the center of the disc. The registered number --sun-rise (derived) runs from 0 to 1 and is the only part that transitions
Button:    --sun-hit square, transparent, on top of the artwork
Disc:      --sun-disc of the button size
Hover:     disc lifts 4px and scales to 1.06 with a halo; the button does not move
Halo (derived): glow uses a 32px blur from the entries spacing token. Reduced motion keeps the glow without the lift or scale.
```

Inside the scene, `cqw` means 1% of the scene, because the scene is its own container. Outside it, `cqw` means 1% of the portfolio.

### Spotlight

```
Layer:     fixed inset-0, z 0, pointer-events none, aria-hidden
Gradient:  circle, 385px radius, at --spot-x (18%) and --spot-y (16%)
Stops:     --spot-core at 0, --spot-mid at 46%, transparent at 100%
```

### Contact links

```
Row:    pt-1.5 split:pt-0 (derived), so the sticky row does not cover the focus rings; -ml-[11px] aligns the marks with the text
Link:   grid size-11 place-items-center
Email:  Lucide Mail icon, 20px, in the color of the marks
Hover:  a mouse lifts the link 2px
Marks:  official GitHub and LinkedIn files, 21px tall, painted with --mark: white in dark mode, black in light mode
```

### Project dialog

```
Layer:     fixed inset-0, 100dvh, 16px padding, --scrim and a 6px blur on ::backdrop
Panel:     w-full max-w-[34rem], rounded-panel, border-edge, bg-paper, centered
Image:     330 / 204, at most 27dvh tall, cropped from the bottom
Close:     size-11, border-edge, bg-paper, sticky at the top right
Motion:    fades over --motion-dialog; the panel rises 24px and grows from 95%
```

Sheets and toasts are not used.

---

## Chart Defaults

Not applicable: the page has no charts.

---

## Invariants

- No color value appears outside `tokens.css`, except inside `opengraph-image.png`, `icon.svg` and the official brand marks.
- No default Tailwind color, type, radius, shadow or breakpoint classes.
- Arbitrary values are allowed only where this file lists them.
- Font sizes use `rem`. Fluid parts use `cqw`.
- Layout changes use `medium`, `split` and `wide`, never viewport breakpoints. The one exception holds the page behind a dialog, because `<html>` is outside the container.
- Orange and gold belong to the sun and its light.
- Any new token is added here first, with its source or the word "derived", and noted in `progress-tracker.md`.

---

## Stacked Layout Configuration

These values replace the split values. They are already in `tokens.css`, where the stacked layout is the base.

| Token | Value | Role |
|---|---|---|
| `--type-name` | `clamp(30px, 9.3cqw, 42px)` | Name |
| `--type-about` | 14px | About paragraphs |
| `--type-body` | 13.5px | Entry descriptions |
| `--type-nav-tracking` | 0.09em | Navigation tracking |
| `--sun-night-x`, `--sun-night-y` | 66%, 46% | Sun in dark mode |
| `--sun-day-x`, `--sun-day-y` | 63%, 23% | Sun in light mode |
| `--sun-hit`, `--sun-disc` | 48px, 78% | Sun target and visible disc |

Other stacked measurements:

| Relationship | Value |
|---|---|
| Date above title, up to 535px | 5px |
| Navigation and contact links to About | 26px |
| Landscape height | 115px |
