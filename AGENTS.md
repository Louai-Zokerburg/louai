# louai.tech

Louai's personal website: profile, experience, articles and projects. Static Astro 5 site, Tailwind v4, MDX content, deployed at https://louai.tech.

## Commands

```bash
pnpm dev                 # local server on :4321
pnpm verify              # astro check + eslint + build. Run before calling any change done.
pnpm lint:fix            # eslint auto-fix
pnpm format <files>      # prettier on the files you touched (never on the whole repo)
pnpm screenshots [slug]  # screenshot each project's live preview URL into its image
```

The package manager is **pnpm** (`pnpm-lock.yaml`). Never use npm or yarn, they would create a second lockfile.

## Where things live

| You want to change | Edit |
| --- | --- |
| Name, role, slogan, about text, "Currently" lines, banner terminal commands (`terminal`) | `src/lib/constants/profile.ts` |
| Experience timeline | `src/lib/constants/experience.ts` (type in `src/lib/types.ts`) |
| Tech stack (each entry needs a `category` from `TECH_STACK_CATEGORIES`, and either a colour `logo` from `public/icons/tech/` (Devicon, MIT; add `logoDark` when the logo vanishes on dark) or a lucide `icon` for concepts) | `src/lib/constants/tech-stack.ts` |
| Nav links, social links | `src/lib/constants/index.ts` |
| Site title, description, default OG image | `src/lib/config.ts` |
| Articles | `src/data/blog/*.mdx`, use the `add-article` skill. The `.md` files are imports of Louai's dev.to posts (user `louaiboumediene`, public API `https://dev.to/api/articles/<id>`); plain Markdown, so `<` and `{` need no escaping. |
| Projects | `src/data/projects/*.mdx`, use the `add-project` skill. Frontmatter only, no body: `project-layout.astro` renders every project the same way (description, role · period, live preview frame, technologies, then `points`, `workedOn`, `learned`). `kind: work` labels the badges "technologies i worked with", `kind: personal` "tech stack". Quote list items. Spell `technologies` the canonical way (`React`, `Next.js`, `Tailwind CSS`, `TanStack Query`, `shadcn/ui`). |
| Frontmatter schema for both | `src/content.config.ts` |
| Theme colours (shadcn tokens + `brand`, light + dark), scroll reveal | `src/styles/global.css` |
| Article body styles | `src/styles/mdx.css` |

## Non-obvious rules

