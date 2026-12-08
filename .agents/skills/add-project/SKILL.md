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
   image: /og-images/projects/<slug>.png   # optional
   sourceCode: https://github.com/...      # optional
   preview: https://...                    # optional
   ---
   ```

3. Save the screenshot as `public/og-images/projects/<slug>.png`. Without one, the project card shows a folder icon and the project is not picked for the home page.
   Before adding a technology, check how existing projects spell it: `grep -h "^  - " src/data/projects/*.mdx | sort | uniq -c`. The filter chips match names exactly.
4. Body: a short `## Overview`, then the features and the stack. Match the tone of the existing files in `src/data/projects/`.
5. Run `pnpm verify`.
6. Check `/projects` and `/projects/<slug>` in `pnpm dev`, in both themes.

Commit as `chore: add <name> project`.
