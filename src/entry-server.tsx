import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { getAllPrerenderPaths, getPageMetaAndSchema, getSitemapPaths } from './seo/pageMeta';

export { getAllPrerenderPaths, getSitemapPaths };

export function render(pathname = '/') {
  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>,
  );
  const meta = getPageMetaAndSchema(pathname);
  return { appHtml, ...meta };
}
