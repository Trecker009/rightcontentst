# Components

Two layers. Know which one you are in before you build.

1. **Astryx primitives** (`@astryxdesign/core/*`): buttons, inputs, tables, dialogs, layout. Themed once by `rightcontentTheme.ts`. Do not restyle per screen.
2. **RightContent components** (`src/rc/*`): product-specific compositions of Astryx primitives. They own copy, empty states and the product's rules.

Every component here is mode-safe: it uses tokens only, so light and dark need no extra code. See [KT.md](./KT.md) section 4.

## Astryx primitives in use

Counts are import sites across `src/`. Use `npx astryx component <Name>` for props and examples.

| Group | Components |
| --- | --- |
| Layout | `Layout`, `AppShell`, `Grid`, `VStack`, `HStack`, `Stack`, `Divider`, `FormLayout`, `AspectRatio`, `Collapsible` |
| Content | `Text`, `Heading`, `Card`, `List`, `Table`, `Badge`, `Token`, `Avatar`, `Icon`, `CodeBlock`, `EmptyState`, `Skeleton`, `StatusDot` |
| Actions | `Button`, `IconButton`, `Link`, `DropdownMenu`, `SegmentedControl`, `TabList` |
| Inputs | `TextInput`, `TextArea`, `Selector`, `Switch`, `DateInput`, `TimeInput`, `Calendar`, `InputGroup`, `SelectableCard(Group)` |
| Feedback | `Banner`, `Toast`, `ProgressBar`, `Stepper`, `Dialog`, `AlertDialog` |
| Navigation | `SideNav`, `NavIcon`, `Breadcrumbs` |

Theme-level customisation (in `rightcontentTheme.ts`): control height 32 / 36 / 40, radii 10 (controls) and 12 (containers), 16px base type, caption text 14px, icons 14 / 18 / 22 / 26px.

## RightContent components (`src/rc/`)

### Page structure

| Component | Use it for | Key props |
| --- | --- | --- |
| `Page` | The frame of every screen: one content width (1080 default) and one padding. Always the outermost element. | `width?` |
| `PageHeader` | The single header pattern. Title, one-line description, optional actions. | `title`, `description?`, `parent?` (nested pages only), `actions?` (at most one primary button) |
| `SettingsSection` | A titled block inside Settings. | `title`, `description?`, `action?` (top right), `children` |

### Data and status

| Component | Use it for | Key props |
| --- | --- | --- |
| `StatTile` / `StatStrip` | One figure with a colour-coded icon, label and what it means. A strip separates tiles with hairlines, not a card each. Two by two on narrow screens. | `label`, `value` (`null` shows an em dash and the hint), `hint`, `icon?`, `color?` blue / green / purple / orange / teal / pink |
| `UsageMeter` | Used versus limit for a plan allowance. | `label`, `used`, `limit` |
| `CreditsIndicator` | Sidebar footer: plan, credits left, one upgrade route. Folds to an icon when the nav collapses. | `onUpgrade` |
| `SeoScorePanel` | The SEO score and its checks. `score` is `null` until an article exists. | `score`, `keywords`, `details?`, `isBare?` (in the side panel, no card of its own) |

### Onboarding and flow

| Component | Use it for | Key props |
| --- | --- | --- |
| `FirstSteps` | The numbered get-started track. Exactly one step carries the purple primary button. | `steps: FirstStep[]` with `isDone`, `isPrimary`, `tone` (`ink` or `ghost`), `textTone` (`green`) |
| `GenerationProgress` | The live steps while an article is generated, with cancel. Uses `PenLoader`. | `step`, `keywords`, `channels`, `onCancel` |
| `PenLoader` | The looping pen-writing animation (Lottie). Waits only; not decoration. | `width?`, `height?` |

### Article editing

| Component | Use it for | Key props |
| --- | --- | --- |
| `ArticlePanel` | The right-hand inspector on New article. Settings / SEO switch, category, keywords, thumbnail, version restore, meta fields. | `status`, settings and SEO value plus `on*Change` pairs, `score`, `imagesLeft`, `onPreview`, `onRestoreVersion` |
| `EditorToolbar` | Markdown formatting strip over the editor. Controls wrap or prefix the selection. | `textareaRef`, `value`, `onChange` |
| `KeywordInput` | Tag-style keyword entry with a cap. | `value`, `onChange`, `max?` (10) |
| `ThumbnailPanel` | Choose or generate the cover image. | `keywords`, `value`, `onChange`, `onPreview`, `imagesLeft` |
| `SchemaMarkup` | Organization, BlogPosting and FAQ schema editors, each in its own hairline frame (`.rc-schema-group`). | `value: SchemaState`, `onChange`; seed with `initialSchema()` |

### Channels and publishing

| Component | Use it for | Key props |
| --- | --- | --- |
| `ChannelPicker` | Pick publishing channels within the plan limit. Blog is always included; locked channels route to upgrade. | `channels`, `value`, `onChange`, `limit`, `onUpgrade` |
| `ConnectionRow` | One integration in Settings. One action matched to state: Connect or Manage; none while Coming soon. | `name`, `description`, `icon`, `state` (`connected`, `not-connected`, `soon`), `action?` |
| `ScheduleDialog` | Schedule or edit a scheduled item. Empty `articles` shows a way to write one. | `isOpen`, `onOpenChange`, `articles`, `defaultDate?`, `item?`, `onViewDay?` |
| `PreviewDialog` | Preview an article per channel. | `isOpen`, `onOpenChange`, `article`, `posts?`, `channel?`, `thumbnail?` |
| `PublishedDialog` | Confirmation after publishing; points to Articles. | `isOpen`, `onOpenChange`, `title`, `channels`, `onGoToArticles` |

### Account and navigation

| Component | Use it for | Key props |
| --- | --- | --- |
| `NewArticleNavButton` | The sidebar's primary action. Full-width, or one icon when collapsed. | none |
| `ProfileMenu` | Account menu with every account page inside. | `onUpgrade` |
| `PlanStepDialog` | Upgrade in two steps: what changes, then billing details. | `isOpen`, `onOpenChange` |

### Icons (`src/rc/icons.tsx`)

74 named exports (`DashboardIcon`, `SparklesIcon`, ...) wrapping Lucide outline icons at one stroke weight (`ICON_STROKE = 1.75`). Channel logos (`LinkedInIcon`, `XIcon`, `RedditIcon`, `InstagramIcon`, `AmazonIcon`) are brand marks coloured by `--color-brand-*`; X and Amazon flip black to white in dark mode through their tokens. Never add a filled icon or an emoji.

## Rules for building new components

1. Compose Astryx first. If Astryx has it, use it.
2. Colour, spacing and radius from tokens only; no hex, no raw px for these.
3. Every data component takes `null` or an empty array and renders a designed empty state.
4. One primary (purple) button per page. Secondary emphasis uses `.rc-ink` or ghost.
5. Pair tint fills with their matching label token (same hue) so contrast holds in both modes.
6. Check it in light and dark before merging. The live specimen is `#/design-system`.
