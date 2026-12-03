# Copilot instructions for al-research

## Workflow
- Commit each small milestone with Conventional Commits and don't use the Copilot co-author trailer.
- Push only when the user says "push". This applies to this repository only.
- Run `npm run build` before committing.
- After making changes, ask the user whether to commit, and then whether to push, using the ask_user tool. Do not wait for the user to prompt either step.

## Hadith and book citations
- When a book has several hadiths in one post, label each hadith number in its translation and link it to sunnah.com. Do not use footer link lines.
- Group all hadiths from the same book into one card. Do not split one book into several sections.
- Reference example: `src/content/posts/can-one-pray-after-witr.mdx` (Tirmidhi 470 and 471 in one card).

## Links
- Links inside evidence cards, including footnotes, use the muted underlined style from `src/styles/global.css` (`article.not-prose a`), not the prose accent colour.

## Home screen icons
- iOS needs a 180x180 PNG `apple-touch-icon` (`public/apple-touch-icon.png`). SVG favicons are ignored.
- Android needs a web app manifest with 192x192 and 512x512 PNG icons (`public/site.webmanifest`, `public/icon-192.png`, `public/icon-512.png`).
- Both are linked from `src/layouts/BaseLayout.astro`.

## Design
- Use the Impeccable design skill for UI work.
- `src/pages/design.astro` is the design guide. Update it in the same commit whenever you add, change, or remove a component, colour token, font, or typography rule.
- When removing a component or token, delete its entry from `design.astro` too. Search the codebase first to confirm nothing still uses it.