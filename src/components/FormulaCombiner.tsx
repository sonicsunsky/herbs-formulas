import { useMemo, useState } from 'react';
import { ArrowRight, Check, FlaskConical, Search, Trash2 } from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import { HERB_BY_ID, HERBS } from '../data/herbs';
import { PREP_TYPE_LABELS, SOURCE_LABELS, UI_COPY, tText } from '../data/i18n';
import type { Currency, Lang } from '../types/tcm';
import { estimateFormulaCost, formatMoneyRange, matchesHerbQuery } from '../utils/format';

interface FormulaCombinerProps {
  lang: Lang;
  currency: Currency;
  selectedHerbs: string[];
  onToggleHerb: (herbId: string) => void;
  onSetSelectedHerbs: (ids: string[]) => void;
  onSelectFormula: (formulaId: string) => void;
  onSelectHerb: (herbId: string) => void;
}

export function FormulaCombiner({
  lang,
  currency,
  selectedHerbs,
  onToggleHerb,
  onSetSelectedHerbs,
  onSelectFormula,
  onSelectHerb,
}: FormulaCombinerProps) {
  const copy = UI_COPY[lang];
  const [herbFilter, setHerbFilter] = useState('');

  const visibleHerbs = useMemo(
    () => HERBS.filter((h) => matchesHerbQuery(h, herbFilter)),
    [herbFilter]
  );

  const rankedFormulas = useMemo(() => {
    const selectedSet = new Set(selectedHerbs);
    return FORMULAS.map((formula) => {
      const matched = formula.ingredients.filter((i) => selectedSet.has(i.herbId));
      const missing = formula.ingredients.filter((i) => !selectedSet.has(i.herbId));
      const ratio = formula.ingredients.length > 0 ? matched.length / formula.ingredients.length : 0;
      return {
        formula,
        matched,
        missing,
        percent: Math.round(ratio * 100),
      };
    })
      .filter((entry) => (selectedHerbs.length === 0 ? true : entry.matched.length > 0))
      .sort((a, b) => {
        if (b.percent !== a.percent) return b.percent - a.percent;
        return b.matched.length - a.matched.length;
      });
  }, [selectedHerbs]);

  return (
    <section aria-labelledby="combiner-heading">
      <div className="section-head">
        <div>
          <h2 id="combiner-heading">{copy.combiner.title}</h2>
          <p>{copy.combiner.subtitle}</p>
        </div>
      </div>

      {/* Selected tray & presets */}
      <div className="filter-panel" style={{ marginBottom: '22px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginBottom: '12px',
            flexWrap: 'wrap',
          }}
        >
          <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', fontSize: '15px' }}>
            <FlaskConical size={17} color="var(--sage)" />
            {copy.combiner.selectedTray} ({selectedHerbs.length})
          </strong>
          {selectedHerbs.length > 0 && (
            <button
              id="combiner-clear-all"
              type="button"
              className="btn-ghost"
              onClick={() => onSetSelectedHerbs([])}
            >
              <Trash2 size={14} />
              {copy.combiner.clearAll}
            </button>
          )}
        </div>

        {selectedHerbs.length === 0 ? (
          <p style={{ margin: '0 0 12px', color: 'var(--ink-muted)', fontSize: '14px' }}>
            {copy.combiner.emptyTray}
          </p>
        ) : (
          <div className="ingredient-pills" style={{ marginBottom: '14px' }}>
            {selectedHerbs.map((id) => {
              const herb = HERB_BY_ID[id];
              if (!herb) return null;
              return (
                <button
                  key={id}
                  type="button"
                  className="ingredient-pill matched"
                  onClick={() => onToggleHerb(id)}
                >
                  {lang === 'zh' ? herb.zhName : `${herb.enName} (${herb.zhName})`} ×
                </button>
              );
            })}
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '12.5px', color: 'var(--ink-muted)' }}>
            {copy.combiner.quickPresets}
          </span>
          <button
            id="preset-office"
            type="button"
            className="goal-chip"
            onClick={() => onSetSelectedHerbs(['gou-qi-zi', 'ju-hua', 'huang-qi', 'da-zao'])}
          >
            {copy.combiner.preset1}
          </button>
          <button
            id="preset-soup"
            type="button"
            className="goal-chip"
            onClick={() => onSetSelectedHerbs(['shan-yao', 'fu-ling', 'lian-zi', 'qian-shi'])}
          >
            {copy.combiner.preset2}
          </button>
          <button
            id="preset-sleep"
            type="button"
            className="goal-chip"
            onClick={() => onSetSelectedHerbs(['suan-zao-ren', 'bai-he', 'fu-ling', 'gan-cao'])}
          >
            {copy.combiner.preset3}
          </button>
        </div>
      </div>

      <div className="combiner-layout">
        {/* Left: Herb Picker */}
        <div className="info-panel">
          <div
            className="search-input-row"
            style={{ marginBottom: '14px', padding: '8px 12px', boxShadow: 'none' }}
          >
            <Search size={16} color="#4c524a" />
            <input
              id="combiner-herb-filter"
              type="search"
              value={herbFilter}
              onChange={(e) => setHerbFilter(e.target.value)}
              placeholder={copy.combiner.searchHerbs}
            />
          </div>

          <div className="picker-grid">
            {visibleHerbs.map((herb) => {
              const selected = selectedHerbs.includes(herb.id);
              return (
                <button
                  key={herb.id}
                  id={`pick-herb-${herb.id}`}
                  type="button"
                  className={`picker-herb-btn ${selected ? 'selected' : ''}`}
                  onClick={() => onToggleHerb(herb.id)}
                >
                  <span style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontWeight: 700, fontSize: '14.5px' }}>
                    <span>{herb.zhName}</span>
                    {selected && <Check size={14} />}
                  </span>
                  <small style={{ fontSize: '11.5px', color: selected ? '#e9f2ed' : 'var(--ink-muted)' }}>
                    {herb.enName}
                  </small>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Matched Formulas */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h3 style={{ fontSize: '23px' }}>
            {copy.combiner.matchesTitle} ({rankedFormulas.length})
          </h3>

          {rankedFormulas.map(({ formula, matched, missing, percent }) => {
            const est = estimateFormulaCost(formula, 1, currency);
            const isFull = percent === 100 && selectedHerbs.length > 0;
            return (
              <article key={formula.id} className="formula-card" style={{ padding: '18px' }}>
                <div className="herb-card-top">
                  <div>
                    <div className="herb-name-row">
                      <span className="herb-zh" style={{ fontSize: '21px' }}>
                        {formula.zhName}
                      </span>
                      <span className="herb-pinyin">{formula.pinyin}</span>
                    </div>
                    <div className="herb-en">{formula.enName}</div>
                  </div>
                  <span className={`seal-stamp ${isFull ? '' : 'gangmu'}`}>
                    {isFull
                      ? copy.combiner.fullMatch
                      : selectedHerbs.length > 0
                        ? `${percent}% ${copy.combiner.partialMatch}`
                        : tText(PREP_TYPE_LABELS[formula.prepType], lang)}
                  </span>
                </div>

                {selectedHerbs.length > 0 && (
                  <div className="match-bar-track" aria-hidden="true">
                    <div
                      className={`match-bar-fill ${isFull ? 'full' : ''}`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                )}

                <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--ink-secondary)' }}>
                  {tText(formula.scenario, lang)}
                </p>

                <div>
                  {matched.length > 0 && (
                    <div style={{ marginBottom: '8px' }}>
                      <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--sage)', marginBottom: '5px' }}>
                        {copy.combiner.haveHerbs} ({matched.length})
                      </div>
                      <div className="ingredient-pills">
                        {matched.map((ing) => {
                          const h = HERB_BY_ID[ing.herbId];
                          if (!h) return null;
                          return (
                            <button
                              key={ing.herbId}
                              type="button"
                              className="ingredient-pill matched"
                              onClick={() => onSelectHerb(h.id)}
                            >
                              ✓ {lang === 'zh' ? h.zhName : h.enName} ({ing.grams}g)
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {missing.length > 0 && (
                    <div>
                      <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--amber)', marginBottom: '5px' }}>
                        {copy.combiner.missingHerbs} ({missing.length})
                      </div>
                      <div className="ingredient-pills">
                        {missing.map((ing) => {
                          const h = HERB_BY_ID[ing.herbId];
                          if (!h) return null;
                          return (
                            <button
                              key={ing.herbId}
                              type="button"
                              className="ingredient-pill missing"
                              onClick={() => onSelectHerb(h.id)}
                            >
                              + {lang === 'zh' ? h.zhName : h.enName} ({ing.grams}g)
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {tText(SOURCE_LABELS[formula.classicOrigin], lang)} ·{' '}
                    <strong className="mono">{formatMoneyRange(est, currency)}</strong>
                  </span>
                  <button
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
      </div>
    </section>
  );
}