- **Content frontmatter is validated by zod** in `src/content.config.ts`. A wrong field fails the build, so `pnpm verify` catches it.
- **The filename is the URL.** `src/data/blog/sql-guide.mdx` becomes `/articles/sql-guide`. Use lowercase kebab-case, no spaces.
- **Images referenced from frontmatter are public paths**, not imports: `image: /og-images/articles/<slug>.png`, with the file in `public/og-images/articles/` or `public/og-images/projects/`.
- **Client scripts must run on `astro:page-load`**, not `DOMContentLoaded`. `<ClientRouter />` in `layout.astro` turns on view transitions, so the page never reloads and `DOMContentLoaded` fires only once.
- **No React islands.** React is installed only so `lucide-react` icons render to static SVG on the server. Do not add `client:*` directives. Put interactivity in an `.astro` `<script>`.
- **Tailwind v4, CSS-first.** There is no `tailwind.config`. Tokens, the `dark` variant and custom utilities (`screen-line-before`, `screen-line-after`) are in `src/styles/global.css`.
- **Dark mode is the `.dark` class on `<html>`**, set from the visitor's saved preferences (see Customize panel). Use `dark:` variants and the theme tokens (`bg-background`, `text-muted-foreground`, `border`). Do not hardcode colours.
- **Customize panel** (`src/components/customizer/`): the palette button in the header opens a side panel (bottom sheet on phones) where visitors pick theme (light/dark/auto), accent (amber, emerald, blue, violet, rose), corners (sharp/soft, default soft), lines (dashed/solid) and icon animation (wiggle on hover, on/off). Choices live in `localStorage` `site-prefs` and become `<html>` attributes: `.dark`, `data-accent`, `data-corners`, `data-lines`, `data-icon-motion`. The model is `src/lib/prefs.ts`; `prefs-script.astro` is an inline head copy of `applyPrefs` that runs before paint, on `astro:before-swap` (applied to `event.newDocument`, so the swapped-in `<html>` is already dark; applying only after the swap flashes white) and on `astro:after-swap`, so keep the two in sync. `<html>` itself carries the page background and `color-scheme`, so nothing white shows through during the page crossfade. Other scripts toggle the theme with `document.dispatchEvent(new CustomEvent("site:toggle-theme"))` and open the panel with `site:open-customizer`.
- **Corners come from one place.** Use `rounded-sm/md/lg/xl` (they read `--radius-*`, set to 0 when `data-corners="sharp"`) and `rounded-round` for pill/circle controls. Never bare `rounded` (hard-coded) or `rounded-full` on a control; `rounded-full` is only for the avatar and status dots, which stay round in both modes. Inside `class:list` next to `buttonVariants`, write `!rounded-round` so it wins.
- **The site is monochrome plus one accent**, amber by default (the same palette as Louai's average-calculator app); visitors can swap it in the Customize panel, which only overrides `--brand` / `--brand-fill` per `html[data-accent]` in `global.css`. Two tokens:
  - `brand` for text, borders and focus rings (`#995A00` light, `#FFB547` dark). The dark light-mode shade keeps small text at WCAG AA; do not lighten it.
  - `brand-fill` (`#FFB547` in both themes) for filled shapes only: the banner cursor, the "current" dot, the reading progress bar. Never put text on it or use it as a text colour.
  - Use the accent only for small highlights (active nav, the `//` of eyebrow labels, hover chevrons, focus). Never for body text, backgrounds or large areas.
- **Motion respects `prefers-reduced-motion`.** Add `motion-reduce:animate-none` / `motion-reduce:transition-none` to anything that animates. Every `Box` slides in on scroll through `data-reveal` (pure CSS, `animation-timeline: view()`); pass `reveal={false}` to opt out. Never animate `opacity` on text: half-faded text fails contrast audits.
- **Theme switch is a circle reveal** from the clicked theme option (`changePrefs` in `customizer-panel.astro`): `document.startViewTransition` plus a `clip-path` animation on `::view-transition-new(root)`. The `theme-transition` class on `<html>` scopes the CSS in `global.css` so page navigations keep the default crossfade. No API or reduced motion: it switches instantly.
- **No `transition:name` morphs.** Elements that slide from one page's layout into another's were tried and rejected. Page changes use the default crossfade only.
- **A page script that adds listeners to `document` or `window`** must remove them on the next navigation (abort an `AbortController` at the top of its `astro:page-load` handler, see `toc.astro`). `document` survives view transitions, so listeners otherwise pile up.
- **Classes:** use `cn()` from `@/lib/utils` in frontmatter, or `class:list` in markup. No template-string class names.
- **Imports use the `@/` alias** for `src/`.

## Page anatomy

Every page follows the same shape. Copy it, do not invent a new layout.

- `Layout` (head, meta, OG, theme) → `PageLayout` / `ArticleLayout` / `ProjectLayout` add the navbar, footer and back link.
- `ArticleLayout` and `ProjectLayout` both render `<ReadingProgress />` (the amber bar on top) and push the navbar down with `<Navbar className="top-1" />`. A new long-read layout needs both.
- Content column is `max-w-3xl` with `md:border-x`.
- Sections are `Box` > `BoxHeader` > `BoxTitle` + `BoxContent` (`src/components/box/`), separated by `<Pattern />`.
- **One heading per section: the small mono label.** `<BoxHeader eyebrow="latest articles" />` renders `// latest articles` as the section's `<h2>` (`level={1}` for the page header in `PageLayout`). Never add a big `BoxTitle` under a label; Louai rejected the double title. `BoxTitle` is only for an article's or project's own title on its page.
- Home order (`src/pages/index.astro`): Banner → Profile (photo, name, then a 2-column grid of link cells: work, resume, GitHub, LinkedIn, X, email-copy) → About (the `about` text plus the `currently` bullets, one section) → Experience → Latest articles (3 newest) → Featured projects (the `core` ones) → Tech stack. Keep `HOME_SECTIONS` in the same order; it drives the section rail and search.
- **Lists are rows, not cards.** Every row has a top border (`border-t`), so the first row is closed off from the section label; give that label `className="pb-4"` so the gap above and below it stays 16 px. `ProjectItem` and `ArticleItem` share one shape: icon column, title, description, badges, and a `ListThumbnail` on the right from `md:` up. No chevron (rejected). `ListThumbnail` shows the image, or a muted box with the item's icon when there is none; on row hover it lifts with an amber border and glow and the image zooms in. Louai rejected card grids and compact one-line indexes, so do not bring them back.
- **`/articles` filters in place.** One `// articles` section: a row of chips (all, each category, each series with a `series` label, each with a count) above the list. The script in `src/pages/articles/index.astro` re-renders the rows from `ArticleItem`'s `data-category` / `data-series` / `data-published` attributes, sorts a series oldest first (reading order), and keeps the filter in the URL (`?category=` / `?series=`). The `/articles/categories/*` and `/articles/series/*` pages still exist for old links.
- **Site search** is a ⌘K / `/` command palette (`src/components/search.astro`). Two sources: a jump list built at build time in its frontmatter (pages, home sections, articles, projects, experience, links; no actions, Louai removed the theme and customize ones), matched by word prefix as you type; and Pagefind full-text hits from 2 characters, limited to article and project pages (`meta.type`), shown as "in articles & projects" with the matching section and excerpt even when the page's title also matched (`src/integrations/pagefind.ts` builds the index in `astro:build:done` and serves it in `pnpm dev`). A new home section needs an `id` on its `BoxHeader` and an entry in `HOME_SECTIONS` (`src/lib/constants/index.ts`), which feeds both the palette and the home section rail.
- **The profile header docks into the navbar.** The navbar's home link is the photo plus `Louai Boumediene ✓`. On the home page it starts hidden; a script in `navbar/index.astro` flies copies of the profile photo (`[data-profile-avatar] img`) and name (`[data-profile-name]`) into it as the profile scrolls under the header, and wipes the slogan and role (`[data-profile-fade]`). Progress follows scroll position. Every other page renders it docked (`data-avatar-docked="true"`). Below `sm` the Home nav link is hidden so the name fits; keep the header name and the profile name the same font and weight, or the hand-off jumps.
- **Home section rail** (`src/components/section-rail.astro`, `xl:` only): fixed in the left gutter and always visible; a panel with solid `bg-background`, solid border, `rounded-lg` (square in sharp mode), no shadow listing every `HOME_SECTIONS` entry as `01 about ──`; the current row gets a muted background, an amber number and a long amber bar. Only pages with `data-pagefind-body` are indexed: home, articles and projects. Repeated lists inside them are wrapped in `data-pagefind-ignore`. Set the result title with `data-pagefind-meta="title"` and the label with `data-pagefind-meta="type:..."`, one meta per element (Pagefind does not split `a:1, b:2`). In dev, search needs one `pnpm build` first.
- Buttons and links use `buttonVariants` (`src/lib/utils.ts`) or `LinkBtn`. Tags use `Badge`.
- **One underline style.** Never use Tailwind `underline` / `hover:underline` on links. Hover-only links (nav, row titles) wrap their text in `<span class="link-underline">`: an amber line grows on hover of the nearest `.group` (`data-active="true"` keeps it full). Inline text links use `class="link-inline"` (faint line, amber grows over it); `.prose a` gets the same automatically. Defined in `global.css`.
- **Icon-only controls are circles with a tooltip.** Use `iconButtonClass` (bordered) or `iconButtonGhostClass` (navbar search and customize) from `src/lib/utils.ts`, or `<LinkBtn iconOnly tooltip="…">`. Give them an `aria-label` and a `data-tooltip` (CSS-only, in `global.css`; `data-tooltip-side="top|right"`, `data-tooltip-align="start|end"` near screen edges). Do not also set `title`, or two tooltips show.

## Coding conventions

- TypeScript strict. No `any`, no `as` casts, no `@ts-ignore` (use `@ts-expect-error <reason>` only when a package has no types).
- Reuse an existing component before adding a new one. If it almost fits, add an optional prop.
- Do not add comments that narrate what the code does.
- `no-console` is an error.

## Gotchas

- The global `*, ::before, ::after { border-style: var(--line-style) }` rule (plus `* { border-border }`) in `global.css` is unlayered, so it beats Tailwind's layered utilities. Do not write `border-dashed` (it would ignore the visitor's line setting). A border that must always be solid or coloured needs `!`: `!border-solid`, `!border-brand`, `!border-transparent`.
- Icons wiggle on hover: CSS in `global.css` runs `icon-wiggle` (a short `transform: rotate()` shake) on every `svg` (and any `img` marked `data-wiggle`, like the tech stack logos) inside a hovered `a`, `button` or `label` while `data-icon-motion="on"`. It uses `transform`, which stacks with Tailwind v4's separate `rotate` / `translate` / `scale` properties, so an icon's own hover motion keeps working; do not put `transform-*` utilities on icons.
- **Project images are screenshots of the live site.** `scripts/screenshot-projects.mjs` (`pnpm screenshots`) opens each project's `preview` URL in headless Chrome (1280×800, dark scheme), saves `public/og-images/projects/<slug>.jpg` and points `image:` at it. It needs a local Chrome or Chromium (`CHROME_PATH` to override). `.github/workflows/project-screenshots.yml` runs it every Monday and commits the new images, so thumbnails follow the live projects. Projects without `preview` keep a hand-made image.
- Every `getCollection("blog")` call must filter `({ data }) => !data.draft`, or drafts leak into lists and get their own pages.
- Each banner command in `PROFILE_INFO.terminal` must be 29 characters or fewer. With the `~/louai $ ` prompt that is one line at desktop width; anything longer wraps mid-typing. `src/lib/terminal.ts` colours the first word, `--flags` and `"strings"`.
- Only the first position of the first company starts expanded (`openFirstPosition` in `experience.astro` → `defaultOpen` in `position-item.astro`).
- Inside a JSX expression or a dynamic tag like `<Heading>`, a literal `//` in markup becomes a JS comment and silently drops the rest of the line. Write `{"//"}`.
- The global `h1, h2, h3 { font-family: Roboto Condensed }` rule is unlayered too, so a heading needs `!font-mono` to be mono.
- Tailwind v4 `hover:` only applies under `@media (hover: hover)`. Headless Chromium reports no mouse, so start it with `--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4` to check hover states.
- Lighthouse in `pnpm dev` reports fake layout shift, because Vite injects CSS with JS. Measure on `pnpm build && pnpm preview`.
- `.prettierignore` is an allowlist: it ignores everything except `src`, `public` and a few config files.

## Commits

Conventional commits, lowercase, short: `feat: ...`, `fix: ...`, `style: ...`, `refactor: ...`, `build: ...`, `chore: ...`. A new article or project is `chore: add <name> article` / `chore: add <name> project`.
