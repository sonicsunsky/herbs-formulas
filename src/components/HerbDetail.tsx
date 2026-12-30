import { useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  Check,
  Coins,
  Flame,
  Plus,
  ScrollText,
  Share2,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import {
  CATEGORY_LABELS,
  DECOCTION_SPECIAL_LABELS,
  FLAVOR_LABELS,
  GRADE_LABELS,
  MERIDIAN_LABELS,
  NATURE_LABELS,
  SOURCE_LABELS,
  UI_COPY,
  USAGE_METHOD_LABELS,
  tText,
} from '../data/i18n';
import type { Currency, Herb, Lang, WeightUnit } from '../types/tcm';
import {
  estimateHerbCost,
  formatHerbPrice,
  formatMoneyRange,
  formatWeight,
  formatWeightRange,
} from '../utils/format';

interface HerbDetailProps {
  herb: Herb;
  lang: Lang;
  currency: Currency;
  unit: WeightUnit;
  onBack: () => void;
  onOpenFormula: (formulaId: string) => void;
  inMatcher: boolean;
  onToggleMatcher: () => void;
}

export function HerbDetail({
  herb,
  lang,
  currency,
  unit,
  onBack,
  onOpenFormula,
  inMatcher,
  onToggleMatcher,
}: HerbDetailProps) {
  const copy = UI_COPY[lang];
  const [calcGrams, setCalcGrams] = useState<number>(100);
  const [copied, setCopied] = useState(false);

  const relatedFormulas = FORMULAS.filter((f) =>
    f.ingredients.some((i) => i.herbId === herb.id)
  );
  const priceDisplay = formatHerbPrice(herb, currency, unit);
  const estCost = estimateHerbCost(herb, calcGrams, currency);

  const handleCopyShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article>
      <div className="detail-back-bar">
        <button id="back-to-herbs-btn" type="button" className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={15} />
          {copy.detail.backToList}
        </button>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            id="detail-toggle-matcher"
            type="button"
            className={`matcher-toggle-btn ${inMatcher ? 'selected' : ''}`}
            onClick={onToggleMatcher}
          >
            {inMatcher ? <Check size={15} /> : <Plus size={15} />}
            {inMatcher ? copy.card.inMatcher : copy.card.addToMatcher}
          </button>
          <button
            id="copy-herb-link"
            type="button"
            className="btn-ghost"
            onClick={handleCopyShare}
          >
            <Share2 size={14} />
            {copied ? copy.detail.copied : copy.detail.shareLink}
          </button>
        </div>
      </div>

      <header className="monograph-header">
        <div className="monograph-title-row">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
              <span
                className={`seal-stamp ${
                  herb.classicGrade === 'gangmu-entry' || herb.classicGrade === 'shiyi-entry'
                    ? 'gangmu'
                    : ''
                }`}
              >
                {tText(GRADE_LABELS[herb.classicGrade], lang)}
              </span>
              <span className="chip">{tText(SOURCE_LABELS[herb.classicSource], lang)}</span>
              <span className="chip">{tText(CATEGORY_LABELS[herb.category], lang)}</span>
              {herb.foodMedicineHomology && (
                <span className="chip chip-fmh">{copy.card.fmhBadge}</span>
              )}
            </div>
            <h1>
              {lang === 'zh' ? `${herb.zhName} · ${herb.enName}` : `${herb.enName} (${herb.zhName})`}
            </h1>
            <div className="monograph-latin">
              {herb.pinyin} · <em>{herb.latinName}</em>
            </div>
            <p style={{ margin: '8px 0 0', fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
              <strong>{lang === 'zh' ? '别名：' : 'Also known as: '}</strong>
              {tText(herb.aliases, lang)}
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>{copy.card.priceRef}</div>
            <div className="mono" style={{ fontSize: '26px', fontWeight: 700, color: 'var(--sage)' }}>
              {priceDisplay.rangeText}
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>{priceDisplay.perLabel}</div>
          </div>
        </div>

        <div className="classic-quote-box">
          <div className="classic-quote-label">{copy.detail.classicalExcerpt}</div>
          <p>{tText(herb.classicQuote, lang)}</p>
        </div>
      </header>

      <div className="monograph-grid">
        {/* 1. Properties & Meridians */}
        <section className="info-panel">
          <h2 className="panel-heading">
            <Sparkles size={19} />
            {copy.detail.sections.properties}
          </h2>
          <div className="kv-grid">
            <div className="kv-item">
              <label>{copy.detail.nature}</label>
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                <span className={`nature-dot nature-${herb.properties.nature}`} />
                {tText(NATURE_LABELS[herb.properties.nature], lang)}
              </strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.flavors}</label>
              <strong>
                {herb.properties.flavors.map((f) => tText(FLAVOR_LABELS[f], lang)).join(' · ')}
              </strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.partUsed}</label>
              <strong>{tText(herb.properties.partUsed, lang)}</strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.toxicity}</label>
              <strong>
                {herb.properties.toxicity === 'none'
                  ? copy.detail.toxicityNone
                  : copy.detail.toxicitySlight}
              </strong>
            </div>
          </div>
          <div>
            <div style={{ fontSize: '12px', color: 'var(--ink-muted)', marginBottom: '7px' }}>
              {copy.detail.meridians}
            </div>
            <div className="property-chips">
              {herb.properties.meridians.map((m) => (
                <span key={m} className="chip" style={{ background: 'var(--bg-tint-sage)', color: 'var(--sage)' }}>
                  {tText(MERIDIAN_LABELS[m], lang)}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Pricing & Buying Tips */}
        <section className="info-panel">
          <h2 className="panel-heading">
            <Coins size={19} />
            {copy.detail.sections.pricing}
          </h2>
          <div className="calc-box">
            <div className="calc-row">
              <div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--sage)' }}>
                  {copy.detail.priceCalculator}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                  {formatWeight(calcGrams, 'g')} ≈ {formatWeight(calcGrams, 'oz')}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                  {copy.detail.estimatedCost}
                </div>
                <strong className="mono" style={{ fontSize: '20px', color: 'var(--sage)' }}>
                  {formatMoneyRange(estCost, currency)}
                </strong>
              </div>
            </div>
            <div className="calc-presets">
              {[15, 50, 100, 250, 500].map((g) => (
                <button
                  key={g}
                  type="button"
                  className={calcGrams === g ? 'active' : ''}
                  onClick={() => setCalcGrams(g)}
                >
                  {g}g
                </button>
              ))}
            </div>
          </div>
          <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>{copy.detail.qualityGuide}</h3>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
            {tText(herb.pricing.qualityTips, lang)}
          </p>
        </section>

        {/* 3. How to Use & Cautions */}
        <section className="info-panel">
          <h2 className="panel-heading">
            <Utensils size={19} />
            {copy.detail.sections.usage}
          </h2>
          <div className="kv-grid">
            <div className="kv-item">
              <label>{copy.detail.dosageRange}</label>
              <strong className="mono">{formatWeightRange(herb.usage.dosageGrams, unit)}</strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.methods}</label>
              <strong>
                {herb.usage.methods.map((m) => tText(USAGE_METHOD_LABELS[m], lang)).join(' / ')}
              </strong>
            </div>
          </div>
          <h3 style={{ fontSize: '16px', marginBottom: '5px' }}>{copy.detail.benefits}</h3>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--ink-secondary)' }}>
            {tText(herb.usage.benefits, lang)}
          </p>
          <h3 style={{ fontSize: '16px', marginBottom: '5px' }}>{copy.detail.howToUse}</h3>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
            {tText(herb.usage.howToUse, lang)}
          </p>
          <div className="caution-callout">
            <strong>
              <AlertTriangle size={15} />
              {copy.detail.cautions}
            </strong>
            {tText(herb.usage.cautions, lang)}
          </div>
        </section>

        {/* 4. Storage & Preservation */}
        <section className="info-panel">
          <h2 className="panel-heading">
            <Archive size={19} />
            {copy.detail.sections.storage}
          </h2>
          <div className="kv-grid">
            <div className="kv-item">
              <label>{copy.detail.temp}</label>
              <strong className="mono">{herb.storage.temperature}</strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.humidity}</label>
              <strong className="mono">{herb.storage.humidity}</strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.shelfLife}</label>
              <strong>
                {herb.storage.shelfLifeMonths} {copy.detail.months}
              </strong>
            </div>
            <div className="kv-item">
              <label>{copy.detail.storageMethod}</label>
              <strong>{tText(herb.storage.method, lang)}</strong>
            </div>
          </div>
          <h3 style={{ fontSize: '16px', marginBottom: '5px' }}>{copy.detail.spoilage}</h3>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--ink-secondary)' }}>
            {tText(herb.storage.spoilageSigns, lang)}
          </p>
          <h3 style={{ fontSize: '16px', marginBottom: '5px' }}>{copy.detail.storageTips}</h3>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
            {tText(herb.storage.tips, lang)}
          </p>
        </section>

        {/* 5. Full-width Decoction Protocol */}
        <section className="info-panel full-span">
          <h2 className="panel-heading">
            <Flame size={19} />
            {copy.detail.sections.decoction}
          </h2>
          <div className="timeline-steps">
            <div className="timeline-pill">
              <span>{copy.detail.specialHandling}</span>
              <strong>{tText(DECOCTION_SPECIAL_LABELS[herb.decoction.specialMethod], lang)}</strong>
            </div>
            <div className="timeline-pill">
              <span>{copy.detail.soakTime}</span>
              <strong className="mono">
                {herb.decoction.soakMinutes} {copy.detail.minutes}
              </strong>
            </div>
            <div className="timeline-pill">
              <span>{copy.detail.simmerTime}</span>
              <strong className="mono">
                {herb.decoction.simmerMinutes} {copy.detail.minutes}
              </strong>
            </div>
            <div className="timeline-pill">
              <span>{copy.detail.waterRatio}</span>
              <strong>{tText(herb.decoction.waterRatio, lang)}</strong>
            </div>
          </div>
          <p style={{ margin: '0 0 8px', fontSize: '14.5px', color: 'var(--ink-primary)' }}>
            <strong>{copy.detail.decoctionSteps}: </strong>
            {tText(herb.decoction.steps, lang)}
          </p>
          <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
            <strong>{copy.detail.vessel}: </strong>
            {tText(herb.decoction.vesselAdvice, lang)}
          </p>
        </section>

        {/* 6. Related Classical Formulas */}
        <section className="info-panel full-span">
          <h2 className="panel-heading">
            <ScrollText size={19} />
            {copy.detail.sections.relatedFormulas} ({relatedFormulas.length})
          </h2>
          {relatedFormulas.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
              {lang === 'zh'
                ? '该药材常作为单味或临床辨证配伍药材使用。'
                : 'This herb is commonly used individually or in tailored practitioner prescriptions.'}
            </p>
          ) : (
            <div className="formulas-grid">
              {relatedFormulas.map((formula) => (
                <div key={formula.id} className="formula-card" style={{ padding: '16px' }}>
                  <div>
                    <div className="herb-name-row">
                      <strong style={{ fontFamily: 'var(--font-serif)', fontSize: '21px' }}>
                        {formula.zhName}
                      </strong>
                      <span className="herb-pinyin">{formula.pinyin}</span>
                    </div>
                    <div style={{ color: 'var(--sage)', fontWeight: 600, fontSize: '14px' }}>
                      {formula.enName}
                    </div>
                  </div>
                  <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
                    {tText(formula.scenario, lang)}
                  </p>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => onOpenFormula(formula.id)}
                  >
                    {copy.formulas.viewFormula}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
