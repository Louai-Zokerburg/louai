# louai.site

Louai's personal website: profile, experience, articles and projects. Static Astro 5 site, Tailwind v4, MDX content, deployed at https://louai.site.

## Commands

```bash
pnpm dev                 # local server on :4321
pnpm verify              # astro check + eslint + build. Run before calling any change done.
pnpm lint:fix            # eslint auto-fix
pnpm format <files>      # prettier on the files you touched (never on the whole repo)
```

The package manager is **pnpm** (`pnpm-lock.yaml`). Never use npm or yarn, they would create a second lockfile.

## Where things live

| You want to change | Edit |
| --- | --- |
| Name, role, slogan, about text | `src/lib/constants/profile.ts` |
| Experience timeline | `src/lib/constants/experience.ts` (type in `src/lib/types.ts`) |
| Tech stack grid | `src/lib/constants/tech-stack.ts` |
| Nav links, social links | `src/lib/constants/index.ts` |
| Site title, description, default OG image, posts per page | `src/lib/config.ts` |
| Articles | `src/data/blog/*.mdx`, use the `add-article` skill |
| Projects | `src/data/projects/*.mdx`, use the `add-project` skill |
| Frontmatter schema for both | `src/content.config.ts` |
| Theme colours (shadcn tokens, light + dark) | `src/styles/global.css` |
| Article body styles | `src/styles/mdx.css` |

## Non-obvious rules

- **Content frontmatter is validated by zod** in `src/content.config.ts`. A wrong field fails the build, so `pnpm verify` catches it.
- **The filename is the URL.** `src/data/blog/sql-guide.mdx` becomes `/articles/sql-guide`. Use lowercase kebab-case, no spaces.
- **Images referenced from frontmatter are public paths**, not imports: `image: /og-images/articles/<slug>.png`, with the file in `public/og-images/articles/` or `public/og-images/projects/`.
- **Client scripts must run on `astro:page-load`**, not `DOMContentLoaded`. `<ClientRouter />` in `layout.astro` turns on view transitions, so the page never reloads and `DOMContentLoaded` fires only once.
- **No React islands.** React is installed only so `lucide-react` icons render to static SVG on the server. Do not add `client:*` directives. Put interactivity in an `.astro` `<script>`.
- **Tailwind v4, CSS-first.** There is no `tailwind.config`. Tokens, the `dark` variant and custom utilities (`screen-line-before`, `screen-line-after`) are in `src/styles/global.css`.
- **Dark mode is the `.dark` class on `<html>`**, set by `mode-toggle.astro`. Use `dark:` variants and the theme tokens (`bg-background`, `text-muted-foreground`, `border`). Do not hardcode colours.
- **Classes:** use `cn()` from `@/lib/utils` in frontmatter, or `class:list` in markup. No template-string class names.
- **Imports use the `@/` alias** for `src/`.

## Page anatomy

Every page follows the same shape. Copy it, do not invent a new layout.

- `Layout` (head, meta, OG, theme) → `PageLayout` / `ArticleLayout` / `ProjectLayout` add the navbar, footer and back link.
- Content column is `max-w-3xl` with `md:border-x`.
- Sections are `Box` > `BoxHeader` > `BoxTitle` + `BoxContent` (`src/components/box/`), separated by `<Pattern />`.
- Buttons and links use `buttonVariants` (`src/lib/utils.ts`) or `LinkBtn`. Tags use `Badge`.

## Coding conventions

- TypeScript strict. No `any`, no `as` casts, no `@ts-ignore` (use `@ts-expect-error <reason>` only when a package has no types).
- Reuse an existing component before adding a new one. If it almost fits, add an optional prop.
- Do not add comments that narrate what the code does.
- `no-console` is an error.

## Gotchas

- `BoxHeader` takes `class`, while `Box`, `BoxTitle` and `BoxContent` take `className`.
- Category and series pages (`src/pages/articles/categories`, `src/pages/articles/series`) do not filter out `draft: true` articles. The main list and the article page do.
- `position-item.astro` auto-expands only the first experience position on the page (`index === 0` over every toggle button).
- `.prettierignore` is an allowlist: it ignores everything except `src`, `public` and a few config files.

## Commits

Conventional commits, lowercase, short: `feat: ...`, `fix: ...`, `style: ...`, `refactor: ...`, `build: ...`, `chore: ...`. A new article or project is `chore: add <name> article` / `chore: add <name> project`.
