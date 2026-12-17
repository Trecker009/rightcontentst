# RightContent design system: developer knowledge transfer

Audience: a developer picking this up cold. Read this first, then [design-tokens.md](./design-tokens.md) and [components.md](./components.md).

## 1. What this is

A working prototype of the RightContent product UI (AI article generation, SEO scoring, scheduling, social posts) built as a design system plus real screens. It reproduces the functionality that is live today and changes only layout, structure and visual design. **No new product functionality was added.**

Hard constraints from the brief, still in force:

- The primary colour is **`#6C3CFF`** and does not change, in either mode.
- Icons are **outline only**: one stroke weight (1.75), no filled glyphs, no emoji.
- Light and dark must both work with no per-screen overrides.

## 2. Stack

| Layer | Choice |
| --- | --- |
| Framework | React 19, TypeScript, Vite |
| Component base | [Astryx](https://astryx.atmeta.com) (`@astryxdesign/core` 0.7.x) with the neutral theme as parent |
| Theme | `src/themes/rightcontent/rightcontentTheme.ts` extends neutral |
| Type | Geist Variable (body, headings), Geist Mono Variable (code) |
| Icons | Lucide outline icons through the theme registry; Font Awesome brand marks for channel logos only |
| Routing | Hash router, `src/rc/router.ts` (no router library) |
| Lint | oxlint |

Setup:

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # tsc -b && vite build
npm run lint
```

Node 22.13+ is needed for the Astryx CLI (`npx astryx ...`). `AGENTS.md` carries the Astryx rules for AI coding agents.

## 3. Folder map

```
src/
  main.tsx                    entry: wraps <App/> in Astryx <Theme theme={rightcontentTheme}>
  index.css                   layer order, imports, RightContent-specific overrides (.rc-ink, .rc-green, .rc-seg, ...)
  tokens.css                  repo-owned aliases + scales (space, text, motion, z-index, layout)
  base.css                    resets and accessibility floor (focus ring, reduced motion, overflow clip)
  themes/rightcontent/
    rightcontentTheme.ts      THE theme: accent, typography scale, radii, control sizes, icon sizes
    icons.tsx                 maps every Astryx built-in icon to a Lucide outline icon (ICON_STROKE = 1.75)
  rc/                         product components built on Astryx (see components.md)
  screens/                    one file per route
tokens/
  rightcontent.tokens.json    source of truth for light/dark values (generated outputs below)
  rightcontent.tokens.css     portable light-dark() custom properties
scripts/build-tokens.mjs      regenerates the CSS and docs/design-tokens.md, and measures contrast
docs/                         this documentation
```

## 4. How light and dark mode work

There is **no toggle and no theme class**. Astryx emits every colour as a CSS `light-dark(light, dark)` pair and sets `color-scheme: light dark` on the root, so the browser follows the OS `prefers-color-scheme`.

Consequences for developers:

1. **Never write a hex or rgb value in a component or screen.** Use a token. The only hex values in `src/` are the theme's own (`BRAND_PRIMARY`, `--color-on-accent`). This was audited: a search for hex/rgb/hsl outside `tokens.css` and the theme returns nothing.
2. **Do not branch on mode in JS.** If you think you need to, you need a new token.
3. **Pinned tokens** hold the same value in both modes on purpose: `--color-accent`, `--color-on-accent`, `--color-focus` (`#6C3CFF` / `#FFFFFF` / `#6C3CFF`). The brand fill never shifts.
4. **Tints are paired, not inverted.** Light mode uses a pale fill with a dark label (`--color-background-green` + `--color-text-green`); dark mode uses a deep fill with a light label. Always pick the fill and label as a pair from the same hue (green, blue, red, yellow, purple, pink, orange, teal, cyan, gray).
5. Translucent tokens (`--color-border`, `--color-overlay*`, `*-muted` in dark) are composited over the surface they sit on, so contrast depends on the layer beneath. Do not put `*-muted` fills on an unexpected background.
6. To test a mode without changing your OS: Chrome DevTools, Rendering panel, "Emulate CSS media feature prefers-color-scheme".

### Aliases

`src/tokens.css` keeps older names as aliases of the Astryx variables so the screens stay readable. They follow the mode automatically; they never override Astryx.

| Alias | Resolves to |
| --- | --- |
| `--color-paper` / `-2` / `-3` | `--color-background-body` / `-surface` / `-muted` |
| `--color-ink` / `--color-ink-2` | `--color-text-primary` / `--color-text-secondary` |
| `--color-rule` | `--color-border` |
| `--color-muted` | `--color-border-control` |
| `--color-focus` | `--color-accent` |
| `--radius-card` | `--radius-container` |

New code should prefer the Astryx names.

## 5. Using the tokens

Order of preference, from the project rules:

1. **Component props** (`color`, `size`, `variant`) on an Astryx component.
2. **Tokens** via `var(--color-*)`, `var(--space-*)`, `var(--radius-*)`.
3. **A theme change** if a whole kind of part must look different everywhere. Palettes and density go through `rightcontentTheme.ts`, never `:root` overrides and never page-by-page padding.

Quick reference:

| Need | Token |
| --- | --- |
| Page background | `--color-background-body` |
| Card, dialog, panel | `--color-background-surface` |
| Quiet fill, hover wells | `--color-background-muted` |
| Body text | `--color-text-primary`; helper text `--color-text-secondary` (4.5:1 minimum, enforced) |
| Hairline | `--color-border`; stronger divider `--color-border-emphasized`; form control edge `--color-border-control` |
| Brand action | `--color-accent` with `--color-on-accent` |
| Status | `--color-success` / `--color-warning` / `--color-error` / `--color-info`, with the matching `--color-text-*`, `--color-background-*` and `--color-border-*` |
| Icon colour | `--color-icon-primary`, `-secondary`, `-accent`, `-success`, ... |
| Focus ring | `--color-focus` (applied by `base.css`; do not restyle) |
| Control height | `--size-element-sm/md/lg` = 32 / 36 / 40px |
| Radius | controls `--radius-element` 10px, cards and dialogs `--radius-container` 12px, pills `--radius-pill` |

Full list with both values: [design-tokens.md](./design-tokens.md).

### Button hierarchy (matches the live product)

One primary action per page, in purple. Secondary treatments are done with scoped CSS variables, never new colours:

| Role | Class on the wrapper | How it works |
| --- | --- | --- |
| Primary (New article) | none | default accent |
| Ink (Open calendar) | `.rc-ink` | `--color-accent` becomes `--color-text-primary`, label becomes `--color-background-body`, so it inverts correctly in dark |
| Ghost green (Connect) | `.rc-green` | label uses `--color-text-green`, quiet ghost treatment kept |
| Upgrade plan | `.rc-upgrade` | uses `--color-warning` / `--color-on-warning` |

## 6. Screens and routes

Defined in `src/rc/router.ts` (hash routes, so refresh, Back and shared links work).

| Route | Screen | Notes |
| --- | --- | --- |
| `#/dashboard` | `Dashboard.tsx` | Get-started steps (FirstSteps) and stat strip |
| `#/articles` | `Articles.tsx` | Article list |
| `#/new-article` | `NewArticle.tsx` | Editor with Settings / SEO inspector (ArticlePanel) |
| `#/social-posts` | `SocialPosts.tsx` | Posts per channel |
| `#/calendar` | `Calendar.tsx` | Schedule, ScheduleDialog |
| `#/team` | `Team.tsx` | Team members |
| `#/settings/{channels,website,workspace,profile,billing}` | `Settings.tsx` | Settings sections |
| `#/pricing` | `Pricing.tsx` | Plans |
| `#/design-system` | `DesignSystem.tsx` | Live specimen page: colours, icons, components |
| `#/states` and `#/states/{splash,error,offline,inline-errors,loading}` | `States.tsx`, `SystemStates.tsx` | Empty, error, offline, loading, 404 |
| anything else | not-found | |

`splash`, `error` and `offline` replace the whole window including the menu (`FULL_SCREEN` in the router).

**Sample content.** `src/rc/sample.ts` and `src/rc/data.ts` hold fixtures. The Design system page has a switch that turns sample content off so you can see every empty state. Replace these with real API data when wiring up; the component props are already shaped for it (`null` = no data yet).

## 7. Accessibility and QA status (measured)

All numbers come from running checks, not from assumption.

- **Token contrast** (`docs/design-tokens.md`, bottom): 17 of the 18 pairs with a target pass in both modes (the 19th, disabled text, is exempt from WCAG). Every text pair passes 4.5:1; the one failure is the dark-mode focus ring, see Known gaps.
- **Rendered text scan**: every visible text node on all 20 routes was checked against its effective background (alpha composited), once in light (978 nodes) and once in dark (959 nodes). **No text fell below 4.5:1** (3:1 for large text). The light run included a deliberately low-contrast control element, which the scanner flagged on every route, confirming it can detect failures. The dark run used the same scanner without the control. Disabled controls are exempt from WCAG and were skipped.
- **Build**: `npm run build` (typecheck plus production build) passes. `npm run lint` reports warnings only (React refs read during render in `EditorToolbar.tsx`; a mixed-export warning in `SchemaMarkup.tsx`). No errors.
- **Keyboard**: `base.css` applies a 2px `--color-focus` ring on `:focus-visible`. Text fields show it on the field box instead of the bare input (rule in `index.css`).
- **Motion**: `prefers-reduced-motion: reduce` collapses all animation and transition durations.

### Known gaps (open work for the team)

1. **Focus ring in dark mode is 2.69:1** against `--color-background-surface` (needs 3:1 for a UI component). Cause: `--color-focus` is pinned to the brand purple in both modes. Suggested fix: make `--color-focus` a `light-dark()` pair with a lighter purple in dark (for example around `#9d84ff`), leaving `--color-accent` untouched so the brand fill does not change. This is a design decision, so it was documented rather than changed.
2. **Astryx internals** the project cannot restyle without forking: the 20px bare input reading inside the 32px field box, the 28px calendar-day and Collapsible buttons, and table-head rules that bleed 24px. These were waived on the record in the header of `src/index.css`.
3. Two `oxlint` warnings listed above.
4. Visual review of dark mode was done by screenshot on the dashboard plus the automated scan on all routes. A designer pass over each screen in dark is still worth doing.

## 8. Figma file ("RC PDS")

Figma file key `VAarLyOgUAq3UGHg0MBCNH`. Pages: Cover, 01 Guidelines, 02 Foundations, 03 Components (14 documented cards), 04 Patterns, 05 Screens.

Built in Figma: Dashboard, Articles, New article, Calendar, Social posts. **Not yet built in Figma:** Team, Settings, States.

**Code is the source of truth.** Differences to be aware of:

- Figma's `Color` collection has 36 tokens (Light/Dark modes); code has 107. Figma names follow `bg/surface`, `text/primary`; the mapping is `bg/*` = `--color-background-*`, `text/*` = `--color-text-*`, `border/*` = `--color-border-*`, `icon/*` = `--color-icon-*`, `status/*` = `--color-success|warning|error|info`.
- Figma `border/default` light was entered as `#0000001F`; code is `#00000014` (8% black). Update Figma to match code.
- Spacing and Radius collections in Figma match `--space-*` and `--radius-*` for the values they cover.

## 9. Common tasks

**Add a screen:** add the route to `Route`, `ROUTES` and `TITLES` in `router.ts`, create `src/screens/X.tsx` using `Page` and `PageHeader`, add a `case` in `Screen()` in `App.tsx`, and a nav entry in `NAV` if it is top-level.

**Add a component:** build it on Astryx primitives in `src/rc/`. Check what Astryx already has first: `npx astryx search "<need>"`, then `npx astryx component <Name>`. Use tokens only. Give it a prop for the empty state. Add it to `components.md`.

**Change or add a token:**

1. Edit `tokens/rightcontent.tokens.json` (both light and dark values).
2. Run `node scripts/build-tokens.mjs`. It rewrites `tokens/rightcontent.tokens.css` and `docs/design-tokens.md` and prints any contrast failures.
3. If it is an Astryx-owned colour, change it in `rightcontentTheme.ts` (`tokens: {'--color-x': [light, dark]}`), not in `:root`.

**Re-sync the token JSON from the running app** (if the theme changes): open the app, run in the console a loop over every `--color-*` custom property that sets a probe element's `color` to `var(--token)` and reads `getComputedStyle(probe).color`, once with light and once with dark emulated. That is how the current file was produced.

**Before opening a PR:** `npm run build`, `npm run lint`, then load the affected screens in both light and dark and check the contrast scan above still reports nothing.

## 10. Rules to keep (from `AGENTS.md`)

- No raw `<div>` for layout; use Astryx layout components.
- Dense data is rows (Table, List), not cards stacked in cards.
- No raw hex or px in components. Tokens only.
- Badge is for counts only.
- One primary button per page.
