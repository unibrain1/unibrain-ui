# UniBrain design guide

The look is 1950s science fiction, kept tidy so working screens stay calm. The shape comes from the unibrain.org header: big wordmark, tagline, artwork on the right, plain nav bar beneath.

## Type
- Righteous: wordmark, page titles, big numbers. One weight. Never bold it.
- Jost: section titles, card titles, nav (uppercase, tracked), tagline (italic).
- Public Sans: body and interface. Numbers are tabular.

## Color
- Light: cream page `#F3EBDC`, card `#FFFBF3`, ink `#1B2430`.
- Dark: deep space navy `#0F1724`, card `#17212F`, ink `#F1E9D8`.
- Teal: links and default primary buttons. Mustard: Tag and the active nav bar. Tangerine: decoration only, never text.
- Each tool has one accent for primary buttons, highlights and the banner planet (`data-app` on `<html>`): Sommelier burgundy (chosen); MyGunLog olive, GitHub brass, Elan green (placeholders).
- Text is at least 4.5:1 in both themes. State is never color alone.

## Shape and layout
- 4px corners, flat cards with a hairline border, no shadows.
- Every page: Banner, AppNav, then content in a `max-w-6xl` column.
- Compact tables (36px header, 8px cell padding). Phones count equally: hide low-priority columns, nav scrolls sideways, targets at least 32px.

## Decoration
Starbursts and orbit shapes mark section titles, empty states and the banner. Tables, forms and charts stay plain.

## Copy
Short, direct sentences. Buttons are verbs (Add bottle, Open). Empty states say what to do next. Sample data is labeled. No em-dashes.

## Not covered yet
Charts, validated forms, login and settings screens. Add them in kit style when the first tool needs one.

Live reference: the UniBrain design system and Sommelier page artifacts in Jim's Claude account.
