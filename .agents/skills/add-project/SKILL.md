---
name: add-project
description: Add a new project to the projects page. Use when asked to add, showcase or update a project or side project.
---

# Add a project

1. Pick a slug: lowercase kebab-case, no spaces. It becomes the URL `/projects/<slug>`.
2. Create `src/data/projects/<slug>.mdx` with this frontmatter (schema: `src/content.config.ts`):

   ```mdx
   ---
   name: Project Name
   type: core            # core = "Built to Last", side = "Side Hustles"
   description: One or two sentences. Shown on the card and in meta tags.
   technologies:          # canonical spelling: React, Next.js, Tailwind CSS, TanStack Query, shadcn/ui
     - Astro
     - TypeScript
   image: /og-images/projects/<slug>.jpg   # set by pnpm screenshots when there is a preview URL
   sourceCode: https://github.com/...      # optional
   preview: https://...                    # optional
   ---
   ```

3. If the project has a live `preview` URL, run `pnpm screenshots <slug>`. It screenshots the live site into `public/og-images/projects/<slug>.jpg` and sets `image:`. A weekly GitHub Action refreshes every project's screenshot. Without a preview URL, save a screenshot by hand as `public/og-images/projects/<slug>.jpg`; without any image, the row shows a placeholder.
   Before adding a technology, check how existing projects spell it: `grep -h "^  - " src/data/projects/*.mdx | sort | uniq -c`.
4. Body: a short `## Overview`, then the features and the stack. Match the tone of the existing files in `src/data/projects/`.
5. Run `pnpm verify`.
6. Check `/projects` and `/projects/<slug>` in `pnpm dev`, in both themes.

Commit as `chore: add <name> project`.
