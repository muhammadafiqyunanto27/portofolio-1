# PORTOFOLIO-1 — Contemporary Editorial Personal Portfolio

A reusable personal portfolio template built with **Astro 5**, **React 19 (Astro Islands)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**, designed with a **Contemporary Editorial × Creative Studio** aesthetic for UI/UX designers, graphic designers, photographers, creative directors, frontend developers, and freelancers.

## Architecture & Highlights

- **Static-First Rendering**: Astro layouts, sections, and dynamic case-study routes (`src/pages/`, `src/layouts/`, `src/components/astro/`) emit clean semantic HTML with minimal client JS.
- **Interactive Motion Islands (`src/components/react/`)**:
  - `Navigation` (`client:load`): Sticky header with brand monogram and accessible Framer Motion mobile drawer.
  - `HeroShowcase` (`client:load`): Coordinated staggered typography entrance and layered dual-image portrait composition.
  - `SelectedWorksGrid` (`client:visible`): Interactive category filter (`layoutId`), scroll-linked image parallax, hover zoom, and desktop fine-pointer custom cursor.
  - `ExpertiseInteractive` (`client:visible`): Interactive typography-driven discipline showcase with Lucide icons and smooth accordion transitions.
  - `ContactActions` & `BackToTopButton` (`client:visible`): Direct `mailto:` CTA, clipboard email copy with live status feedback, and smooth scroll-to-top.
- **Custom Brand Identity**: Bespoke geometric-editorial SVG favicon (`public/favicon.svg`) matching the `#20211E`, `#F5F3EE`, and `#A4A77B` palette.
- **Accessible & Motion-Safe**: Honors `prefers-reduced-motion: reduce` across CSS and Framer Motion (`MotionConfig reducedMotion="user"`).

## Design Tokens

- **Background**: `#F5F3EE`
- **Surface**: `#ECE9E1` (`#E4E0D6` strong tint)
- **Primary Ink**: `#20211E`
- **Secondary Stone**: `#77776F` (`#5B5C55` WCAG AA text companion)
- **Accent Olive**: `#A4A77B` (`#56593A` WCAG AA text companion)
- **Border**: `#DCDAD2`
- **Typography**: Self-hosted via `@fontsource` (`Cormorant Garamond`, `Instrument Sans`, `IBM Plex Mono`).

## Photography Credits (Unsplash License)

All photography assets are optimized locally as `.webp` files in `public/images/` and sourced from Unsplash under the Unsplash License:
- `editorial-portrait.webp` — Unsplash (`photo-1759229874914-c1ffdb3ebd0c`)
- `editorial-fashion.webp` — Unsplash (`photo-1678802013089-574e360074d7`)
- `creative-workspace.webp` — Unsplash (`photo-1519219788971-8d9797e0928e`)
- `architecture-interior.webp` — Unsplash (`photo-1759300631960-be501eb8ceea`)
- `branding-identity.webp` — Unsplash (`photo-1741896135705-9dfb73461085`)
- `uiux-showcase.webp` — Unsplash (`photo-1597116301625-170b0fbe61d6`)
- `creative-campaign.webp` — Unsplash (`photo-1597696929736-6d13bed8e6a8`)
- `lifestyle-supporting.webp` — Unsplash (`photo-1772588627385-88cd4227f155`)

## Customizing Content

- `src/data/portfolio.ts` — Edit `portfolioData` to customize personal information, metrics, projects, case studies, about narrative, expertise, and social links.
- `src/types/portfolio.ts` — Strict TypeScript types for all portfolio data.
- `public/images/` — Swap local `.webp` assets while preserving aspect ratios and `objectPosition`.
- `.env.example` — Copy to `.env` and set `PUBLIC_SITE_URL` for canonical URLs, Open Graph metadata, `sitemap.xml`, and `robots.txt`.

## Scripts

- `npm run dev` — Start local Astro dev server
- `npm run build` — Build static production site into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run typecheck` — Run `astro check && tsc --noEmit`
- `npm run lint` — Run ESLint
- `npm test` — Run unit and React island tests via Vitest
