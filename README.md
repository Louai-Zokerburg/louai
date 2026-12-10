# Minimal Developer Portfolio

![Dark mode](./public/screenshot-dark.png)
![Light mode](./public/screenshot-light.png)

A clean, fast portfolio and blog built with **Astro 5** and **Tailwind CSS v4**. It has a blueprint look: thin grid lines, a mono font for labels, black and white with one accent colour. Live demo: [louai.tech](https://louai.tech).

## Features

- 🎨 **Customize panel**: visitors pick light, dark or auto theme, one of 5 accent colours, sharp or soft corners, and dashed or solid lines. The choice is saved in the browser.
- 🔍 **Search**: press `⌘K` or `/` to jump to any page or section, with full-text search of articles and projects (Pagefind).
- 📖 **Blog**: MDX and Markdown articles with a table of contents that follows your reading, reading progress bar, copy buttons on code, light and dark code themes, and previous / next links.
- 🏷️ **Categories and series**: filter articles in place, with the filter kept in the URL.
- 🚀 **Projects**: every project page has the same layout (live preview, tech stack, main points, what I worked on, what I learned). Thumbnails are screenshots of the live sites, retaken every week by a GitHub Action.
- 💼 **Experience timeline**: several roles per company, with show more / less.
- ✨ **Small touches**: a terminal banner that types out commands, page transitions, sections that slide in on scroll, and a section rail on wide screens. All motion turns off when the visitor asks for reduced motion.
- 🖼️ **SEO**: Open Graph images, sitemap and good Lighthouse scores.
- 📱 **Responsive**: works on phones, tablets and desktops.

## Tech stack

- **Astro 5**: static site, view transitions, content collections checked with zod
- **Tailwind CSS v4**: CSS-first config with shadcn colour tokens
- **TypeScript**: strict mode
- **MDX**: articles and projects
- **Pagefind**: full-text search with no server
- **Playwright**: project screenshots

No React on the client. Every interactive part is a small Astro script.

## How to use

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm verify    # type check, lint and build
```

- Your name, about text, links and experience live in `src/lib/constants/`.
- Articles go in `src/data/blog/`, projects in `src/data/projects/`.
- Images go in `public/`. Article and project images are in `public/og-images/`.
- Colours are in `src/styles/global.css`.
- Run `pnpm screenshots` to take new screenshots of your projects' live sites.

`AGENTS.md` explains how the code is laid out, if you want to change more.

## Contribute

Found a bug or have an idea? Open an issue or a pull request. A ⭐ on GitHub helps too.

Built with ❤️ using **Astro**.
