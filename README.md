<div align="center">

# al-research

A minimalist research journal for Islamic questions, where every claim sits next to the evidence that supports it. Sources first, conclusions after.

<img src="docs/assets/al-research-banner.svg?v=2" width="720" alt="al-research banner">

**[Read the journal](https://al-research.pages.dev)** · **[Design guide](https://al-research.pages.dev/design)**

Astro · Tailwind CSS · Content Collections · Cloudflare Pages

</div>

---

## How it works

Most online answers arrive as a verdict. This site works the other way round. Each post lays out the texts, the book and hadith references, the scholarly positions, and the reasoning, then states what follows.

<p align="center">
  <img src="docs/assets/al-research-flow.svg?v=2" width="640" alt="Question, then evidence, then verdict">
</p>

> Read the evidence first. Form the view second.

## Features

- **Research posts** in Markdown and MDX, with a typeset reading view.
- **Evidence cards** that group hadiths by book, with numbers linked to [sunnah.com](https://sunnah.com).
- **Arabic and English side by side**, with right-to-left text handled properly.
- **Search** across titles, abstracts, and tags.
- **Light and dark themes**, switched from the header.
- **Subscribe form** in the footer. Submissions go straight to the inbox of the Web3Forms key owner, with no database or backend.
- **Home screen icons** for iOS and Android, with a web app manifest.

## Getting started

```bash
git clone https://github.com/muhammadzakriashahid/al-research.git
cd al-research
npm install
echo "PUBLIC_WEB3FORMS_KEY=your-key-here" > .env
npm run dev
```

Then open http://localhost:4321.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |

## Writing a post

Add a Markdown or MDX file to `src/content/posts/`. The frontmatter is validated against the collection schema in `src/content/config.ts`:

```mdx
---
title: "Your title"
pubDate: 2026-01-01
abstract: "One or two sentences on the question and the answer."
tags: ["fiqh", "prayer"]
draft: false
---
```

Set `draft: true` to keep a post out of the build.

## Deploying

The site is deployed to Cloudflare Pages from GitHub. Every push to `main` triggers a build.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `PUBLIC_WEB3FORMS_KEY` |

## Project layout

```text
src/
├── components/   Reusable UI pieces: search, post and evidence cards, contact form
├── content/      Content collection config and posts
├── layouts/      BaseLayout.astro, shared head and footer
├── pages/        Routes: index, posts, topics, contact, design guide
└── styles/       global.css with design tokens and fonts
public/           Icons, manifest, self-hosted fonts
docs/assets/      Images used in this README
```

## Design

Design tokens, fonts, and typography rules are documented on the [design guide](https://al-research.pages.dev/design). When you add, change, or remove a component, colour token, font, or typography rule, update `src/pages/design.astro` in the same change.

## Contributing

Issues and suggestions are welcome.

## Licence

- **Code, layouts, and styles:** [MIT](./LICENSE).
- **Research posts and written content:** [CC BY-NC-ND 4.0](./LICENSE-CONTENT.md). Credit the author, do not use commercially, and do not alter or translate.
