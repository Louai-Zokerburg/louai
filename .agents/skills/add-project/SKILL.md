---
name: add-project
description: Add a new project to the projects page. Use when asked to add, showcase or update a project or side project.
---

# Add a project

Every project page has the same layout, rendered by `src/layouts/project-layout.astro` from frontmatter only: title, description, role and period, a live preview frame, the technologies, then three lists (main points, what I worked on, what I learned). Do not write an MDX body, do not put images in it, and never add marketing content like prices, testimonials or feature tours.

1. Pick a slug: lowercase kebab-case, no spaces. It becomes the URL `/projects/<slug>`.
2. Create `src/data/projects/<slug>.mdx` (schema: `src/content.config.ts`):

   ```mdx
   ---
   name: Project Name
   type: core            # core = "Built to Last", side = "Side Hustles"
   kind: work            # work = "technologies i worked with" (only what Louai used), personal = "tech stack"
   role: Software Engineer at Company
   period: 2025 – present
   description: One plain sentence on what the product is. Shown on the card and in meta tags.
   sourceCode: https://github.com/...      # optional
   preview: https://...                    # optional, the live site
   technologies:          # canonical spelling: React, Next.js, Tailwind CSS, TanStack Query, shadcn/ui
     - TypeScript
   points:                # what the product does, 3 to 5 short lines
     - "A **visual flow builder** to ..."
   workedOn:              # what Louai did; never claim work he did not do ("helped" when shared)
     - "Led the ..."
   learned:               # 2 or 3 lines, ask Louai if unsure
     - "How to ..."
   ---
   ```

   Quote every list item under `points`, `workedOn` and `learned` with double quotes: YAML breaks on items that start with `**` or contain `: `. Items are markdown, so `**bold**` works. Plain, simple English.
3. If there is a `preview` URL, run `pnpm screenshots <slug>`. It screenshots the live site into `public/og-images/projects/<slug>.jpg` and sets `image:`. A weekly GitHub Action refreshes every screenshot. Without a preview URL, save a screenshot by hand as `public/og-images/projects/<slug>.jpg` and set `image:`; without any image the page has no preview section.
   Before adding a technology, check how existing projects spell it: `grep -h "^  - " src/data/projects/*.mdx | sort | uniq -c`.
4. Run `pnpm verify`.
5. Check `/projects` and `/projects/<slug>` in `pnpm dev`, in both themes.

Commit as `chore: add <name> project`.
