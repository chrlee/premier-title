import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import { App, pages } from './App';
import { email, telephone } from './ContactLinks';

export { pages };

// Keep preview hosts and request query strings out of public URLs.
const origin = 'https://premiertitleus.com';
const home = origin + '/';
const shareImage = origin + '/images/share.jpg';
const imageAlt = 'Premier Title & Settlement Co. with an illustration of a Virginia home';
const organization = {
  '@type': 'Organization',
  '@id': home + '#organization',
  name: 'Premier Title & Settlement Co.',
  alternateName: 'Premier Title',
  url: home,
  logo: origin + '/mark.svg',
  telephone,
  email,
  areaServed: ['Washington, DC', 'Maryland', 'Virginia']
};
const website = {
  '@type': 'WebSite',
  '@id': home + '#website',
  url: home,
  name: organization.alternateName,
  publisher: { '@id': organization['@id'] }
};

type Page = (typeof pages)[number];

function structuredData(page: Page, url: string) {
  const provider = { '@id': organization['@id'] };
  const webPage = {
    '@type': page.schemaType ?? 'WebPage',
    '@id': url + '#webpage',
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-US',
    isPartOf: { '@id': website['@id'] },
    mainEntity: page.service
      ? { '@type': 'Service', '@id': url + '#service', name: page.service, url, provider }
      : provider,
    breadcrumb:
      page.path === '/'
        ? undefined
        : {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: home },
              { '@type': 'ListItem', position: 2, name: page.heading ?? page.label, item: url }
            ]
          }
  };

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [organization, website, webPage]
  }).replace(/</g, '\\u003c');
}

function PageHead({ page }: { page?: Page }) {
  if (!page) {
    return (
      <>
        <title>Page not found | Premier Title</title>
        <meta name="robots" content="noindex, follow" />
      </>
    );
  }

  const url = origin + page.path;
  return (
    <>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content="max-image-preview:large" />
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={organization.name} />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={shareImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
      <meta name="twitter:image" content={shareImage} />
      <meta name="twitter:image:alt" content={imageAlt} />
      <link rel="preload" href="/images/virginia-home.webp" as="image" fetchPriority="high" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredData(page, url) }}
      />
    </>
  );
}

export function renderPage(template: string, page?: Page) {
  const path = page?.path ?? '/404';
  const head = renderToStaticMarkup(<PageHead page={page} />);
  const markup = renderToString(<App path={path} />);
  return template
    .replace('<!--page-head-->', () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${path}">${markup}</div>`);
}

export const crawlerFiles = {
  'robots.txt': `User-agent: *
Allow: /

Sitemap: ${origin}/sitemap.xml
`,
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(({ path }) => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`
};
