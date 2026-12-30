import { Archive, ChevronDown, Flame, HelpCircle } from 'lucide-react';
import {
  MASTER_DECOCTION_RULES,
  MASTER_STORAGE_GUIDES,
  SEO_FAQS,
  UI_COPY,
  tText,
} from '../data/i18n';
import type { Lang } from '../types/tcm';

interface GuideSectionProps {
  lang: Lang;
}

export function GuideSection({ lang }: GuideSectionProps) {
  const copy = UI_COPY[lang];

  return (
    <section aria-labelledby="guide-heading">
      <div className="section-head">
        <div>
          <h2 id="guide-heading">{copy.guide.title}</h2>
          <p>{copy.guide.subtitle}</p>
        </div>
      </div>

      {/* Visual Brewing Stage Schematic SVG */}
      <div className="info-panel" style={{ marginBottom: '28px', overflowX: 'auto' }}>
        <svg
          viewBox="0 0 920 150"
          role="img"
          aria-label={
            lang === 'zh'
              ? '标准中药煎煮流程示意图：冲洗浸泡、武火煮沸、文火慢煎与后下、滤汁温服'
              : 'Traditional Chinese herbal decoction workflow schematic: Rinse and soak, boil on high heat, gentle simmer and add-last herbs, strain and serve warm'
          }
          style={{ width: '100%', minWidth: '640px', height: 'auto', display: 'block' }}
        >
          <rect x="0" y="0" width="920" height="150" rx="12" fill="#F7F3EB" />
          {[
            {
              x: 24,
              num: '01',
              t: lang === 'zh' ? '冷水浸泡 20–30 分' : 'Cool Soak 20–30m',
              sub: lang === 'zh' ? '高出药面 2–3cm' : 'Water 2–3cm above herbs',
              color: '#345C7A',
            },
            {
              x: 248,
              num: '02',
              t: lang === 'zh' ? '武火烧开' : 'High Flame Boil',
              sub: lang === 'zh' ? '砂锅 / 玻璃 / 陶瓷' : 'Clay / Glass / Ceramic pot',
              color: '#A93D2D',
            },
            {
              x: 472,
              num: '03',
              t: lang === 'zh' ? '文火慢煎 + 后下' : 'Gentle Simmer + Add Last',
              sub: lang === 'zh' ? '15–35 分 · 芳香药后下' : '15–35m · Mint/Flowers last',
              color: '#9D6B26',
            },
            {
              x: 696,
              num: '04',
              t: lang === 'zh' ? '二煎合并温服' : 'Double-Brew & Blend',
              sub: lang === 'zh' ? '滤渣均分早晚温饮' : 'Strain & split AM / PM',
              color: '#2C5545',
            },
          ].map((stage, idx) => (
            <g key={stage.num}>
              <rect
                x={stage.x}
                y="24"
                width="198"
                height="102"
                rx="10"
                fill="#FCF9F2"
                stroke={stage.color}
                strokeWidth="1.4"
                strokeOpacity="0.45"
              />
              <circle cx={stage.x + 28} cy="52" r="14" fill={stage.color} />
              <text
                x={stage.x + 28}
                y="57"
                textAnchor="middle"
                fill="#FAF7F0"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage.num}
              </text>
              <text
                x={stage.x + 52}
                y="56"
                fill="#1E201E"
                fontSize="13.5"
                fontWeight="700"
              >
                {stage.t}
              </text>
              <text x={stage.x + 18} y="96" fill="#555A52" fontSize="12">
                {stage.sub}
              </text>
              {idx < 3 && (
                <path
                  d={`M ${stage.x + 204} 75 L ${stage.x + 218} 75 M ${stage.x + 213} 70 L ${stage.x + 218} 75 L ${stage.x + 213} 80`}
                  stroke="#70776D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* 6 Decoction Rules */}
      <h3
        style={{
          fontSize: '26px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          color: 'var(--sage)',
        }}
      >
        <Flame size={22} />
        {copy.guide.decoctionTitle}
      </h3>
      <div className="guide-rules-grid">
        {MASTER_DECOCTION_RULES.map((rule) => (
          <article key={rule.step} className="rule-card">
            <div className="rule-num">RULE {rule.step}</div>
            <h3>{tText(rule.title, lang)}</h3>
            <p>{tText(rule.desc, lang)}</p>
          </article>
        ))}
      </div>

      {/* Botanical Storage Matrix */}
      <h3
        style={{
          fontSize: '26px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          color: 'var(--sage)',
        }}
      >
        <Archive size={22} />
        {copy.guide.storageTitle}
      </h3>
      <div className="monograph-grid" style={{ marginBottom: '38px' }}>
        {MASTER_STORAGE_GUIDES.map((item) => (
          <article key={item.group.en} className="info-panel">
            <h4 style={{ fontSize: '20px', marginBottom: '6px', color: 'var(--ink-primary)' }}>
              {tText(item.group, lang)}
            </h4>
            <p
              style={{
                margin: '0 0 10px',
                fontSize: '12.5px',
                color: 'var(--cinnabar)',
                fontWeight: 600,
              }}
            >
              {tText(item.examples, lang)}
            </p>
            <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
              {tText(item.rule, lang)}
            </p>
          </article>
        ))}
      </div>

      {/* SEO FAQ Accordion */}
      <h3
        style={{
          fontSize: '26px',
          marginBottom: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '9px',
          color: 'var(--sage)',
        }}
      >
        <HelpCircle size={22} />
        {copy.guide.faqTitle}
      </h3>
      <div className="faq-list">
        {SEO_FAQS.map((faq, idx) => (
          <details key={faq.q.en} className="faq-item" open={idx === 0}>
            <summary>
              <span>{tText(faq.q, lang)}</span>
              <ChevronDown size={17} color="var(--ink-muted)" />
            </summary>
            <p>{tText(faq.a, lang)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
