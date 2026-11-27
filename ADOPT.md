# Adopt UniBrain in a project

Paste the prompt below into Claude Code (or any Claude session) opened in the project you want to convert.
Replace `<tool>` with `mygunlog`, `sommelier`, `github` or `elan`.

```
Adopt the UniBrain design system in this project (tool: <tool>).

Source: github.com/unibrain1/unibrain-ui. Read README.md, DESIGN.md and
examples/sommelier/App.tsx first. The Sommelier example is the reference for
how a page should look and be built.

Stack: React + TypeScript + Tailwind 3 + shadcn/ui (Radix), Sonner, Vaul, cmdk,
NumberFlow, lucide-react. Use these before writing any custom component.

Steps:
1. Add tailwind.preset.js to tailwind.config as a preset and import
   src/styles/unibrain.css in the app entry.
2. Load Righteous, Jost and Public Sans from Google Fonts.
3. Copy src/components/unibrain and src/lib/tools.ts into the project.
4. Set data-app="<tool>" on <html> and the dark class from the system
   preference.
5. Rebuild the shell: Banner, AppNav, PageHeader on every page.
6. Replace existing tables, stat cards, badges and tags with DataTable,
   StatTile, StatusBadge and Tag.
7. Remove old colors, fonts and one-off components that the kit replaces.

Rules: Righteous is never bold. Tangerine and starbursts are decoration only.
Keep data areas (tables, forms, charts) plain. Text must be 4.5:1 in light
and dark. No em-dashes in copy.

If this tool needs something the kit lacks (charts, validated forms, login),
build it in the kit style, then tell me so it can be added to unibrain-ui.
Keep behavior unchanged. Commit in small steps and show me the main screen
in light and dark before finishing.
```

## After adopting

Add a short `CLAUDE.md` to the project so future sessions keep the look:

```
## Design
This project uses the UniBrain design system (github.com/unibrain1/unibrain-ui).
Use the kit components and shadcn/ui before writing custom UI. Follow DESIGN.md
in that repo. Tool accent: <tool>.
```
