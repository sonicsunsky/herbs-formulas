import { FORMULAS } from '../data/formulas';
import { HERB_BY_ID, HERBS } from '../data/herbs';
import { SEO_FAQS, tText } from '../data/i18n';
import type { Lang, RouteView } from '../types/tcm';

export function getBasePath(): string {
  const base = import.meta.env.BASE_URL || '/';
  return base.endsWith('/') ? base : `${base}/`;
}

export function parseRouteFromLocation(): { route: RouteView; lang?: Lang } {
  const url = new URL(window.location.href);
  const base = getBasePath();
  let relPath = url.pathname;
  if (relPath.startsWith(base)) {
    relPath = relPath.slice(base.length);
  }
  relPath = relPath.replace(/^\/+|\/+$/g, '');

  const langParam = url.searchParams.get('lang');
  const lang: Lang | undefined = langParam === 'zh' || langParam === 'en' ? langParam : undefined;

  const segments = relPath ? relPath.split('/') : [];
  if (segments[0] === 'herb' && segments[1] && HERB_BY_ID[segments[1]]) {
    return { route: { tab: 'herbs', herbId: segments[1] }, lang };
  }
  if (segments[0] === 'formula' && segments[1] && FORMULAS.some((f) => f.id === segments[1])) {
    return { route: { tab: 'formulas', formulaId: segments[1] }, lang };
  }
  if (segments[0] === 'formulas') {
    return { route: { tab: 'formulas' }, lang };
  }
  if (segments[0] === 'combiner') {
    return { route: { tab: 'combiner' }, lang };
  }
  if (segments[0] === 'guide') {
    return { route: { tab: 'guide' }, lang };
  }
  return { route: { tab: 'herbs' }, lang };
}

