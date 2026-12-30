import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const basePathRaw = process.env.VITE_BASE_PATH || '/';
const basePath = basePathRaw.endsWith('/') ? basePathRaw : `${basePathRaw}/`;
const siteOrigin = (
  process.env.SITE_ORIGIN ||
  (basePath !== '/' ? 'https://sonicsunsky.github.io' : 'https://bencao-atlas.example.com')
).replace(/\/+$/, '');
const siteBaseUrl = `${siteOrigin}${basePath}`;

function extractEntries(filePath, fields) {
  const src = fs.readFileSync(filePath, 'utf8');
  const results = [];
  const blockRegex = /\{\s*id:\s*'([^']+)'[\s\S]*?(?=\n  \},\n  \{|\n  \},\n\];)/g;
  let match;
  while ((match = blockRegex.exec(src)) !== null) {
    const block = match[0];
    const item = { id: match[1] };
    for (const field of fields) {
      const m = block.match(new RegExp(`${field}:\\s*'([^']+)'`));
      if (m) item[field] = m[1];
    }
    results.push(item);
  }
  return results;
}

const herbs = [
  ...extractEntries(path.join(rootDir, 'src/data/herbsPart1.ts'), [
    'zhName',
    'pinyin',
    'enName',
    'latinName',
  ]),
  ...extractEntries(path.join(rootDir, 'src/data/herbsPart2.ts'), [
    'zhName',
    'pinyin',
    'enName',
    'latinName',
  ]),
];

const formulas = extractEntries(path.join(rootDir, 'src/data/formulas.ts'), [
  'zhName',
  'pinyin',
  'enName',
]);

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
      description:
        'Bilingual Traditional Chinese Medicine reference featuring 40 Chinese medicinal herbs (properties, pricing, dosage, decoction, storage) and 20 classical daily formulas from Shennong Bencao Jing and Bencao Gangmu.',
    },
    {
      '@type': 'ItemList',
      name: 'Chinese Medicinal Herbs (中药材目录)',
      numberOfItems: herbs.length,
      itemListElement: herbs.map((h, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: `${h.enName} (${h.zhName})`,
        url: `${siteBaseUrl}herb/${h.id}`,
      })),
    },
    {
      '@type': 'ItemList',
      name: 'Classical Daily TCM Formulas (神农本草经与本草纲目日常药方)',
      numberOfItems: formulas.length,
      itemListElement: formulas.map((f, i) => ({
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

// 3. Generate sitemap.xml with bilingual hreflang links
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
  `SEO postbuild complete: ${herbs.length} herbs, ${formulas.length} formulas, sitemap.xml, robots.txt, 404.html generated (base=${basePath}).`
);
