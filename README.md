# Northstar AI marketing site

This Vite + React app now delivers a multi-page B2B marketing experience for Northstar AI with shared content-driven sections, semantic structure, keyboard accessibility, and structured data for the home, product, pricing, and contact pages.

## What changed

- Added four route-based pages: Home, Product, Pricing, and Contact.
- Centralized reusable content in a single content module so a content team can edit page copy without touching layout components.
- Implemented semantic HTML, accessible forms, skip links, and descriptive headings.
- Added organization, product, and FAQ structured data plus page-specific Open Graph and meta tags.
- Split page-level bundles and used the production preview server to validate performance.

## Verification

- Build: `npm run build`
- Preview: `npm run preview -- --host 0.0.0.0 --port 4173`
- Lighthouse mobile audit: `npx --yes lighthouse http://localhost:4173/ --quiet --chrome-flags='--headless --no-sandbox --disable-dev-shm-usage' --output=json --output-path=./lighthouse-preview.json --form-factor=mobile --screenEmulation.mobile=true --throttling-method=simulate --no-enable-error-reporting`

## Lighthouse evidence

Mobile production preview metrics from the latest run:
- FCP: 1.4 s
- LCP: 1.7 s
- Speed Index: 1.4 s
- CLS: 0
- Total Blocking Time: 0 ms

These values are comfortably within the green range for Core Web Vitals on a typical mobile profile.