export function buildRouteUrl(route: RouteView, lang: Lang): string {
  const base = getBasePath();
  let path = base;
  if (route.tab === 'herbs' && route.herbId) {
    path = `${base}herb/${route.herbId}`;
  } else if (route.tab === 'formulas' && route.formulaId) {
    path = `${base}formula/${route.formulaId}`;
  } else if (route.tab === 'formulas') {
    path = `${base}formulas`;
  } else if (route.tab === 'combiner') {
    path = `${base}combiner`;
  } else if (route.tab === 'guide') {
    path = `${base}guide`;
  }
  return `${path}?lang=${lang}`;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function updateDocumentSeo(route: RouteView, lang: Lang): void {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';

  const origin = window.location.origin;
  const canonicalUrl = `${origin}${buildRouteUrl(route, lang)}`;
  const enUrl = `${origin}${buildRouteUrl(route, 'en')}`;
  const zhUrl = `${origin}${buildRouteUrl(route, 'zh')}`;

  let title =
    lang === 'zh'
      ? '本草图鉴 Bencao Atlas | 中草药药性价格、煎药储藏与《神农本草经》《本草纲目》经典药方'
      : 'Bencao Atlas | Chinese Medicinal Herbs, Prices, Decoction, Storage & Classical Formulas';
  let description =
    lang === 'zh'
      ? `中英双语中草药查询平台：涵盖 ${HERBS.length} 味高频实用中药材（药食同源与《神农本草经》《本草纲目》《本草纲目拾遗》）的四气五味、参考价格、用法禁忌、煎药方法与家庭储藏，以及 ${FORMULAS.length} 首经典日常药方与智能配伍器。`
      : `Bilingual Traditional Chinese Medicine reference: search ${HERBS.length} high-frequency Chinese herbs by properties, price, dosage, decoction & storage, and combine them into ${FORMULAS.length} classical daily formulas from Shennong Bencao Jing, Bencao Gangmu & Shiyi.`;

  let structuredData: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: lang === 'zh' ? '本草图鉴 Bencao Atlas' : 'Bencao Atlas',
    url: canonicalUrl,
    inLanguage: lang === 'zh' ? 'zh-Hans' : 'en',
    description,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${origin}${getBasePath()}?q={search_term_string}&lang=${lang}`,
      'query-input': 'required name=search_term_string',
    },
  };

  if (route.tab === 'herbs' && route.herbId && HERB_BY_ID[route.herbId]) {
    const herb = HERB_BY_ID[route.herbId];
    title =
      lang === 'zh'
        ? `${herb.zhName}（${herb.enName}）药性、价格、怎么吃、煎药与储藏 | 本草图鉴`
        : `${herb.enName} (${herb.zhName} · ${herb.pinyin}) — Properties, Price, Decoction & Storage | Bencao Atlas`;
    description =
      lang === 'zh'
        ? `${herb.zhName}（${herb.latinName}）：参考价 ¥${herb.pricing.cnyPer100g[0]}–${herb.pricing.cnyPer100g[1]}/100g，常用剂量${herb.usage.dosageGrams[0]}–${herb.usage.dosageGrams[1]}克。${herb.usage.benefits.zh}`
        : `${herb.enName} (${herb.latinName}): Ref. $${herb.pricing.usdPer100g[0]}–$${herb.pricing.usdPer100g[1]}/100g, standard dose ${herb.usage.dosageGrams[0]}–${herb.usage.dosageGrams[1]}g. ${herb.usage.benefits.en}`;
    structuredData = {
      '@context': 'https://schema.org',
      '@type': 'MedicalWebPage',
      name: title,
      url: canonicalUrl,
      inLanguage: lang === 'zh' ? 'zh-Hans' : 'en',
      description,
      about: {
        '@type': 'Substance',
        name: `${herb.enName} (${herb.zhName})`,
        alternateName: [herb.pinyin, herb.latinName],
      },
    };
  } else if (route.tab === 'formulas' && route.formulaId) {
    const formula = FORMULAS.find((f) => f.id === route.formulaId);
    if (formula) {
      title =
        lang === 'zh'
          ? `${formula.zhName}（${formula.enName}）配伍组成、煎法与功效 | 本草图鉴`
          : `${formula.enName} (${formula.zhName}) — Classical Formula Recipe & Brewing | Bencao Atlas`;
      description = `${tText(formula.scenario, lang)} — ${tText(formula.classicReference, lang)}`;
      structuredData = {
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: `${formula.enName} (${formula.zhName})`,
        description,
        totalTime: `PT${formula.soakMinutes + formula.simmerMinutes}M`,
        step: [
          {
            '@type': 'HowToStep',
            name: lang === 'zh' ? '配伍与煎煮' : 'Prepare & Decoct',
            text: tText(formula.brewingGuide, lang),
          },
        ],
      };
    }
  } else if (route.tab === 'formulas') {
    title =
      lang === 'zh'
        ? '《神农本草经》与《本草纲目》经典日常药方库 | 本草图鉴'
        : '20 Classical Daily Formulas from Shennong Bencao Jing & Bencao Gangmu | Bencao Atlas';
    description =
      lang === 'zh'
        ? '精选生脉饮、四君子汤、四物汤、四神汤、桂枝汤、杞菊茶等20首日常养生药方，附君臣佐使解析、份数换算与煎煮计时器。'
        : 'Browse 20 everyday teas, soups, congees, and decoctions grounded in Shennong Bencao Jing & Bencao Gangmu, with herb roles, batch cost calculators, and brew timers.';
  } else if (route.tab === 'combiner') {
    title =
      lang === 'zh'
        ? '中药材智能配伍组方器 — 看看手里药材能配哪些经典方 | 本草图鉴'
        : 'Interactive Chinese Herb Formula Matcher | Bencao Atlas';
    description =
      lang === 'zh'
        ? '勾选家中已有的中药材，自动匹配《神农本草经》与《本草纲目》经典日常药方与缺失药材清单。'
        : 'Select the Chinese herbs in your pantry to instantly match classical daily formulas from Shennong Bencao Jing and Bencao Gangmu.';
  } else if (route.tab === 'guide') {
    title =
      lang === 'zh'
        ? '中药煎药方法与家庭储藏养护完全指南 | 本草图鉴'
        : 'How to Decoct & Store Chinese Medicinal Herbs at Home | Bencao Atlas';
    description =
      lang === 'zh'
        ? '全面讲解砂锅煎药六大法则（浸泡、武火文火、先煎后下另煎冲服）及不同中草药防潮、防走油与防虫储藏技巧。'
        : 'Complete home apothecary guide: choosing clay/glass vessels, soaking & simmering times, Add-Last rules, and storing roots, flowers, and berries safely.';
    structuredData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: SEO_FAQS.map((item) => ({
        '@type': 'Question',
        name: tText(item.q, lang),
        acceptedAnswer: {
          '@type': 'Answer',
          text: tText(item.a, lang),
        },
      })),
    };
  } else {
    structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        structuredData,
        {
          '@type': 'ItemList',
          name: lang === 'zh' ? '常用中草药目录' : 'Chinese Medicinal Herbs Directory',
          numberOfItems: HERBS.length,
          itemListElement: HERBS.slice(0, 12).map((h, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${h.enName} (${h.zhName})`,
            url: `${origin}${getBasePath()}herb/${h.id}?lang=${lang}`,
          })),
        },
      ],
    };
  }

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);

  upsertLink('canonical', canonicalUrl);
  upsertLink('alternate', enUrl, 'en');
  upsertLink('alternate', zhUrl, 'zh-Hans');
  upsertLink('alternate', enUrl, 'x-default');

  let ldScript = document.getElementById('dynamic-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'dynamic-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(structuredData);
}
