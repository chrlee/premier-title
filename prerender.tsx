import { readFile, writeFile } from 'node:fs/promises';
import { crawlerFiles, pages, renderPage } from './src/seo';

const template = await readFile('build/index.html', 'utf8');
for (const page of pages) {
  const file = page.path === '/' ? '/index' : page.path;
  await writeFile(`build${file}.html`, renderPage(template, page));
}

// A top-level 404 prevents Cloudflare Pages from serving the homepage for unknown URLs.
await writeFile('build/404.html', renderPage(template));
for (const [name, contents] of Object.entries(crawlerFiles)) {
  await writeFile('build/' + name, contents);
}
