# Developer portfolio design reference

## Purpose and scope

A recruiter should be able to identify the developer, understand their strongest work, download a résumé, and find a contact link on one page. Give the name and work the strongest visual emphasis. The sun in the mountain scene switches the entire site between night and day.

Use this file as the primary design reference when customizing the project’s Markdown templates. Keep it unchanged and exclude it from the generated context files. Preserve the templates’ structure. Follow explicit owner instructions if they differ from this reference.

| Context file | What to carry over |
|---|---|
| `ui-tokens.md` | Color roles, typography, spacing, breakpoints, radii, and motion values |
| `ui-rules.md` | Composition, responsive behavior, focus, scrolling, theme changes, and content constraints |
| `ui-registry.md` | Components, visible content, actions, and interaction states |
| `architecture.md` and `build-plan.md` | Scroll ownership, theme persistence, asset dependencies, and checks for each interaction |

**Production behavior.** Keep the latest sunrise preview’s visual treatment. The published site uses a real PDF download, verified contact links, a saved theme preference, and normal document scrolling on mobile. The preview’s sample résumé panel, fictional identity, example projects, and fixed embed heights are demonstration details.

## 1. Composition

Use one continuous background across the page. Keep the content centered within a maximum width of 1200px. Align the name and About heading at the top. Leave the space between columns open. Separate entries through alignment, spacing, and typography. Reserve surface fills for interactive states and small technology tags.

**Left profile, top to bottom**

1. Start directly with the owner’s name as the only `h1`. Omit location, time, introductory labels, and the orange period.
2. Show the professional title and a short statement explaining what the developer builds and who benefits. Aim for two or three lines within 31ch.
3. Place **View my work** and **Download résumé** side by side, in that order.
4. Stack **About**, **Experience**, and **Projects** vertically. Give each label a leading horizontal line.
5. Group verified GitHub, LinkedIn, and email links below the navigation. Use quiet, individually labeled icons with room for keyboard focus.
6. Anchor the mountain scene to the lower-left edge. Keep the sun reachable and clear of text, links, and buttons.

**Right reading column**

Keep About, Experience, and Projects in a continuous, stable document order. Each section begins with a small uppercase heading followed by a thin line. On a typical desktop, show the introduction and the start of Experience together. End Projects with a quiet **Back to top** link and an upward arrow.

## 2. Responsive layout

All widths refer to the portfolio container. One `cqw` equals 1% of its width. Preserve these proportions when translating the design into responsive styles.

| Container width | Layout | Outer gutter | Vertical spacing |
|---|---|---|---|
| 876px and wider | 48% profile, 52% reading column | 6cqw | 5.8cqw top and bottom reading padding |
| 700–875px | 47% profile, 53% reading column | 4.3cqw | 6cqw top and bottom reading padding |
| 536–699px | Stacked profile, compact landscape, horizontal navigation, then sections | 6cqw | 30px above name, 26px before content |
| 535px and narrower | Same stack, with experience dates above titles | 5cqw | 5px between date and title |

On desktop, fit the layout to the available viewport height. Keep the profile stationary and make the right column the only vertical scroll region. Apply 2cqw of inner padding on each side of the column gap, reducing the profile side to 1cqw at 700–875px. Use a thin scrollbar with a transparent track and a rounded thumb. The preview uses a 6px thumb width. Keep its keyboard focus visible.

On narrow screens, remove the panel height and internal overflow. Use the page as the single scroll surface. Keep the section links accessible as the reader scrolls, with enough clearance above each anchor for any sticky navigation. Place the compact landscape at the upper right of the profile. Keep the sun outside the name’s text bounds. Let long names wrap and move the artwork clear if needed. At large zoom or short viewport heights, shrink the artwork first, then switch to the stacked layout before anything clips.

## 3. Color tokens

Use semantic CSS custom properties so components share the same palette. Start in dark mode on the first visit. Teal indicates actions and selection. Reserve orange and gold for the sun and its light.

| Token | Dark | Light | Use |
|---|---|---|---|
| `--paper` | `#0E172A` | `#FAF8F1` | Page background |
| `--title` | `#E7EFF9` | `#14283C` | Name, titles, emphasized text, active navigation |
| `--copy` | `#A8B7CF` | `#46596B` | Paragraphs and descriptions |
| `--quiet` | `#97ABC7` | `#52687A` | Dates, inactive navigation, social icons |
| `--teal` | `#73E5D3` | `#086961` | Primary action, selected line, tag text, links |
| `--ink` | `#0C1B2E` | `#FFFEF7` | Text and icon on the primary action |
| `--fill` | `#A3F5E9` | `#0B554F` | Primary action on hover and focus |
| `--edge` | `#60748E` | `#8DA49F` | Secondary button outline |
| `--rule` | `rgba(162,187,221,.19)` | `rgba(55,80,100,.2)` | Decorative section rules |
| `--tint` | `rgba(45,212,191,.1)` | `rgba(13,139,117,.1)` | Tags and secondary action hover |
| `--row` | `rgba(130,169,218,.075)` | `rgba(63,133,134,.07)` | Hovered, focused, or expanded entries |
| `--thumb` | `#445876` | `#B1C6C0` | Scrollbar thumb |

