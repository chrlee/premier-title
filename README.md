# Premier Title & Settlement Co.

The site uses React, TypeScript, and Vite. Install dependencies with `bun install --frozen-lockfile` and run `bun run dev` for local development. Use Node.js 22.12 or newer.

- `bun run check` checks TypeScript.
- `bun run lint` runs Prettier and ESLint.
- `bun run build` builds the client and renders each page to static HTML.
- `bun run preview` serves the production build locally.

Deploy the contents of `build/` to a static host with clean URLs enabled. For example, a request for `/services` should serve `services.html`. The page list is in `src/App.tsx`.

The Qualia loader in `index.html` supplies the quote widget for both “Get an Instant Quote” and “Access Your Closings”. To verify a deployment, check that both actions open the widget and that the page shows the contact dialog when the widget is blocked. Google Analytics is configured in the same HTML template.
