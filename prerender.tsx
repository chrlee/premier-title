import { readFile, writeFile } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { App, pages } from './src/App';

const template = await readFile('build/index.html', 'utf8');
for (const { path } of pages) {
  const markup = renderToString(<App path={path} />);
  const html = template.replace(
    '<div id="root"></div>',
    () => `<div id="root" data-path="${path}">${markup}</div>`
  );
  await writeFile(`build${path === '/' ? '/index' : path}.html`, html);
}
