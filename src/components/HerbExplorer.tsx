import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Plus, RotateCcw } from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import { HERBS } from '../data/herbs';
import {
  CATEGORY_LABELS,
  DECOCTION_SPECIAL_LABELS,
  FLAVOR_LABELS,
  GRADE_LABELS,
  NATURE_LABELS,
  PRICE_TIER_LABELS,
  SOURCE_LABELS,
  UI_COPY,
  tText,
} from '../data/i18n';
import type {
  ClassicSource,
  Currency,
  DecoctionSpecial,
  HerbCategory,
  HerbNature,
  Lang,
  PriceTier,
  WeightUnit,
} from '../types/tcm';
import { formatHerbPrice, formatWeightRange, matchesHerbQuery } from '../utils/format';

const PAGE_SIZE = 24;

interface HerbExplorerProps {
  lang: Lang;
  currency: Currency;
  unit: WeightUnit;
  searchQuery: string;
  activeGoal: string;
  onClearGoalAndSearch: () => void;
  onSelectHerb: (herbId: string) => void;
  selectedHerbs: string[];
  onToggleMatcherHerb: (herbId: string) => void;
}

export function HerbExplorer({
  lang,
  currency,
  unit,
  searchQuery,
  activeGoal,
  onClearGoalAndSearch,
  onSelectHerb,
  selectedHerbs,
  onToggleMatcherHerb,
}: HerbExplorerProps) {
  const copy = UI_COPY[lang];
  const [category, setCategory] = useState<'all' | HerbCategory>('all');
  const [nature, setNature] = useState<'all' | HerbNature>('all');
  const [source, setSource] = useState<'all' | ClassicSource>('all');
  const [decoction, setDecoction] = useState<'all' | DecoctionSpecial>('all');
  const [priceTier, setPriceTier] = useState<'all' | PriceTier>('all');
  const [fmhOnly, setFmhOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc' | 'name'>('default');
  const [page, setPage] = useState<number>(1);

  const formulaCountByHerb = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const f of FORMULAS) {
      for (const ing of f.ingredients) {
        counts[ing.herbId] = (counts[ing.herbId] || 0) + 1;
      }
    }
    return counts;
  }, []);

  const filteredHerbs = useMemo(() => {
    const list = HERBS.filter((herb) => {
      if (!matchesHerbQuery(herb, searchQuery)) return false;
      if (activeGoal && !herb.tags.includes(activeGoal)) return false;
      if (fmhOnly && !herb.foodMedicineHomology) return false;
      if (category !== 'all' && herb.category !== category) return false;
      if (nature !== 'all' && herb.properties.nature !== nature) return false;
      if (source !== 'all') {
        if (source === 'shennong' && herb.classicSource !== 'shennong' && herb.classicSource !== 'both') {
          return false;
        }
        if (source === 'gangmu' && herb.classicSource !== 'gangmu' && herb.classicSource !== 'both') {
          return false;
        }
        if (source === 'shiyi' && herb.classicSource !== 'shiyi') {
          return false;
        }
      }
      if (decoction !== 'all' && herb.decoction.specialMethod !== decoction) return false;
      if (priceTier !== 'all' && herb.pricing.tier !== priceTier) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricing.usdPer100g[0] - b.pricing.usdPer100g[0]);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricing.usdPer100g[1] - a.pricing.usdPer100g[1]);
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.pinyin.localeCompare(b.pinyin));
    }
    return list;
  }, [searchQuery, activeGoal, fmhOnly, category, nature, source, decoction, priceTier, sortBy]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, activeGoal, fmhOnly, category, nature, source, decoction, priceTier, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredHerbs.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageHerbs = useMemo(
    () => filteredHerbs.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filteredHerbs, safePage]
  );

  const hasActiveFilters =
    category !== 'all' ||
    nature !== 'all' ||
    source !== 'all' ||
    decoction !== 'all' ||
    priceTier !== 'all' ||
    fmhOnly ||
    sortBy !== 'default' ||
    Boolean(activeGoal) ||
    Boolean(searchQuery.trim());

  const resetAll = () => {
    setCategory('all');
    setNature('all');
    setSource('all');
    setDecoction('all');
    setPriceTier('all');
    setFmhOnly(false);
    setSortBy('default');
    setPage(1);
    onClearGoalAndSearch();
  };

  const goToPage = (next: number) => {
    setPage(Math.max(1, Math.min(totalPages, next)));
    const heading = document.getElementById('materia-medica-heading');
    if (heading) heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section aria-labelledby="materia-medica-heading">
      <div className="section-head">
        <div>
          <h2 id="materia-medica-heading">
            {lang === 'zh'
              ? `中草药药材图鉴查询（共 ${HERBS.length} 味）`
              : `Chinese Materia Medica Explorer (${HERBS.length} Herbs)`}
          </h2>
          <p>
            {lang === 'zh'
              ? '覆盖药食同源、《神农本草经》《本草纲目》《本草纲目拾遗》高频实用药材，按功效、四气、典籍、价格与煎法精准筛选。'
              : 'Covering Food-Medicine Homology staples and classics from Shennong Bencao Jing, Bencao Gangmu, and Bencao Gangmu Shiyi. Open any monograph for pricing, dosage, decoction, and storage.'}
          </p>
        </div>
      </div>

      <div className="filter-panel">
        <div className="filter-grid">
          <div className="filter-field">
            <label htmlFor="filter-category">{copy.filters.category}</label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as 'all' | HerbCategory)}
            >
              <option value="all">{copy.filters.all}</option>
              {(Object.keys(CATEGORY_LABELS) as HerbCategory[]).map((k) => (
                <option key={k} value={k}>
                  {tText(CATEGORY_LABELS[k], lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-nature">{copy.filters.nature}</label>
            <select
              id="filter-nature"
              value={nature}
              onChange={(e) => setNature(e.target.value as 'all' | HerbNature)}
            >
              <option value="all">{copy.filters.all}</option>
              {(Object.keys(NATURE_LABELS) as HerbNature[]).map((k) => (
                <option key={k} value={k}>
                  {tText(NATURE_LABELS[k], lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-source">{copy.filters.source}</label>
            <select
              id="filter-source"
              value={source}
              onChange={(e) => setSource(e.target.value as 'all' | ClassicSource)}
            >
              <option value="all">{copy.filters.all}</option>
              <option value="shennong">{tText(SOURCE_LABELS.shennong, lang)}</option>
              <option value="gangmu">{tText(SOURCE_LABELS.gangmu, lang)}</option>
              <option value="shiyi">{tText(SOURCE_LABELS.shiyi, lang)}</option>
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-decoction">{copy.filters.decoction}</label>
            <select
              id="filter-decoction"
              value={decoction}
              onChange={(e) => setDecoction(e.target.value as 'all' | DecoctionSpecial)}
            >
              <option value="all">{copy.filters.all}</option>
              {(Object.keys(DECOCTION_SPECIAL_LABELS) as DecoctionSpecial[]).map((k) => (
                <option key={k} value={k}>
                  {tText(DECOCTION_SPECIAL_LABELS[k], lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-price">{copy.filters.priceTier}</label>
            <select
              id="filter-price"
              value={priceTier}
              onChange={(e) => setPriceTier(e.target.value as 'all' | PriceTier)}
            >
              <option value="all">{copy.filters.all}</option>
              {(Object.keys(PRICE_TIER_LABELS) as PriceTier[]).map((k) => (
                <option key={k} value={k}>
                  {tText(PRICE_TIER_LABELS[k], lang)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="filter-footer">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div className="results-count">
              {copy.filters.showing} <strong>{filteredHerbs.length}</strong> {copy.filters.of}{' '}
              {HERBS.length} {copy.filters.herbsUnit}
            </div>
            <button
              id="filter-fmh-toggle"
              type="button"
              className={`goal-chip ${fmhOnly ? 'active' : ''}`}
              onClick={() => setFmhOnly((v) => !v)}
            >
              {fmhOnly ? '✓ ' : ''}
              {copy.filters.fmhOnly}
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <label htmlFor="sort-herbs" style={{ fontSize: '13px', color: 'var(--ink-muted)' }}>
              {copy.filters.sortBy}:
            </label>
            <select
              id="sort-herbs"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as 'default' | 'price-asc' | 'price-desc' | 'name')
              }
              style={{
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-sm)',
                padding: '6px 10px',
                fontSize: '13px',
              }}
            >
              <option value="default">{copy.filters.sortDefault}</option>
              <option value="price-asc">{copy.filters.sortPriceAsc}</option>
              <option value="price-desc">{copy.filters.sortPriceDesc}</option>
              <option value="name">{copy.filters.sortName}</option>
            </select>
            {hasActiveFilters && (
              <button id="reset-filters-btn" type="button" className="btn-ghost" onClick={resetAll}>
                <RotateCcw size={14} />
                {copy.filters.reset}
              </button>
            )}
          </div>
        </div>
      </div>

      {filteredHerbs.length === 0 ? (
        <div className="info-panel" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>
            {lang === 'zh' ? '未找到匹配的中药材' : 'No matching herbs found'}
          </h3>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '18px' }}>
            {lang === 'zh'
              ? '请尝试放宽筛选条件，或改搜其他中英文药名、拼音或功效关键词。'
              : 'Try clearing one of the active filters or searching by another herb name, Pinyin, or wellness goal.'}
          </p>
          <button type="button" className="btn-primary" onClick={resetAll}>
            {copy.filters.reset}
          </button>
        </div>
      ) : (
        <>
          <div className="herbs-grid">
            {pageHerbs.map((herb) => {
              const price = formatHerbPrice(herb, currency, unit);
              const inMatcher = selectedHerbs.includes(herb.id);
              const relatedCount = formulaCountByHerb[herb.id] || 0;

              return (
                <article key={herb.id} className="herb-card">
                  <div className="herb-card-top">
                    <button
                      type="button"
                      className="herb-title-btn"
                      onClick={() => onSelectHerb(herb.id)}
                    >
                      <div className="herb-name-row">
                        <span className="herb-zh">{herb.zhName}</span>
                        <span className="herb-pinyin">{herb.pinyin}</span>
                      </div>
                      <div className="herb-en">{herb.enName}</div>
                      <div className="herb-latin">{herb.latinName}</div>
                    </button>
                    <span
                      className={`seal-stamp ${
                        herb.classicGrade === 'gangmu-entry' || herb.classicGrade === 'shiyi-entry'
                          ? 'gangmu'
                          : ''
                      }`}
                    >
                      {tText(GRADE_LABELS[herb.classicGrade], lang)}
                    </span>
                  </div>

                  <div className="property-chips">
                    <span className={`chip chip-nature-${herb.properties.nature}`}>
                      <span className={`nature-dot nature-${herb.properties.nature}`} />
                      {tText(NATURE_LABELS[herb.properties.nature], lang)}
                    </span>
                    <span className="chip">
                      {herb.properties.flavors
                        .map((f) => tText(FLAVOR_LABELS[f], lang))
                        .join(lang === 'zh' ? '·' : ', ')}
                    </span>
                    <span className="chip">{tText(CATEGORY_LABELS[herb.category], lang)}</span>
                    {herb.foodMedicineHomology && (
                      <span className="chip chip-fmh">{copy.card.fmhBadge}</span>
                    )}
                  </div>

                  <p className="herb-benefit-summary">{tText(herb.usage.benefits, lang)}</p>

                  <div className="herb-meta-table">
                    <div className="herb-meta-cell">
                      <span>{copy.card.priceRef}</span>
                      <strong className="mono">
                        {price.rangeText}{' '}
                        <small style={{ fontWeight: 400, color: 'var(--ink-muted)' }}>
                          {price.perLabel}
                        </small>
                      </strong>
                    </div>
                    <div className="herb-meta-cell">
                      <span>{copy.card.dosage}</span>
                      <strong className="mono">{formatWeightRange(herb.usage.dosageGrams, unit)}</strong>
                    </div>
                    <div className="herb-meta-cell">
                      <span>{copy.card.decoction}</span>
                      <strong>
                        {tText(DECOCTION_SPECIAL_LABELS[herb.decoction.specialMethod], lang)}
                      </strong>
                    </div>
                    <div className="herb-meta-cell">
                      <span>{copy.card.storage}</span>
                      <strong>{herb.storage.temperature}</strong>
                    </div>
                  </div>

                  <div className="herb-card-actions">
                    <button
                      id={`toggle-matcher-${herb.id}`}
                      type="button"
                      className={`matcher-toggle-btn ${inMatcher ? 'selected' : ''}`}
                      onClick={() => onToggleMatcherHerb(herb.id)}
                    >
                      {inMatcher ? <Check size={14} /> : <Plus size={14} />}
                      {inMatcher ? copy.card.inMatcher : copy.card.addToMatcher}
                    </button>
                    <button
                      id={`open-herb-${herb.id}`}
                      type="button"
                      className="btn-primary"
                      onClick={() => onSelectHerb(herb.id)}
                    >
                      {copy.card.viewDetails}
                      {relatedCount > 0 && (
                        <span style={{ opacity: 0.8, fontSize: '11.5px' }}>({relatedCount})</span>
                      )}
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {totalPages > 1 && (
            <nav className="pagination-bar" aria-label="Herb pagination">
              <button
                id="herbs-prev-page"
                type="button"
                className="btn-ghost"
                disabled={safePage <= 1}
                onClick={() => goToPage(safePage - 1)}
              >
                <ChevronLeft size={15} />
                {copy.filters.prevPage}
              </button>
              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                    className={`page-num-btn ${p === safePage ? 'active' : ''}`}
                    onClick={() => goToPage(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
              <button
                id="herbs-next-page"
                type="button"
                className="btn-ghost"
                disabled={safePage >= totalPages}
                onClick={() => goToPage(safePage + 1)}
              >
                {copy.filters.nextPage}
                <ChevronRight size={15} />
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
