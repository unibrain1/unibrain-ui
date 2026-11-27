---
name: unibrain-ui
description: Build or restyle a personal web tool (MyGunLog, Sommelier, GitHub dashboard, Elan monitor, or a new tool) in the UniBrain brand using the shared kit. Use for any new page, screen or tool for Jim.
---

# UniBrain UI

Build every page from the UniBrain kit and shadcn/ui. Do not hand-roll components that exist in either.

## Stack

React, TypeScript, Vite, Tailwind 3, shadcn/ui on Radix, Sonner (toasts), Vaul (mobile drawers), cmdk (command search), NumberFlow (animated numbers), lucide-react (icons).

## Page structure

1. `Banner` (atom artwork) with the tool name and tagline from `src/lib/tools.ts`.
2. `AppNav` with the tool's sections, the tool switcher, search and the dark mode switch.
3. Content in `main.mx-auto.max-w-6xl`: `PageHeader`, a row of `StatTile`, then the main `DataTable` or chart in a flat `Card`.
4. Records open in `DetailSheet`. Create and edit use `Dialog` on desktop and `Drawer` on phones.

## Rules

- Set `data-app` on `<html>` to the tool id. Never hard-code a tool color.
- 1950s sci-fi, kept tidy. Righteous for wordmark, page titles and big numbers (single weight, never bold). Jost for section titles, card titles and nav. Public Sans for body. Tabular numbers. 4px corners, flat cards with a hairline border, no shadows. Starbursts and orbits are decoration only: data areas stay plain.
- Teal is links. The tool accent is primary buttons and highlights. Mustard is `Tag` and the active nav bar. Tangerine is decoration. Use `Starburst` as a section marker.
- Show state with `StatusBadge` text and tone, never color alone.
- Light and dark must both work. Use token classes (`bg-card`, `text-muted-foreground`), never raw hex.
- Phones count equally: tables hide low-priority columns with `hideBelow`, nav scrolls sideways, touch targets stay at least 32px.
- Use real sample data with real units. Empty states say what to do next.
- Copy: short, direct sentences. No em-dashes.

## Adding a tool

Add it to `src/lib/tools.ts`, add an accent in `gen-tokens.mjs`, regenerate the token block in `src/styles/unibrain.css`.

## Not covered yet

Charts and validated forms. Use shadcn Chart (Recharts) and shadcn Form (react-hook-form with zod), coloured from the tokens, and tell Jim so the kit can absorb the pattern.
