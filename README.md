# Bencao Atlas · 本草图鉴

A bilingual (English & Simplified Chinese) Traditional Chinese Medicine (TCM) materia medica and classical daily formulas reference web application.

## Features

- **40 Essential Chinese Medicinal Herbs (中草药药材图鉴)**:
  - **Properties (药性)**: Four Natures (四气), Five Flavors (五味), Meridian Tropism (归经), part used, and classical excerpts from *Shennong Bencao Jing* (《神农本草经》) and *Bencao Gangmu* (《本草纲目》).
  - **Reference Pricing & Buying Tips (参考价格与鉴别)**: Global USD & CNY reference ranges per 100g or per oz, interactive weight-to-cost estimator, and authentic quality selection guides.
  - **How to Use & Safety (如何使用与禁忌)**: Daily dosage ranges, preparation forms (decoction, tea, soup, congee, powder), benefits, and contraindications/herb-drug cautions.
  - **Decoction Protocol (如何煎药)**: Special rules (*Standard*, *Add Last* 后下, *Simmer Separately* 另煎, *Steep/Stir Powder* 冲服), soak & simmer durations, water ratio, and vessel advice.
  - **Home Storage Guide (如何储存)**: Temperature, humidity, shelf life, spoilage indicators, and practical preservation tips.
- **20 Classical Daily Formulas (《神农本草经》与《本草纲目》日常药方)**:
  - Includes *Sheng Mai Yin* (生脉饮), *Si Jun Zi Tang* (四君子汤), *Si Wu Tang* (四物汤), *Si Shen Tang* (四神汤), *Gui Zhi Tang* (桂枝汤), *Qi Ju Tea* (杞菊明目茶), and more.
  - Monarch–Minister–Assistant–Envoy (君臣佐使) composition breakdown, 1×/2×/3×/7× batch scaler, live cost calculation, and interactive soaking/simmering countdown timer.
- **Interactive Herb-to-Formula Matcher (药材智能配伍器)**:
  - Pick herbs you have at home to see ranked classical formulas by match percentage and missing ingredients.
- **Bilingual i18n & Technical SEO**:
  - Instant `EN / 中文` switch, `USD / CNY` currency toggle, `g / oz` unit conversion.
  - Route-aware `<title>`, meta descriptions, Open Graph, Twitter Cards, `hreflang`, JSON-LD (`WebSite`, `ItemList`, `MedicalWebPage`, `HowTo`, `FAQPage`), `sitemap.xml`, and `robots.txt`.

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
