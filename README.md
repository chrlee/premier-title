# Premier Title & Settlement Co.

The site uses React, TypeScript, and Vite. Install dependencies with `bun install --frozen-lockfile` and run `bun run dev` for local development. Use Node.js 22.12 or newer.

- `bun run check` checks TypeScript.
- `bun run lint` runs Prettier and ESLint.
- `bun run build` builds the client and renders each page to static HTML.
- `bun run test:seo` checks the generated HTML, structured data, sitemap and crawler instructions after a build.
- `bun run preview` serves the production build locally.

Deploy the contents of `build/` to a static host with clean URLs enabled. For example, a request for `/services` should serve `services.html`. The page list is in `src/App.tsx`.

The Qualia loader in `index.html` supplies the quote widget for both “Get an Instant Quote” and “Access Your Closings”. To verify a deployment, check that both actions open the widget and that the page shows the contact dialog when the widget is blocked. Google Analytics is configured in the same HTML template.

## Search and sharing

Keep the public routes, search titles, descriptions and visible headings together in `src/App.tsx`. The renderer in `src/seo.tsx` uses `https://premiertitleus.com` for canonical links, the sitemap, JSON-LD and share previews. Keep the public hostname consistent with the preferred domain in Cloudflare. The link preview uses `static/images/share.jpg` at 1200 × 630 pixels.

Deploy the full build, including `404.html`, `robots.txt`, `sitemap.xml` and `_headers`. The header rules exclude Cloudflare's `pages.dev` hosts from indexing. Avoid a catch-all rewrite to the homepage. After deployment, check that a missing URL returns HTTP 404, the www domain redirects to the preferred host while preserving the path, and the public pages have no `noindex` header. Submit `https://premiertitleus.com/sitemap.xml` to Google Search Console and Bing Webmaster Tools.

## Analytics

The site sends `quote_click`, `closings_click`, `phone_click` and `email_click` through the existing GA4 tag. The fallback records `qualia_unavailable` and `qualia_retry` with the original `intent` of `quote` or `closings`. These events measure clicks and widget availability. Use a confirmed transaction from Qualia to count completed quotes.
