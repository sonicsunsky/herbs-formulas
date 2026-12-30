# Bencao Atlas · 本草图鉴

A bilingual (English & Simplified Chinese) Traditional Chinese Medicine (TCM) materia medica and classical daily formulas reference web application.

- **Google Cloud Run (Custom Domain)**: https://herbs-formulas.cloud.run
- **GitHub Pages (Static Hosting)**: https://sonicsunsky.github.io/herbs-formulas/

## Features

- **218 High-Frequency Chinese Medicinal Herbs (高频实用中草药图鉴)**:
  - Covers China’s Food-Medicine Homology (药食同源) core catalog alongside signature herbs from *Shennong Bencao Jing* (《神农本草经》), *Bencao Gangmu* (《本草纲目》), and *Bencao Gangmu Shiyi* (《本草纲目拾遗》) — including American Ginseng, Cordyceps, Dendrobium, Saffron, Reishi, Ejiao, Nine-Steamed Huang Jing, and more.
  - **Properties (药性)**: Four Natures (四气), Five Flavors (五味), Meridian Tropism (归经), part used, safety notices, and classical excerpts.
  - **Reference Pricing & Buying Tips (参考价格与鉴别)**: Global USD & CNY reference ranges per 100g or per oz, interactive weight-to-cost estimator, and authentic quality selection guides.
  - **How to Use & Safety (如何使用与禁忌)**: Daily dosage ranges, preparation forms (decoction, tea, soup, congee, powder, topical), benefits, and contraindications/herb-drug cautions.
  - **Decoction Protocol (如何煎药)**: All 7 traditional rules (*Standard*, *Decoct First* 先煎, *Add Last* 后下, *Wrap in Gauze* 包煎, *Simmer Separately* 另煎, *Melt/Dissolve* 烊化, *Steep/Stir Powder* 冲服).
  - **Home Storage Guide (如何储存)**: Temperature, humidity, shelf life, spoilage indicators, and practical preservation tips.
- **91 Classical Daily Formulas (三大本草经典日常药方库)**:
  - Monarch–Minister–Assistant–Envoy (君臣佐使) composition breakdown, 1×/2×/3×/7× batch scaler, live cost calculation, and interactive soaking/simmering countdown timer.
- **Interactive Herb-to-Formula Matcher (药材智能配伍器)**:
  - Pick herbs you have at home from all 218 herbs to rank 91 classical formulas by match percentage and missing ingredients.
- **Bilingual i18n & Full-Scale SEO**:
  - Instant `EN / 中文` switch, `USD / CNY` currency toggle, `g / oz` unit conversion, Food-Medicine Homology & *Shiyi* filters, and fast pagination.
  - Route-aware `<title>`, meta descriptions, Open Graph, Twitter Cards, `hreflang`, JSON-LD, and 313+ bilingual `sitemap.xml` URLs.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Node Server

```bash
npm run build
npm start
```

## Deployment

- **GitHub Pages**: Automatically deployed from `main` via `.github/workflows/deploy-pages.yml`.
- **Google Cloud Run**: Served via zero-dependency `server.js` listening on `$PORT` (default `8080`) with gzip compression and server-side SEO meta injection.

> **Disclaimer**: Educational and cultural reference only. Not medical advice.
