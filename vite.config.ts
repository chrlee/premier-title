import { readFile, readdir } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// Serve the same HTML and crawler files during development as the static build.
const pagesPlugin: Plugin = {
  name: 'premier-pages',
  configureServer(server) {
    return () => {
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        try {
          const path = req.url?.split('?')[0] ?? '/';
          const { pages, crawlerFiles, renderPage } = (await server.ssrLoadModule(
            '/src/seo.tsx'
          )) as typeof import('./src/seo');
          const filename = path.slice(1);
          if (filename === 'sitemap.xml' || filename === 'robots.txt') {
            res.setHeader(
              'Content-Type',
              filename === 'sitemap.xml' ? 'application/xml' : 'text/plain'
            );
            return res.end(crawlerFiles[filename]);
          }
          const route = path.replace(/(\/index)?\.html$|\/$/, '') || '/';
          const page = pages.find((entry) => entry.path === route);
          const template = await server.transformIndexHtml(
            '/index.html',
            await readFile('index.html', 'utf8')
          );
          res.statusCode = page ? 200 : 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(renderPage(template, page));
        } catch (error) {
          next(error);
        }
      });
    };
  },
  async configurePreviewServer({ config, middlewares }) {
    const dir = config.build.outDir;
    const files = await readdir(dir);
    const missing = await readFile(dir + '/404.html');
    // Vite has served assets and resolved clean URLs before this hook runs.
    return () => {
      middlewares.use((req, res, next) => {
        const filename = req.url?.split('?')[0].slice(1).replace(/\/$/, '.html');
        if (filename && files.includes(filename)) {
          req.url = '/' + filename;
          return next();
        }
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(missing);
      });
    };
  }
};

export default defineConfig({
  appType: 'mpa',
  plugins: [react(), pagesPlugin],
  publicDir: 'static',
  build: { outDir: 'build' }
});
