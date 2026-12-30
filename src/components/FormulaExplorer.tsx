import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import { HERB_BY_ID } from '../data/herbs';
import { PREP_TYPE_LABELS, SOURCE_LABELS, UI_COPY, tText } from '../data/i18n';
import type { ClassicSource, Currency, FormulaPrepType, Lang, WeightUnit } from '../types/tcm';
import {
  estimateFormulaCost,
  formatMoneyRange,
  formatWeight,
  matchesFormulaQuery,
} from '../utils/format';

const PAGE_SIZE = 18;

interface FormulaExplorerProps {
  lang: Lang;
  currency: Currency;
  unit: WeightUnit;
  searchQuery: string;
  onSelectFormula: (formulaId: string) => void;
  onSelectHerb: (herbId: string) => void;
}

export function FormulaExplorer({
  lang,
  currency,
  unit,
  searchQuery,
  onSelectFormula,
  onSelectHerb,
}: FormulaExplorerProps) {
  const copy = UI_COPY[lang];
  const [prepFilter, setPrepFilter] = useState<'all' | FormulaPrepType>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | ClassicSource>('all');
  const [page, setPage] = useState<number>(1);

  const filtered = useMemo(() => {
    return FORMULAS.filter((f) => {
      if (!matchesFormulaQuery(f, searchQuery)) return false;
      if (prepFilter !== 'all' && f.prepType !== prepFilter) return false;
      if (sourceFilter !== 'all') {
        if (sourceFilter === 'shennong' && f.classicOrigin !== 'shennong' && f.classicOrigin !== 'both') {
          return false;
        }
        if (sourceFilter === 'gangmu' && f.classicOrigin !== 'gangmu' && f.classicOrigin !== 'both') {
          return false;
        }
        if (sourceFilter === 'shiyi' && f.classicOrigin !== 'shiyi') {
          return false;
        }
      }
      return true;
    });
  }, [searchQuery, prepFilter, sourceFilter]);

  useEffect(() => {
    setPage(1);
  }, [searchQuery, prepFilter, sourceFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageFormulas = useMemo(
    () => filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE),
    [filtered, safePage]
  );

  const goToPage = (next: number) => {
    setPage(Math.max(1, Math.min(totalPages, next)));
    const heading = document.getElementById('formulas-heading');
    if (heading) heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section aria-labelledby="formulas-heading">
      <div className="section-head">
        <div>
          <h2 id="formulas-heading">
            {lang === 'zh'
              ? `三大本草经典 · 日常药方库（共 ${FORMULAS.length} 首）`
              : `Classical Daily Formulas Compendium (${FORMULAS.length} Formulas)`}
          </h2>
          <p>{copy.formulas.subtitle}</p>
        </div>
      </div>

      <div className="filter-panel">
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
          <div className="filter-field" style={{ minWidth: '210px' }}>
            <label htmlFor="formula-prep-filter">{copy.formulas.prepFilter}</label>
            <select
              id="formula-prep-filter"
              value={prepFilter}
              onChange={(e) => setPrepFilter(e.target.value as 'all' | FormulaPrepType)}
            >
              <option value="all">{copy.filters.all}</option>
              {(Object.keys(PREP_TYPE_LABELS) as FormulaPrepType[]).map((k) => (
                <option key={k} value={k}>
                  {tText(PREP_TYPE_LABELS[k], lang)}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field" style={{ minWidth: '220px' }}>
            <label htmlFor="formula-source-filter">{copy.formulas.sourceFilter}</label>
            <select
              id="formula-source-filter"
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as 'all' | ClassicSource)}
            >
              <option value="all">{copy.filters.all}</option>
              <option value="shennong">{tText(SOURCE_LABELS.shennong, lang)}</option>
              <option value="gangmu">{tText(SOURCE_LABELS.gangmu, lang)}</option>
              <option value="shiyi">{tText(SOURCE_LABELS.shiyi, lang)}</option>
            </select>
          </div>

          <div className="results-count" style={{ marginLeft: 'auto' }}>
            {copy.filters.showing} <strong>{filtered.length}</strong> {copy.filters.of}{' '}
            {FORMULAS.length} {copy.filters.formulasUnit}
          </div>
        </div>
      </div>

      <div className="formulas-grid">
        {pageFormulas.map((formula) => {
          const est = estimateFormulaCost(formula, 1, currency);
          return (
            <article key={formula.id} className="formula-card">
              <div className="herb-card-top">
                <div>
                  <div className="herb-name-row">
                    <span className="herb-zh">{formula.zhName}</span>
                    <span className="herb-pinyin">{formula.pinyin}</span>
                  </div>
                  <div className="herb-en">{formula.enName}</div>
                </div>
                <span
                  className={`seal-stamp ${
                    formula.classicOrigin === 'gangmu' || formula.classicOrigin === 'shiyi'
                      ? 'gangmu'
                      : ''
                  }`}
                >
                  {tText(PREP_TYPE_LABELS[formula.prepType], lang)}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: '14px', color: 'var(--ink-secondary)' }}>
                {tText(formula.scenario, lang)}
              </p>

              <div className="ingredient-pills">
                {formula.ingredients.map((ing) => {
                  const herb = HERB_BY_ID[ing.herbId];
                  if (!herb) return null;
                  return (
                    <button
                      key={ing.herbId}
                      type="button"
                      className="ingredient-pill"
                      onClick={() => onSelectHerb(herb.id)}
                    >
                      <span>{lang === 'zh' ? herb.zhName : herb.enName}</span>
                      <span className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)' }}>
                        {formatWeight(ing.grams, unit)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="herb-meta-table">
                <div className="herb-meta-cell">
                  <span>{copy.formulas.estBatchCost}</span>
                  <strong className="mono">{formatMoneyRange(est, currency)}</strong>
                </div>
                <div className="herb-meta-cell">
                  <span>{copy.formulas.simmerLabel}</span>
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} />
                    {formula.soakMinutes > 0
                      ? `${formula.soakMinutes}m + ${formula.simmerMinutes}m`
                      : `${formula.simmerMinutes}m`}
                  </strong>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: 'auto',
                }}
              >
                <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {tText(SOURCE_LABELS[formula.classicOrigin], lang)}
                </span>
                <button
                  id={`open-formula-${formula.id}`}
                  type="button"
                  className="btn-primary"
                  onClick={() => onSelectFormula(formula.id)}
                >
                  {copy.formulas.viewFormula}
                  <ArrowRight size={14} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {totalPages > 1 && (
        <nav className="pagination-bar" aria-label="Formula pagination">
          <button
            id="formulas-prev-page"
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
            id="formulas-next-page"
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
    </section>
  );
}
