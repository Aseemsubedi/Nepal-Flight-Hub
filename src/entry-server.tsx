import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import {
  getAllRenderTargets,
  getPageMetaAndSchema,
  getSitemapPaths,
} from './seo/pageMeta';

export { getAllRenderTargets as getAllPrerenderPaths, getSitemapPaths };

export function render(pathname = '/') {
  const appHtml = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>,
  );
  const meta = getPageMetaAndSchema(pathname);
  return { appHtml, ...meta };
}
