# RightContent design system

React 19 + TypeScript + Vite prototype of the RightContent product UI, built on [Astryx](https://astryx.atmeta.com) with a custom `rightcontent` theme. Light and dark mode follow the OS (`prefers-color-scheme`) with no toggle. Primary colour `#6C3CFF` is pinned in both modes.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # typecheck + production build
npm run lint
```

## Documentation

| Doc | What is in it |
| --- | --- |
| [docs/KT.md](docs/KT.md) | **Start here.** Knowledge transfer: stack, folder map, how light/dark works, token usage, routes, QA status, known gaps, common tasks |
| [docs/design-tokens.md](docs/design-tokens.md) | Every token with its light and dark value, plus measured WCAG contrast (generated) |
| [docs/components.md](docs/components.md) | Component catalog: Astryx primitives in use and the `src/rc/` product components with props |

## Design tokens

| File | Purpose |
| --- | --- |
| [tokens/rightcontent.tokens.json](tokens/rightcontent.tokens.json) | Source of truth for token values (107 colours, each with light and dark) and scales |
| [tokens/rightcontent.tokens.css](tokens/rightcontent.tokens.css) | The same tokens as `light-dark()` custom properties, usable outside this app |

Regenerate the CSS and the token reference after editing the JSON:

```bash
node scripts/build-tokens.mjs
```

The script also measures contrast for the key text and UI pairs in both modes and lists failures.

## Project rules

See [AGENTS.md](AGENTS.md). In short: Astryx components for layout, tokens instead of hex or px, one primary button per page, outline icons only.
