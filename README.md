# Zonos

The Next.js website and dashboard share a Bun workspace and root lockfile with the Blume docs.

## Development

Run `bun install --frozen-lockfile` at the repository root, then `bun run dev`.
Configure `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` for the same
Clerk instance in `apps/website/.env.local` and `apps/dashboard/.env.local`. If
your website env file is already set up, `bun --env-file=apps/website/.env.local run dev`
passes those keys to both workspaces locally.

Use http://localhost:3000 as the entry point. It shows the homepage when signed
out and redirects to `/dashboard` when signed in. `/home` always serves the
homepage. `/docs` and `/blog` are served by Blume. The dashboard app listens
on port 3001 behind the website in development.

`bun run build` builds all three apps. To build one, pass `--filter=website`,
`--filter=dashboard`, or `--filter=docs`. Environment files belong in their respective app directories.

## Deployment

Use separate Vercel projects with root directories `apps/website` and `apps/docs`.
Enable skipping unaffected projects on both. Set `DOCS_ORIGIN` on the website to the
docs deployment origin and `NEXT_PUBLIC_SITE_URL` on the docs project to the public
website origin. The website forwards `/docs` and its assets to the docs project.

To enable the dashboard on the public origin, deploy `apps/dashboard` as a
separate project with the same Clerk instance keys as the website. Set
`DASHBOARD_ORIGIN` on the website to the origin of that deployment. This
enables the signed-in redirect and forwards `/dashboard` and its assets. The
dashboard validates the Clerk session on its own.

## Website

Paths below are relative to `apps/website` unless specified otherwise.

The active website pages live under `src/app/(home)/`. The former Story and Philosophy routes and their supporting assets are preserved under `archive/site-cleanup-2026-12-04/` at the repository root.

Run `bun run lint` to check lint and formatting, `bun run lint:fix` for safe fixes, or `bun run format` to format source files.

## Theme

The home layout imports `src/app/globals.css`, which scopes the charcoal and mint palette to the home layout and its routes. Shared document markup, metadata, fonts, the navbar, and the footer live in `src/app/site-document.tsx`. The original microsite mint theme is preserved with its layout in the archive.

`globals.css` owns typography, spacing, layout, animation, and the Tailwind token mappings. All consolidated component styles remain in the components layer, below Tailwind utilities. Use `bg-background`, `text-foreground`, `text-primary`, `text-muted-foreground`, `bg-card`, `border-border`, and `ring-ring` instead of hardcoded colors. Opacity modifiers such as `bg-primary/10` work normally. Preflight is intentionally omitted to preserve the established layout. Static SVG artwork, image assets, and canvas shading still contain illustration-specific colors; swapping the CSS palette does not recolor those assets. The style-guide source is preserved in the archived secondary pages.

## MDX content

The sector MDX entries and images are archived with the microsite. The parser and MDX renderer remain in `src/lib/content/` and `src/components/mdx/`.

## UI components

Reusable UI primitives live in `src/components/ui` and hold Tailwind classes using
the semantic theme tokens in `src/app/globals.css`. Use `cn()` from `src/lib/utils.ts`
for class merging and variant helpers for component variants. Sector cards live in
`src/app/components/sector-card.tsx` (full and compact variants). Badges and badge
lists are shared components; carousel cards show one row with an overflow count.
CSS modules are not used.

## Archived routes and sheets

The ignored root `archive/` is outside TypeScript and Vercel inputs. The dedicated sector and intercepted Silk route templates remain under `archive/secondary-pages-2026-11-20/`. Their reusable views, article, card, and sheet components remain in `src/app/components/`. The floating menu and micro-dashboard are retained as components.

Set `NEXT_PUBLIC_SITE_URL` to the production origin for canonical and social image
URLs. On Vercel the production deployment origin is used automatically; local
builds use `http://localhost:3000`.