Keep the résumé label legible independently of its outline. Use a distinct 2px focus ring with a 3px offset. Check focus visibility over both the spotlight and mountain artwork.

## 4. Typography and spacing

Use variable Inter with `system-ui, sans-serif` fallbacks. Use sentence case for actions and natural capitalization for names and project titles. In the size column, three values represent the minimum, fluid preference, and maximum for CSS `clamp()`.

| Element | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Name | 38px / 5.65cqw / 62px | 730 | 1.09 | -0.064em |
| Professional title | 17px / 2.1cqw / 22px | 550 | 1.35 | -0.035em |
| Profile introduction | 14px / 1.58cqw / 16px | 400 | 1.55 | normal |
| About paragraphs | 13px / 1.5cqw / 15px | 400 | 1.65 | -0.008em |
| Section headings | 11px | 700 | 1.5 | 0.16em |
| Navigation | 11px | 650 | 1.6 | 0.14em |
| Role and project titles | 14px / 1.58cqw / 16px | 600 | 1.4 | -0.025em |
| Entry descriptions | 12.5px / 1.36cqw / 14px | 400 | 1.58 | normal |
| Action labels | 12px / 1.32cqw / 14px | 600 | 1.6 | -0.015em |
| Dates | 11px | 550 | 1.5 | 0.02em |
| Technology tags | 11.5px | 550 | 1.25 | normal |

Mobile overrides use `clamp(30px, 9.3cqw, 42px)` for the name, 14px for About, 13.5px for descriptions, and 0.09em tracking for navigation. Allow text to scale with browser settings.

| Relationship | Default | Stacked layout |
|---|---|---|
| Name to title, title to introduction | 9px, then 14px | 9px, then 21px |
| Introduction to actions | 26px | 18px |
| Actions to navigation | `clamp(32px, 5.6cqw, 63px)` | 15px |
| Between sections | `clamp(54px, 7.5cqw, 80px)` | 42px |
| Heading to content, between paragraphs | 16px, then 12px | Same |
| Between experience or project entries | 32px | Same |
| Entry title to description, description to tags | 6px, then 12px | Same |

## 5. Components and states

### Profile actions

Use pill shapes with a 50px radius, 44px minimum height, a 1px border, and a 16px trailing icon. Use Lucide’s ArrowDown and Download icons. Set horizontal padding to `clamp(12px, 1.6cqw, 19px)` on wide screens. Leave 10px between actions. Reduce the gap to 8px on compact widths and 6px below 348px. Wrap the pair if a label would clip. Keep both labels visible.

| Action | Resting state | Hover or focus | Activation |
|---|---|---|---|
| View my work | Teal fill, ink text, down arrow | Change fill to `--fill` | Scroll to `#projects` |
| Download résumé | Transparent, title text, edge outline, download icon | Teal label and outline over tint | Download the owner’s PDF directly |

Use a same-origin PDF link with a meaningful download filename. Track a missing PDF as a required asset. Never publish a sample document or a dead link. Omit unverified contact destinations.

### Section navigation

Use anchor targets `#about`, `#experience`, and `#projects`. Keep the headings and content mounted in the same order throughout navigation.

- **Desktop.** Use 39px rows with a 13px gap between line and label. Idle lines are 29px long and 1px thick. The active line extends to 58px and turns teal. The label brightens to the title color.
- **Mobile.** Use a horizontal row with 44px touch targets and a 2px teal underline beneath the current item. Allow wrapping at narrow widths.
- **Hover and focus.** Brighten the targeted label without moving the active marker. Animate line length and color over 240ms.

Track the actual scroll surface. Place an imaginary reading line 29% down the visible reading area. Select the last section whose heading has reached that line. Default to About at the top. When a scrollable surface reaches its end within 2px, select Projects even if that section is short. Apply `aria-current="location"` to exactly one link.

Recalculate while scrolling in either direction, after resizing, and when project details or images change the layout. Navigation clicks and **View my work** should move the scroll position, with the highlight following the visible section. **Back to top** returns the active scroll surface to its beginning.

### Reading column

Use a 1px rule extending from 15px after each uppercase section heading. Keep entries flat at rest. For interactive rows, reveal `--row` with an 8px radius and a teal title on hover, keyboard focus, or expansion. Extend the highlight 10px vertically and 12px horizontally without shifting the layout.

