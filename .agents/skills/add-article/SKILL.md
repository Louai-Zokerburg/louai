---
name: add-article
description: Add a new article (blog post) to the site. Use when asked to add, publish, import or draft an article, post or blog entry.
---

# Add an article

1. Pick a slug: lowercase kebab-case, no spaces. It becomes the URL `/articles/<slug>`.
2. Create `src/data/blog/<slug>.mdx` with this frontmatter (schema: `src/content.config.ts`):

   ```mdx
   ---
   pubDatetime: YYYY-MM-DD
   title: Article title
   description: One sentence about THIS article. Used for meta and OG tags.
   category: backend          # one word, reuse an existing one if it fits
   series: backend-journey     # optional, reuse an existing one if it fits
   tags:
     - programming
   image: /og-images/articles/<slug>.png   # optional
   draft: false
   ---
   ```

3. List the categories and series already in use, and reuse one when it fits:
   `grep -hE "^(category|series):" src/data/blog/*.mdx | sort | uniq -c`
4. If there is a cover image, save it as `public/og-images/articles/<slug>.png` (or `.jpg`). Put it at the top of the body too: `![Cover Image](/og-images/articles/<slug>.png)`.
5. Use `##` for sections. The table of contents shows `#` and `##` headings only, so `###` and deeper stay out of it.
6. Run `pnpm verify`. A frontmatter mistake fails here.
7. Open `/articles/<slug>` in `pnpm dev` and check the TOC, code blocks and images in both themes.

Commit as `chore: add <name> article`.
