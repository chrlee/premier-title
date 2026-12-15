import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

// Check the files crawlers actually receive, before any client JavaScript runs.
const origin = 'https://premiertitleus.com';
const read = (file) => readFileSync('build/' + file, 'utf8');
const files = readdirSync('build').filter((file) => file.endsWith('.html') && file !== '404.html');
const urls = files.map((file) => origin + '/' + (file === 'index.html' ? '' : file.slice(0, -5)));

test('the sitemap lists every public page once and robots.txt points to it', () => {
  const locations = Array.from(read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
  assert.deepEqual(locations.sort(), [...urls].sort());
  assert.ok(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));
  assert.doesNotMatch(read('robots.txt'), /^Disallow:\s*\/\s*$/im);
});

test('pages have unique titles and descriptions and consistent canonical and share URLs', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const [index, file] of files.entries()) {
    const html = read(file);
    const head = html.split('</head>')[0];
    const url = urls[index];
    assert.equal(html.match(/<h1>/g)?.length, 1, file);
    assert.doesNotMatch(head, /noindex/i);
    assert.equal(head.match(/<title>/g)?.length, 1, file);
    const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(title && description, file);
    titles.add(title);
    descriptions.add(description);
    assert.equal(head.match(/rel="canonical"/g)?.length, 1, file);
    assert.ok(head.includes(`rel="canonical" href="${url}"`), file);
    assert.ok(head.includes(`property="og:url" content="${url}"`), file);
    assert.ok(head.includes(`property="og:title" content="${title}"`), file);
    assert.ok(head.includes(`name="twitter:description" content="${description}"`), file);
    const image = new URL(head.match(/property="og:image" content="([^"]+)"/)[1]);
    assert.equal(image.origin, origin);
    assert.ok(existsSync('build' + image.pathname));

    const schema = JSON.parse(
      head.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]
    );
    const graph = schema['@graph'];
    const page = graph.find((node) => node.url === url && node['@type'].endsWith('Page'));
    assert.ok(page, file);
    const business = graph.find((node) => node['@type'] === 'Organization');
    const entity = page.mainEntity;
    assert.equal((entity.provider ?? entity)['@id'], business['@id']);
  }
  assert.equal(titles.size, files.length);
  assert.equal(descriptions.size, files.length);
});

test('the Cloudflare Pages error document is excluded from search', () => {
  const html = read('404.html');
  assert.match(html, /name="robots" content="noindex/);
  assert.match(html, /<h1>Page not found<\/h1>/);
  assert.doesNotMatch(html, /rel="canonical"/);
});