- **About.** Use two or three short paragraphs in the first person. Cover current work, the problems the developer enjoys solving, and one personal detail. Emphasize only a few phrases.
- **Experience.** Present roles in reverse chronological order. Use 24% of the row for dates, a 4.3% gap, and the remainder for the role, organization, contribution, outcome, and technologies. Stack dates above titles on narrow screens.
- **Projects.** Put a thumbnail in the same 24% column. Preserve the preview’s 330 × 204 aspect ratio and 5px radius. Give each project a title, short problem statement, and tags. Expand inline to explain the owner’s contribution and result. Use a real disclosure button with `aria-expanded` and `aria-controls`. Rotate its chevron 180° when open. Place verified demo and repository links outside the button.
- **Technology tags.** Use teal text on tint, 24px radius, 5px vertical and 10px horizontal padding, and 6px gaps. Wrap naturally. Treat these as labels.

## 6. Interactive landscape

The sun is the only theme switch. Build a quiet, layered mountain scene with five ridges, fine contour lines, and three small birds. Keep the ridges stationary. The low sun should be visibly tucked behind the far ridge, with enough exposed area to recognize and select it.

| Detail | Dark mode | Light mode |
|---|---|---|
| Desktop sun center | 34% from left, 48% from top | 37% from left, 19% from top |
| Mobile sun center | 66% from left, 46% from top | 63% from left, 23% from top |
| Sun gradient | 170°, `#FFB277` at 2%, `#FF845D` at 54%, `#E96D52` at 100% | 155°, `#FFCA59` to `#FB8A3E` |
| Ridges, farthest to nearest | `#364966`, `#293E5F`, `#213451`, `#192C49`, `#13243E` | `#EBC7A9`, `#C2CED0`, `#97B4BB`, `#69949E`, `#426D7B` |
| Bird silhouettes | `#A5B6CF` | `#4D697B` |
| Accessible action label | Switch to light mode | Switch to dark mode |

Measure the sun’s center relative to the artwork. On desktop, use a 2:1 landscape, about 48% of the portfolio width. Fade its right edge from 63% to fully transparent at 100%. On mobile, mirror the ridges, use a compact 115px-high scene, and fade the bottom into the page.

Use a native button. On desktop, the hit target is the larger of 54px and 17% of the scene width. The visible disc occupies 88% of the target. On mobile, use a 48px target with a 78% disc. Keep decorative layers out of the accessibility tree and let pointer events pass through them to the button.

1. **Hover or focus.** Give the sun a warm halo, lift the disc 4px, and scale it to 1.06. Keep the hit target stable. Hover alone never changes the theme.
2. **Activate.** Click, tap, Enter, or Space raises the sun and transitions the palette to daylight. Use 1250ms and `cubic-bezier(.36, 0, .18, 1)` for its path and the ridge crossfade. Blend the page background over 850ms and the disc color over 1000ms.
3. **Reverse.** Activate again to set the sun and restore dark mode. A click during a transition should reverse from the current position. Preserve scroll position, focus, expanded projects, and the active section.
4. **Return visit.** Restore the saved theme before the first paint when possible. Skip the sunrise on load. If storage is unavailable, keep the switch usable for the current visit.

## 7. Cursor spotlight and motion

Keep the system cursor. Paint one soft, borderless radial gradient behind both columns. Start its center at 18% from the left and 16% from the top until a pointer moves.

| Mode | Gradient stops at a 385px radius |
|---|---|
| Dark | `rgba(56,111,236,.206)` at center, `rgba(40,103,225,.09)` at 46%, transparent at 100% |
| Light | `#FFC3663D` at center, transparent at 100% |

For a fine pointer with hover, update the gradient center from pointer coordinates at most once per animation frame. Position it relative to the shared background so it stays under the pointer as the right column scrolls. Set the overlay to `pointer-events: none`. Keep the glow subtle enough to preserve text contrast and leave selection and clicks unaffected.

Disable tracking on touch input. With reduced motion enabled, use a static background, switch themes instantly, scroll immediately, and suppress movement of the disc, navigation lines, and chevrons. Keep every control and selected state visible.

## 8. Review checklist

These checks describe the intended site. Leave implementation status in the progress tracker.

- [ ] At 1440px and 1024px, the profile stays in view while the right side scrolls. A second page scrollbar never appears.
- [ ] At 700px and 699px, the layout changes cleanly. At 390px and 320px, the name, sun, buttons, and navigation remain usable without horizontal scrolling.
- [ ] Scrolling down highlights About, Experience, then Projects. Scrolling up reverses the sequence. A short last section still activates at the bottom.
- [ ] While reading Experience, switch to light mode and back. The same text stays in place. Reloading restores the last selection.
- [ ] Keyboard and touch users can operate the sun and project disclosures. Active navigation is distinguishable by shape as well as color.
- [ ] Both themes remain readable under the brightest part of the spotlight. Reduced motion disables travel and smooth scrolling.
- [ ] The actual PDF downloads in one action. Contact links, project links, dates, claims, and images are owner-approved. No fictional preview content remains.
