import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { normalizePathname } from './seo/pageMeta';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';

const rootEl = document.getElementById('root')!;
const initialPath = typeof window !== 'undefined' ? window.location.pathname : '/';
const ssrPath = rootEl.getAttribute('data-ssr-path');
const matchesSsr = ssrPath !== null && normalizePathname(ssrPath) === normalizePathname(initialPath);

const appTree = (
  <StrictMode>
    <App initialPath={initialPath} />
  </StrictMode>
);

if (rootEl.hasChildNodes() && matchesSsr) {
  hydrateRoot(rootEl, appTree);
} else {
  createRoot(rootEl).render(appTree);
}
