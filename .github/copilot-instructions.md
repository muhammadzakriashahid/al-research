# Copilot instructions for al-research

## Workflow
- Commit each small milestone with Conventional Commits and the Copilot co-author trailer.
- Push only when the user says "push". This applies to this repository only.
- Run `npm run build` before committing.

## Hadith and book citations
- When a book has several hadiths in one post, label each hadith number in its translation and link it to sunnah.com. Do not use footer link lines.
- Group all hadiths from the same book into one card. Do not split one book into several sections.
- Reference example: `src/content/posts/can-one-pray-after-witr.mdx` (Tirmidhi 470 and 471 in one card).

## Links
- Links inside evidence cards, including footnotes, use the muted underlined style from `src/styles/global.css` (`article.not-prose a`), not the prose accent colour.

## Home screen icons
- iOS needs a 180x180 PNG `apple-touch-icon`. SVG favicons are ignored.
- Android needs a web app manifest with 192x192 and 512x512 PNG icons. This is still pending.
- Current files: `public/apple-touch-icon.png`, linked in `src/layouts/BaseLayout.astro`.

## Design
- Use the Impeccable design skill for UI work. Do not add shadcn/ui or ui-sdk.
