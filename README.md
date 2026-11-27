# UniBrain UI

Shared brand and components for UniBrain tools (MyGunLog, Sommelier, GitHub Dashboard, Elan Monitor, and new ones).
Built on React, Tailwind 3, shadcn/ui (Radix), Sonner, Vaul, cmdk and NumberFlow.

## What is in here

| Path | What it is |
| --- | --- |
| `src/styles/unibrain.css` | Design tokens: light and dark, per-tool accents, type, radius |
| `tailwind.preset.js` | Tailwind preset that maps tokens to utility classes |
| `src/components/unibrain/` | Shared components (below) |
| `src/lib/tools.ts` | Tool registry: name and tagline for each tool |
| `gen-tokens.mjs` | Generates the token block. Edit the palette here, then re-run |
| `examples/sommelier/` | Full page built from the kit |
| `skill/SKILL.md` | Instructions for Claude when building a new tool |
| `DESIGN.md` | The brand rules in one page |
| `ADOPT.md` | Prompt to paste into a project to adopt the kit |
| `CLAUDE.md` | Instructions for Claude when working on this repo |
| `registry.json` | shadcn registry manifest (see note below) |

## Convert an existing project

Use the prompt in [ADOPT.md](ADOPT.md).

## Set up a new tool

1. Create a Vite React and TypeScript project with Tailwind 3 and shadcn/ui.
   Add the shadcn components the kit uses: `badge button card dropdown-menu sheet switch table`, plus whatever the page needs (`dialog select command sonner toggle-group input label`).
2. Install extras: `pnpm add @number-flow/react lucide-react sonner`.
3. Copy `src/components/unibrain` and `src/lib/tools.ts` into the project.
4. Copy `tailwind.preset.js` and add `presets: [require('./tailwind.preset.js')]` to `tailwind.config.js`.
5. Put `src/styles/unibrain.css` after the Tailwind directives in your global CSS.
6. In `index.html`, load fonts:
   `https://fonts.googleapis.com/css2?family=Righteous&family=Jost:ital,wght@0,400..800;1,400&family=Public+Sans:wght@400;500;600&display=swap`
7. Set `document.documentElement.dataset.app = 'sommelier'` (or `mygunlog`, `github`, `elan`) and toggle class `dark` on `<html>` for dark mode.

## Components

| Component | Use it for |
| --- | --- |
| `Banner` | Top of every page. Righteous wordmark, tool name and tagline, atomic planet and orbit artwork |
| `Starburst` | Eight-point atomic star. Section markers and empty states |
| `AppNav` | Sticky nav under the banner, tool switcher, search, dark mode switch |
| `PageHeader` | Page title, one line of context, primary action |
| `StatTile` | Summary numbers above a table or chart. `tone`: accent, teal, tangerine, mustard |
| `DataTable` | Sortable, paged list. Pass columns and rows |
| `DetailSheet` | Slide-over for one record |
| `StatusBadge` | State with a tone: good, info, neutral, bad |
| `Tag` | Yellow uppercase category label |
| `EmptyState` | Nothing to show yet |

Use shadcn/ui directly for everything else: Dialog, Drawer (Vaul), Select, Command (cmdk), Toast (Sonner), Tabs, Form.

## Rules

- 1950s science fiction, kept tidy: Righteous for the wordmark, page titles and big numbers (it has one weight, never bold it); Jost for section titles, card titles and nav; Public Sans for body. Numbers are tabular.
- Palette: cream page, deep space navy in dark mode, teal for links and the active state, tangerine and mustard as accents, plus one accent per tool. Starbursts and orbit shapes are decoration only. Tables, forms and charts stay plain.
- Corners are small (4px). Cards are flat with a hairline border, no shadow.
- Teal is for links and primary buttons when a tool has no accent. The tool accent is for primary buttons and highlights. Mustard is for tags and the active nav bar. Tangerine is for decoration.
- State is never color alone: use `StatusBadge` text as well.
- Every page starts with `Banner` then `AppNav`. Content is `max-w-6xl`.

## Change the look

- Palette or accents: edit `gen-tokens.mjs`, run `node gen-tokens.mjs`, paste the output over the token block in `unibrain.css`.
- New tool: add an entry to `src/lib/tools.ts` and an accent to `gen-tokens.mjs`.
- Banner artwork: edit the `Atom` function in `banner.tsx`. Every color is a token.

## Not done yet

- Charts: needed for MyGunLog, Elan Monitor and the GitHub dashboard. Plan: shadcn Chart (Recharts) with the tool accent.
- Form patterns with validation (react-hook-form and zod).
- Accent colors for MyGunLog, GitHub and Elan are placeholders.
- `registry.json` follows the shadcn registry format but has not been run through the shadcn CLI. Test it with `shadcn add` before relying on it, or just copy the folder.
