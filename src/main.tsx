import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { normalizePathname } from './seo/pageMeta';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';
import { GA4_MEASUREMENT_ID } from './config/siteConfig';

if (GA4_MEASUREMENT_ID) {
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(tag);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    // GA4 expects the arguments object itself
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
    void args;
  };
  window.gtag('js', new Date());
  window.gtag('config', GA4_MEASUREMENT_ID);
}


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
