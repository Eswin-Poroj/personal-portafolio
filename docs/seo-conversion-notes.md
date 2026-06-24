# SEO and Conversion Notes

Date: 2026-03-30

## SEO Improvements Applied

- Updated base metadata and social tags in `index.html`:
  - `description`, `keywords`, `author`, `robots`
  - Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`)
  - Twitter tags (`twitter:title`, `twitter:description`, `twitter:image`)
- Added `canonical` link and runtime update for current route URL.
- Added structured data (`Person`) via JSON-LD.
- Added `site.webmanifest`, `robots.txt`, and `sitemap.xml` under `public/`.

## Dynamic Route Metadata

Created hook: `src/presentation/hooks/usePageMeta.ts`

Used in:
- `HomePage.tsx`
- `ProjectDetailPage.tsx`
- `NotFoundPage.tsx`

This keeps browser title and key meta tags aligned with current route content.

## Conversion Improvements Applied

In `ContactSection`:
- Contact form now opens the user's email client with subject/body prefilled (`mailto:` flow).
- Added quick action CTAs for WhatsApp and direct email.
- Improved helper copy and status messaging for clearer user feedback.

## Analytics Activation

Tracking events were instrumented in hero CTAs, project cards, contact interactions, and community lightbox.

Analytics providers are optional and environment-driven:

- `VITE_GA_MEASUREMENT_ID` enables Google Analytics 4.
- `VITE_PLAUSIBLE_DOMAIN` enables Plausible script loading.

Setup files:

- `src/presentation/utils/analyticsProvider.ts`
- `src/presentation/utils/analytics.ts`
- `src/presentation/components/layout/RootLayout.tsx` (SPA pageview tracking)
- `.env.example` (variable reference)

## Deployment Follow-up

- Replace `https://eswinporoj.dev` in `public/sitemap.xml` and `public/robots.txt` if your final production domain is different.