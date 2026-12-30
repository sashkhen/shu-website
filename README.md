# Personal website

- one page with sections, plus case studies written in MDX
- light and dark themes, following the OS until the visitor picks one
- the right theme from the first paint, rendered on the server
- responsive
- installable (web app manifest)
- UI kit documented in Storybook
- texts kept in translation files

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

Requirements: Node.js 26 (see `.nvmrc`) and pnpm (version pinned in `package.json` → `packageManager`, enable with `corepack enable`).

```bash
nvm use        # or: fnm use
cp .env.local.example .env.local   # then adjust values
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

To browse the components and their props in Storybook, on [http://localhost:6006](http://localhost:6006), run:

```bash
pnpm sb:dev
```

Before you commit, run the same checks as CI:

```bash
pnpm lint        # pnpm lint:fix to fix what it can
pnpm typecheck
pnpm build
```

This project uses [`next/font`](https://nextjs.org/docs/app/getting-started/fonts) to automatically optimize and load custom fonts.

## Contributing

### Components

This project utilizes [`generate-react-cli`](https://github.com/arminbro/generate-react-cli) for bootstrapping components.

Components live in two places:

- `src/ui/` – the UI kit: reusable components that get everything through props and know nothing about this site (`Button`, `RadioGroup`). Each has Storybook stories.
- `src/components/` – this site's components, which may use the theme, translations, routes and `data.json` (`Header`, `ThemeToggle`).

`src/components/` can import from `src/ui/`, never the other way round (Biome checks it). The one exception is `Link`, which reads its "(opens in new tab)" text from the translations.

Components accept every native prop of the element they render, and pass on the ones they don't use:

- props they set themselves, like `type` or `aria-label`, are defaults the caller can override
- `className` and `style` are merged with the component's own
- event handlers run after the component's own

Type them with `ComponentProps<"div">`, which includes `ref`. Leave a prop out with `Omit` only when it can't work: `children`, for a component that draws its own content. For any other prop, say why in a comment.

Import each by its own path, with the alias: `@/ui/Button`, `@/components/Header`.

To generate a new UI kit component, with a story, run:

```bash
pnpm gen:ui Button
```

To generate a new site component, run:

```bash
pnpm gen:component Header
```

To generate new page (route folder in `src/app/` with `page.tsx`, `page.module.css` and `loading.tsx`), run:

```bash
pnpm gen:page blog
```

Templates live in `./templates/`.

### Icons

Icons live in `src/icons/`. Each is a component built on `Svg`, so they all take the same props:

- `size` – a number or a string, `1em` by default, so an icon follows the text. CSS classes still override it.
- `color` – the main color, the text color by default.
- `fill` and `stroke` – the inside and the line, each with its own color, as on an `<svg>`. By default, icons are outlines: a `stroke` and no `fill`. Pass `fill="currentColor"` for a solid one. The exceptions are `AutoIcon`, which is half filled, `ShuIcon` and `DorkaIcon`, which are only a `fill`, and `ArrowIcon`, which takes no `fill` because it has no inside.
- `strokeWidth` – line thickness, 1.5 by default. It scales with the icon.
- `title` – names the icon for screen readers. Icons are hidden from them by default, because most sit next to text or in a labeled button.
- anything else an `<svg>` accepts.

To add one:

1. Use a 16×16 `viewBox`. The logo and Dorka have their own.
2. Set the default `fill` or `stroke` to `currentColor` in the component's props and pass it to `Svg`, like the other icons do. Paths inherit it, so don't put colors on them.
3. Add it to `src/icons/Icons.stories.tsx`.

Only `Svg.tsx` has a raw `<svg>` (Biome checks it). The one exception is `opengraph-image.tsx`, which is drawn outside the page.

### Case studies

Case studies are MDX pages in `src/app/work/<slug>/page.mdx`. They share the layout in `src/app/work/layout.tsx`, and `src/mdx-components.tsx` maps Markdown to the site's components. Add new ones to `src/app/sitemap.ts`.

### UI Data

In order to update static data that appears in UI please update `./src/constants/data.json`. For localization, please see [Localization](#localization).

In order to update metadata used in `<head>` and the web app manifest, please update `./src/constants/metadata.ts`.

### Typography

Text styles are `--type-*` variables in `src/app/globals.css`, each a full `font` value: `font: var(--type-label)`. The big ones step up at 768px and 1024px. Text in small capitals also gets `letter-spacing: var(--tracking-caps)`. Storybook shows them all on its Typography page.

Text fields need at least 16px (`--type-body`), or iOS zooms in when they get focus.

### Theme

- `src/app/globals.css` – all colors, as CSS variables. `light-dark()` holds the light and dark values together.
- `src/user-preferences/theme.ts` – the modes, variants and defaults. It repeats the page background colors as hex for places that can't read CSS (theme-color tags, manifest, social preview image), so update both.
- `src/app/layout.tsx` – reads the visitor's choice from cookies and sets it on `<html>`, so the first paint is already right.
- `src/contexts/ThemeProvider.tsx` – `useTheme()` reads and changes the theme, and saves the choice to a cookie.

The visitor can pick Auto, Light or Dark. Auto follows the OS. There is one variant (color palette) for now, `billboard`.

### Localization

This project utilizes [`react-intl`](https://formatjs.github.io/docs/react-intl/) for managing translations.

In order to add dictionary:

- add `./src/dictionaries/[lang].json` file
- run `pnpm compile:all` to pre-compile your messages for performance
- add pre-compiled dictionary to `./src/utils/get-dictionary.ts`

Pre-compiled dictionaries are generated, not committed (`src/dictionaries-compiled/` is gitignored): the pre-compile command runs after `pnpm install`, and every time you start the dev server (once) or build the app.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/getting-started/deploying) for more details.
