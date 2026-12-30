import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const basePathRaw = process.env.VITE_BASE_PATH || '/';
const basePath = basePathRaw.endsWith('/') ? basePathRaw : `${basePathRaw}/`;
const siteOrigin = (
  process.env.SITE_ORIGIN ||
  (basePath !== '/' ? 'https://sonicsunsky.github.io' : 'https://herbs-formulas.cloud.run')
).replace(/\/+$/, '');
const siteBaseUrl = `${siteOrigin}${basePath}`;

function extractEntries(filePath, fields) {
  const src = fs.readFileSync(filePath, 'utf8');
  const results = [];
  const idRegex = /^\s+id:\s*'([^']+)'/gm;
  const positions = [];
  let m;
  while ((m = idRegex.exec(src)) !== null) {
    positions.push({ id: m[1], index: m.index });
  }
  for (let i = 0; i < positions.length; i++) {
    const start = positions[i].index;
    const end = i + 1 < positions.length ? positions[i + 1].index : src.length;
    const block = src.slice(start, end);
    const item = { id: positions[i].id };
    for (const field of fields) {
      const fm = block.match(new RegExp(`${field}:\\s*(?:'([^']*)'|"([^"]*)")`));
      if (fm) item[field] = fm[1] ?? fm[2];
    }
    results.push(item);
  }
  return results;
}

const herbFiles = [
  'src/data/herbsPart1.ts',
  'src/data/herbsPart2.ts',
  'src/data/herbsPart3.ts',
  'src/data/herbsPart4.ts',
  'src/data/herbsPart5.ts',
  'src/data/herbsPart6.ts',
];

const herbs = herbFiles.flatMap((rel) =>
  extractEntries(path.join(rootDir, rel), ['zhName', 'pinyin', 'enName', 'latinName'])
);

const formulaFiles = ['src/data/formulas.ts', 'src/data/formulasPart2.ts'];
const formulas = formulaFiles.flatMap((rel) =>
  extractEntries(path.join(rootDir, rel), ['zhName', 'pinyin', 'enName'])
);

// 1. Write SEO manifest for Cloud Run server-side meta injection
fs.writeFileSync(
  path.join(distDir, 'seo-manifest.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), herbs, formulas }, null, 2)
);

// 2. Inject rich baseline JSON-LD into dist/index.html
const indexHtmlPath = path.join(distDir, 'index.html');
let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8');
const staticJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Bencao Atlas · 本草图鉴',
      alternateName: 'Chinese Medicinal Herbs & Classical Formulas Compendium',
      url: siteBaseUrl,
      inLanguage: ['en', 'zh-Hans'],
      description: `Bilingual Traditional Chinese Medicine reference featuring ${herbs.length} high-frequency Chinese medicinal herbs (properties, pricing, dosage, decoction, storage) and ${formulas.length} classical daily formulas from Shennong Bencao Jing, Bencao Gangmu, and Bencao Gangmu Shiyi.`,
    },
    {
      '@type': 'ItemList',
      name: 'Chinese Medicinal Herbs (中药材目录)',
      numberOfItems: herbs.length,
      itemListElement: herbs.slice(0, 60).map((h, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${h.enName} (${h.zhName})`,
        url: `${siteBaseUrl}herb/${h.id}`,
      })),
    },
    {
      '@type': 'ItemList',
      name: 'Classical Daily TCM Formulas (三大本草经典日常药方)',
      numberOfItems: formulas.length,
      itemListElement: formulas.slice(0, 40).map((f, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${f.enName} (${f.zhName})`,
        url: `${siteBaseUrl}formula/${f.id}`,
      })),
    },
  ],
};

indexHtml = indexHtml.replace(
  '<!-- SEO_JSONLD_PLACEHOLDER -->',
  `<script type="application/ld+json">${JSON.stringify(staticJsonLd)}</script>`
);
fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8');

// 3. Generate sitemap.xml with bilingual hreflang links for all routes
const today = new Date().toISOString().slice(0, 10);
const routes = [
  { path: '', priority: '1.0', changefreq: 'weekly' },
  { path: 'formulas', priority: '0.9', changefreq: 'weekly' },
  { path: 'combiner', priority: '0.9', changefreq: 'weekly' },
  { path: 'guide', priority: '0.85', changefreq: 'monthly' },
  ...herbs.map((h) => ({ path: `herb/${h.id}`, priority: '0.8', changefreq: 'monthly' })),
  ...formulas.map((f) => ({ path: `formula/${f.id}`, priority: '0.8', changefreq: 'monthly' })),
];

const sitemapEntries = routes
  .map((r) => {
    const base = `${siteBaseUrl}${r.path}`;
    const enUrl = `${base}?lang=en`;
    const zhUrl = `${base}?lang=zh`;
    return `  <url>
    <loc>${base}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zhUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />
  </url>`;
  })
  .join('\n');

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries}
</urlset>
`;
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

// 4. Generate robots.txt
const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteBaseUrl}sitemap.xml
`;
fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

// 5. Generate GitHub Pages SPA 404.html fallback preserving clean paths & lang params
const notFoundHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Bencao Atlas · 本草图鉴</title>
    <script>
      (function () {
        var base = ${JSON.stringify(basePath)};
        var pathname = window.location.pathname;
        var rel = pathname.indexOf(base) === 0 ? pathname.slice(base.length - 1) : pathname;
        var search = window.location.search ? window.location.search.slice(1) : '';
        var target = base + '?p=' + encodeURIComponent(rel + (search ? '?' + search : ''));
        window.location.replace(target);
      })();
    </script>
  </head>
  <body></body>
</html>
`;
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

console.log(
  `SEO postbuild complete: ${herbs.length} herbs, ${formulas.length} formulas, ${routes.length} bilingual sitemap URLs generated (base=${basePath}).`
);
