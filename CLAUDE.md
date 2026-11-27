# CLAUDE.md

This repo is the UniBrain shared design system: tokens, Tailwind preset, React components, one example page. Other projects copy from it.

## Layout
- `src/styles/unibrain.css`: generated token block plus base styles. Do not hand-edit the token block.
- `gen-tokens.mjs`: the palette source. Edit here, run `node gen-tokens.mjs`, paste output over the token block.
- `tailwind.preset.js`: maps tokens to Tailwind classes.
- `src/components/unibrain/`: shared components. Export each from `index.ts`.
- `src/lib/tools.ts`: tool registry (names, taglines).
- `examples/sommelier/App.tsx`: reference page. Keep it working when components change.
- `DESIGN.md`: the rules. `ADOPT.md`: the prompt for converting a project.

## Rules
- Follow DESIGN.md. Righteous is never bold. Tangerine is decoration only.
- Build on shadcn/ui, Radix, Sonner, Vaul, cmdk, NumberFlow. Do not hand-roll what they provide.
- Every color comes from a token. Check 4.5:1 contrast in light and dark when changing the palette.
- When a component or token changes, update README.md, DESIGN.md and the example in the same commit.
- No em-dashes in docs or copy. Keep writing brief and direct.
- Commit small steps. Do not commit secrets.
