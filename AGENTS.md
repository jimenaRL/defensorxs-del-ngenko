
<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project

Defensorxs del ngenko school's website.
The website is responsive, data-driven built with Next.js 16, React 19, and JavaScript.
It uses server components for page content and client components only where browser interaction is required.


## "Security rules"
- No secrets in front-end code. Secrets go only in .env, which stays in .gitignore.
- Show anything a visitor types as plain text, never as HTML.
- No new packages or outside scripts without asking me first. Pin exact versions.
- Never turn off a security rule to make an error go away. Propose a narrower rule instead.

## Repository layout

- `src/app/` contains the Next.js layout and routes.
- `src/components/` contains React components and component-level CSS Modules.
- `src/data/` contains editable JSON content.
- `src/lib/loadContent.js` loads and validates JSON content on the server.
- `public/` contains static assets.


## Development rules

- Use the existing JavaScript, JSX, CSS Module, and JSON patterns.
- Prefer server components. Add `"use client"` only for components that need
  browser APIs, hooks, or event handlers.
- Keep editable copy and structured content in `src/data/*.json`; avoid
  hardcoding page content in components.
- Use the `@/*` alias for source imports when it improves clarity.
- Preserve the existing responsive layout and accessibility behavior.
- Keep component-specific styles in the matching CSS Module. Put truly global
  styles in `src/app/globals.css`.
- Do not introduce TypeScript or a new UI framework without an explicit
  request.

## Done means
Checked at 375px wide, no red errors in the console, and you tell me what you tested.

## Content and validation

- `src/data/site.json` contains page metadata, navigation, and section text.
- Changes to JSON content are read on the next page request.
- Run `npm run lint` after JavaScript or JSX changes.
- Run `npm run build` for changes that affect Next.js rendering or routing.


## Project routes

All internal navigation must work through Next.js links, including direct entry and browser refresh on nested pages.

| Route | Purpose |
| --- | --- |
| `/` | About the school / home |
| `/ediciones` | Previous editions of the school |
| `/surterritoria` | Sur Territoria collective presentation |
| `/ayuda` | How to help page |

There are two ediciones routes with one data-driven
`app/ediciones/[slug]/page.tsx`; return a real 404 for unknown slugs.
Other routes uses normal page files. A `not-found.tsx` is included.
If compatibility with the static export is needed, add redirects from the
corresponding `.html` paths to these clean paths.

## Shared site shell

- Header: a home-linked site identity/logo placeholder and a four-item primary
  navigation in this order: about/home (`/`),
  escuela (`/escuela`), ediciones (`/ediciones`), surterritoria (`/surterritoria`), ayuda (`/ayuda`). Desktop navigation is visible at wider widths. Mobile has an accessible open/close menu containing
  the same links in the same order. Indicate the active page and close the
  menu after navigation.
- Place the skip link before the header; it targets the page's main content.
  Use semantic `header`, `nav`, `main`, and `footer` landmarks. Do not render
  duplicate desktop/mobile navigation as simultaneously active controls.
- Every route uses the same footer: one small, centered, year-like text
  placeholder. The source footer has no navigation or social-link groups.
- Make the content usable on desktop and mobile.

## Home (`/`): eight sections, in order

There is one coherent page heading and subordinate headings; section names below
are semantic identifiers for placeholder content.

1. **Introduction:** site/school heading, introductory paragraph, and three
   supporting image placeholders.
2. **Purpose:** introductory heading and two distinct goal statements.
3. **Videos:** six video placeholders. Each video has a three lines paragraph explanation below.
4. **Context:** heading and descriptive paragraph about the geografical place,
   the communities the natural and geological history. Three image placeholders.
5. **Why the school matters:** prominent heading and explanatory paragraph.
6. **School pedagogy presentation:** heading, short introduction, one image placeholder,
   and an accordion with three independently labeled topics. Each accordion
   panel holds two short text blocks. Buttons must expose expanded state and
   work with keyboard and touch.
7. **Programme call to action:** one image placeholder, prominent statement,
   and a button/link to the GofundMe campaign https://www.gofundme.com/f/spirit-of-water-school-mapuche-youth-defend-their-rivers.
8. **Nuestro territorio:** six distinct placeholder images with short optional
    captions. Provide previous/next and direct slide selection, plus an
    accessible full-size view with close and previous/next controls. Do not
    count duplicated thumbnail/lightbox markup as additional images.