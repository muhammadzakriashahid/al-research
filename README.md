<div align="center">

<img src="docs/assets/al-research-banner.svg" width="720" alt="al-research">

**Sources first. Conclusions after.**

A minimalist research journal for Islamic questions, where every claim sits next to the evidence that supports it.

<sub>Astro · Tailwind CSS · Content Collections · Cloudflare Pages</sub>

**[Read the journal](https://al-research.pages.dev)** · **[Design guide](https://al-research.pages.dev/design)**

</div>

---

## Why this exists

Most online answers arrive as a verdict. This site works the other way round. Each post lays out the texts, the book and hadith references, the scholarly positions, and the reasoning, then states what follows.

> Read the evidence first. Form the view second.

<p align="center">
  <img src="docs/assets/al-research-flow.svg" width="640" alt="Question, then evidence, then verdict">
</p>

## What is inside

- **Research posts** written in Markdown and MDX, with a typeset reading view.
- **Evidence cards** that group hadiths by book, with numbers linked to [sunnah.com](https://sunnah.com).
- **Arabic and English side by side**, with right-to-left text handled properly.
- **Search** across titles, abstracts, and tags.
- **Light and dark themes**, switched from the header.
- **A subscribe form** in the footer. Submissions go straight to the inbox of the Web3Forms key owner. There is no database and no backend.
- **Home screen icons** for iOS and Android, with a web app manifest.

## Run it locally

```bash
git clone https://github.com/muhammadzakriashahid/al-research.git
cd al-research
npm install
echo "PUBLIC_WEB3FORMS_KEY=your-key-here" > .env
npm run dev
```

Open http://localhost:4321.

## Write a post

Add a file to `src/content/posts/`. Frontmatter fields are validated by the collection schema in `src/content/config.ts`:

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

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the built site locally |

## Deploy

Deployed on Cloudflare Pages from GitHub. Every push to `main` triggers a build.

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Environment variable | `PUBLIC_WEB3FORMS_KEY` |

## Contributing

Issues and suggestions are welcome. For changes to design, keep `src/pages/design.astro` in sync with any component, colour token, font, or typography rule.

## Licence

All rights reserved. Please ask before reusing the research or the design.
