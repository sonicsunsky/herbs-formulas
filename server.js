import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');

const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const COMPRESSIBLE = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.txt', '.svg']);

function loadManifest() {
  try {
    const raw = fs.readFileSync(path.join(distDir, 'seo-manifest.json'), 'utf8');
    const data = JSON.parse(raw);
    return {
      herbs: new Map((data.herbs || []).map((h) => [h.id, h])),
      formulas: new Map((data.formulas || []).map((f) => [f.id, f])),
    };
  } catch {
    return { herbs: new Map(), formulas: new Map() };
  }
}

const manifest = loadManifest();
const baseIndexHtml = fs.existsSync(path.join(distDir, 'index.html'))
  ? fs.readFileSync(path.join(distDir, 'index.html'), 'utf8')
  : '<h1>Build output missing. Run npm run build first.</h1>';

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHtmlWithSeo(pathname, searchParams, reqHost, proto) {
  const lang = searchParams.get('lang') === 'zh' ? 'zh' : 'en';
  let title =
    lang === 'zh'
      ? '本草图鉴 Bencao Atlas | 中草药药性价格、煎药储藏与《神农本草经》《本草纲目》经典药方'
      : 'Bencao Atlas | Chinese Medicinal Herbs, Prices, Decoction, Storage & Classical Formulas';
  let desc =
    lang === 'zh'
      ? `中英双语中草药查询平台：${manifest.herbs.size} 味高频常用中药材（药食同源、《神农本草经》《本草纲目》《本草纲目拾遗》）的四气五味、参考价格、用法、煎药与家庭储藏，及 ${manifest.formulas.size} 首经典日常药方。`
      : `Bilingual Chinese materia medica guide: ${manifest.herbs.size} high-frequency Chinese herbs with nature, flavor, prices, dosage, decoction & storage, plus ${manifest.formulas.size} classical daily formulas.`;

  const segments = pathname.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  if (segments[0] === 'herb' && segments[1] && manifest.herbs.has(segments[1])) {
    const h = manifest.herbs.get(segments[1]);
    title =
      lang === 'zh'
        ? `${h.zhName}（${h.enName}）药性、价格、用法、煎药与储藏 | 本草图鉴`
        : `${h.enName} (${h.zhName} · ${h.pinyin}) — Properties, Price, Decoction & Storage | Bencao Atlas`;
    desc =
      lang === 'zh'
        ? `${h.zhName}（${h.latinName}）完整本草档案：四气五味归经、市场参考价、日常用法禁忌、煎煮步骤、家庭储存及经典药方。`
        : `Complete bilingual monograph for ${h.enName} (${h.zhName}, ${h.latinName}): properties, reference pricing, usage, decoction steps, storage tips, and classical formulas.`;
  } else if (segments[0] === 'formula' && segments[1] && manifest.formulas.has(segments[1])) {
    const f = manifest.formulas.get(segments[1]);
    title =
      lang === 'zh'
        ? `${f.zhName}（${f.enName}）配伍组成、煎法与功效 | 本草图鉴`
        : `${f.enName} (${f.zhName}) — Classical TCM Formula & Brewing Guide | Bencao Atlas`;
    desc =
      lang === 'zh'
        ? `${f.zhName}（${f.pinyin}）：源自《神农本草经》与《本草纲目》经典日常配伍，含君臣佐使解析、克重份数换算与煎药计时。`
        : `${f.enName} (${f.zhName}): classical daily herbal formula with Monarch-Minister-Assistant-Envoy breakdown, serving scaler, cost estimator, and brew timer.`;
  }

  const origin = `${proto}://${reqHost}`;
  const canonical = `${origin}${pathname}${lang === 'zh' ? '?lang=zh' : ''}`;

  return baseIndexHtml
    .replace(/<html lang="[^"]*">/, `<html lang="${lang === 'zh' ? 'zh-Hans' : 'en'}">`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${escapeHtml(desc)}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${escapeHtml(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${escapeHtml(desc)}" />`
    )
    .replace(
      /<\/head>/,
      `  <link rel="canonical" href="${escapeHtml(canonical)}" />\n  </head>`
    );
}

function sendCompressed(req, res, statusCode, contentType, bodyBuffer, cacheControl) {
  const acceptEncoding = String(req.headers['accept-encoding'] || '');
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
  };

  if (acceptEncoding.includes('gzip') && bodyBuffer.length > 1024) {
    zlib.gzip(bodyBuffer, (err, compressed) => {
      if (err) {
        res.writeHead(statusCode, headers);
        res.end(bodyBuffer);
        return;
      }
      res.writeHead(statusCode, { ...headers, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' });
      res.end(compressed);
    });
  } else {
    res.writeHead(statusCode, headers);
    res.end(bodyBuffer);
  }
}

const server = http.createServer((req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const reqHost = req.headers.host || `localhost:${PORT}`;
  const proto = String(req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim();
  const parsedUrl = new URL(req.url || '/', `${proto}://${reqHost}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);

  if (pathname === '/healthz') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ status: 'ok', service: 'bencao-atlas' }));
    return;
  }

  // Dynamic sitemap.xml with live Cloud Run host when deployed
  if (pathname === '/sitemap.xml' && fs.existsSync(path.join(distDir, 'sitemap.xml'))) {
    const rawSitemap = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
    const liveSitemap = rawSitemap.replace(/https:\/\/(?:bencao-atlas\.example\.com|herbs-formulas\.cloud\.run)/g, `${proto}://${reqHost}`);
    sendCompressed(req, res, 200, 'application/xml; charset=utf-8', Buffer.from(liveSitemap, 'utf8'), 'public, max-age=3600');
    return;
  }

  if (pathname === '/robots.txt') {
    const robots = `User-agent: *\nAllow: /\n\nSitemap: ${proto}://${reqHost}/sitemap.xml\n`;
    sendCompressed(req, res, 200, 'text/plain; charset=utf-8', Buffer.from(robots, 'utf8'), 'public, max-age=3600');
    return;
  }

  // Prevent path traversal and serve existing static assets
  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(distDir, safePath);

  if (fullPath.startsWith(distDir) && fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
    const ext = path.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || 'application/octet-stream';
    const isImmutable = pathname.startsWith('/assets/');
    const cache = isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=3600';
    const data = fs.readFileSync(fullPath);
    if (COMPRESSIBLE.has(ext)) {
      sendCompressed(req, res, 200, mime, data, cache);
    } else {
      res.writeHead(200, {
        'Content-Type': mime,
        'Cache-Control': cache,
        'X-Content-Type-Options': 'nosniff',
      });
      res.end(method === 'HEAD' ? undefined : data);
    }
    return;
  }

  // SPA fallback with route-aware SEO metadata injection
  const html = renderHtmlWithSeo(pathname, parsedUrl.searchParams, reqHost, proto);
  sendCompressed(req, res, 200, 'text/html; charset=utf-8', Buffer.from(html, 'utf8'), 'public, max-age=300');
});

server.listen(PORT, HOST, () => {
  console.log(`Bencao Atlas listening on http://localhost:${PORT}`);
});
