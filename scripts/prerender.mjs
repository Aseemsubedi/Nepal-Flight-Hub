import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function prerender() {
  const indexPath = path.join(distDir, 'index.html');
  const template = await fs.readFile(indexPath, 'utf-8');

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render, getAllPrerenderPaths, getSitemapPaths } = await import(
    pathToFileURL(serverEntryPath).href
  );
  const routes = getAllPrerenderPaths();
  const sitemapRoutes = getSitemapPaths();

  for (const routePath of routes) {
    const { appHtml, title, description, canonical, robots, jsonLd, alternates, lang } = render(routePath);
    const safeTitle = escapeHtml(title);
    const safeDesc = escapeHtml(description);
    const safeCanonical = escapeHtml(canonical);
    const safeRobots = escapeHtml(robots);

    const seoHeadBlock = [
      `<title>${safeTitle}</title>`,
      `    <meta name="description" content="${safeDesc}" />`,
      `    <link rel="canonical" href="${safeCanonical}" />`,
      `    <meta property="og:url" content="${safeCanonical}" />`,
      `    <meta property="og:title" content="${safeTitle}" />`,
      `    <meta property="og:description" content="${safeDesc}" />`,
      `    <meta name="twitter:title" content="${safeTitle}" />`,
      `    <meta name="twitter:description" content="${safeDesc}" />`,
      ...(alternates ?? []).map(
        (a) => `    <link rel="alternate" hreflang="${escapeHtml(a.hreflang)}" href="${escapeHtml(a.href)}" />`,
      ),
    ].join('\n');

    let html = template.replace(
      /<!--__SEO_HEAD_START__-->[\s\S]*?<!--__SEO_HEAD_END__-->/,
      seoHeadBlock,
    );

    html = html.replace(
      /<!--__ROBOTS_META__-->[\s\S]*?<!--__ROBOTS_META_END__-->/,
      `<meta name="robots" content="${safeRobots}" />`,
    );

    if (lang && lang !== 'en') {
      html = html.replace('<html lang="en">', `<html lang="${escapeHtml(lang)}">`);
      html = html.replace('<meta property="og:locale" content="en_US" />', '<meta property="og:locale" content="ne_NP" />');
    }

    const jsonLdScript = `<script type="application/ld+json">${jsonLd}</script>`;
    html = html.replace('<!--__JSON_LD__-->', jsonLdScript);
    html = html.replace(
      '<div id="root"></div>',
      `<div id="root" data-ssr-path="${escapeHtml(routePath)}">${appHtml}</div>`,
    );

    if (routePath !== '/') {
      // The hero background is only used on the home page; don't make mobile download it elsewhere.
      html = html.replace(/\s*<link rel="preload" as="image" href="\/images\/hero-bg\.webp"[^>]*>/, '');
    }

    if (routePath === '/') {
      await fs.writeFile(indexPath, html, 'utf-8');
    } else if (routePath === '/404') {
      // Served by Apache/LiteSpeed via "ErrorDocument 404 /404.html" with a real 404 status
      await fs.writeFile(path.join(distDir, '404.html'), html, 'utf-8');
    } else {
      const cleanRel = routePath.replace(/^\/+/, '');
      const dirIndexFile = path.join(distDir, cleanRel, 'index.html');
      const flatHtmlFile = path.join(distDir, `${cleanRel}.html`);
      await fs.mkdir(path.dirname(dirIndexFile), { recursive: true });
      await fs.writeFile(dirIndexFile, html, 'utf-8');
      await fs.writeFile(flatHtmlFile, html, 'utf-8');
    }
  }

  // Generate clean sitemap.xml containing only indexable pages + homepage hero/package images
  const existingSitemap = await fs.readFile(path.join(publicDir, 'sitemap.xml'), 'utf-8');
  const imageTagsMatch = existingSitemap.match(/<image:image>[\s\S]*?<\/image:image>/g) ?? [];
  const today = new Date().toISOString().slice(0, 10);

  const hubRoutes = new Set(['/flights', '/visa-assistance', '/treks', '/vacations', '/web-check-in']);

  const sitemapUrls = sitemapRoutes.map((routePath) => {
    const loc = `https://nepalflighthub.com${routePath === '/' ? '/' : routePath}`;
    if (routePath === '/') {
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n${imageTagsMatch
        .map((tag) => `    ${tag.replace(/\n\s*/g, '\n    ')}`)
        .join('\n')}\n  </url>`;
    }
    const isHub = hubRoutes.has(routePath);
    const isHighIntentDetail =
      routePath.startsWith('/flights/') ||
      routePath.startsWith('/visa-assistance/') ||
      routePath.startsWith('/treks/') ||
      routePath.startsWith('/vacations/');
    const priority = isHub ? '0.9' : isHighIntentDetail ? '0.85' : '0.7';
    const freq = isHub || routePath.startsWith('/flights/') ? 'daily' : 'weekly';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
  });

  const fullSitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset\n  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"\n>\n${sitemapUrls.join('\n')}\n</urlset>\n`;

  await fs.writeFile(path.join(distDir, 'sitemap.xml'), fullSitemap, 'utf-8');
  await fs.writeFile(path.join(publicDir, 'sitemap.xml'), fullSitemap, 'utf-8');
  await fs.rm(ssrDir, { recursive: true, force: true });

  console.log(
    `[prerender] Built ${routes.length} pre-rendered HTML pages + updated sitemap.xml (${sitemapRoutes.length} indexable URLs)`,
  );
}

prerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
