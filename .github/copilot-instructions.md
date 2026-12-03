# Copilot instructions for al-research

## Workflow
- Commit each small milestone with Conventional Commits and don't use the Copilot co-author trailer.
- Push only when the user says "push". This applies to this repository only.
- Run `npm run build` before committing.

## Hadith and book citations
- When a book has several hadiths in one post, label each hadith number in its translation and link it to sunnah.com. Do not use footer link lines.
- Group all hadiths from the same book into one card. Do not split one book into several sections.
- Reference example: `src/content/posts/can-one-pray-after-witr.mdx` (Tirmidhi 470 and 471 in one card).

## Links
- Links inside evidence cards, including footnotes, use the muted underlined style from `src/styles/global.css` (`article.not-prose a`), not the prose accent colour.

## Design
- Use the Impeccable design skill for UI work.
- `src/pages/design.astro` is the design guide. Update it in the same commit whenever you add, change, or remove a component, colour token, font, or typography rule.
- When removing a component or token, delete its entry from `design.astro` too. Search the codebase first to confirm nothing still uses it.