import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { FORMULAS } from '../data/formulas';
import { HERBS } from '../data/herbs';
import { UI_COPY } from '../data/i18n';
import type { Lang, RouteView } from '../types/tcm';
import { matchesFormulaQuery, matchesHerbQuery } from '../utils/format';
import { getBasePath } from '../utils/seo';

interface HeroProps {
  lang: Lang;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeGoal: string;
  onGoalToggle: (goal: string) => void;
  onNavigate: (route: RouteView) => void;
}

export function Hero({
  lang,
  searchQuery,
  onSearchChange,
  activeGoal,
  onGoalToggle,
  onNavigate,
}: HeroProps) {
  const copy = UI_COPY[lang];
  const [focused, setFocused] = useState(false);

  const instantMatches = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return { herbs: [], formulas: [] };
    return {
      herbs: HERBS.filter((h) => matchesHerbQuery(h, q)).slice(0, 5),
      formulas: FORMULAS.filter((f) => matchesFormulaQuery(f, q)).slice(0, 3),
    };
  }, [searchQuery]);

  const hasDropdown =
    focused &&
    searchQuery.trim().length > 0 &&
    (instantMatches.herbs.length > 0 || instantMatches.formulas.length > 0);

  return (
    <section className="hero-section">
      <div className="container hero-frame">
        <div className="hero-copy">
          <div className="hero-eyebrow">{copy.hero.eyebrow}</div>
          <h1 className="hero-title">{copy.hero.title}</h1>
          <p className="hero-subtitle">{copy.hero.subtitle}</p>

          <div className="search-box-wrap">
            <div className="search-input-row">
              <Search size={18} color="#4c524a" />
              <label htmlFor="global-herb-search" className="sr-only">
                {copy.hero.searchPlaceholder}
              </label>
              <input
                id="global-herb-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setTimeout(() => setFocused(false), 180)}
                placeholder={copy.hero.searchPlaceholder}
                autoComplete="off"
              />
              {searchQuery && (
                <button
                  id="clear-search-btn"
                  type="button"
                  className="search-clear-btn"
                  aria-label="Clear search"
                  onClick={() => onSearchChange('')}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {hasDropdown && (
              <div className="search-dropdown" role="listbox">
                {instantMatches.herbs.map((herb) => (
                  <button
                    key={herb.id}
                    type="button"
                    className="search-hit"
                    onMouseDown={() => {
                      setFocused(false);
                      onNavigate({ tab: 'herbs', herbId: herb.id });
                    }}
                  >
                    <span>
                      <strong>{lang === 'zh' ? herb.zhName : herb.enName}</strong>{' '}
                      <span style={{ color: 'var(--ink-muted)', fontSize: '13px' }}>
                        {lang === 'zh' ? `${herb.enName} · ${herb.pinyin}` : `${herb.zhName} · ${herb.pinyin}`}
                      </span>
                    </span>
                    <span className="search-hit-kind">{lang === 'zh' ? '药材' : 'Herb'}</span>
                  </button>
                ))}
                {instantMatches.formulas.map((formula) => (
                  <button
                    key={formula.id}
                    type="button"
                    className="search-hit"
                    onMouseDown={() => {
                      setFocused(false);
                      onNavigate({ tab: 'formulas', formulaId: formula.id });
                    }}
                  >
                    <span>
                      <strong>{lang === 'zh' ? formula.zhName : formula.enName}</strong>{' '}
                      <span style={{ color: 'var(--ink-muted)', fontSize: '13px' }}>
                        {lang === 'zh' ? formula.enName : formula.zhName}
                      </span>
                    </span>
                    <span className="search-hit-kind" style={{ color: 'var(--cinnabar)' }}>
                      {lang === 'zh' ? '经典药方' : 'Formula'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="quick-goals">
            <span className="quick-goals-label">{copy.hero.quickFiltersLabel}</span>
            {copy.quickGoals.map((goal) => (
              <button
                key={goal.id}
                id={`goal-chip-${goal.id}`}
                type="button"
                className={`goal-chip ${activeGoal === goal.id ? 'active' : ''}`}
                onClick={() => onGoalToggle(goal.id)}
              >
                {goal.label}
              </button>
            ))}
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>{HERBS.length}</strong>
              <span>{copy.hero.stats.herbs}</span>
            </div>
            <div className="stat-item">
              <strong>{FORMULAS.length}</strong>
              <span>{copy.hero.stats.formulas}</span>
            </div>
            <div className="stat-item">
              <strong>2</strong>
              <span>{copy.hero.stats.classics}</span>
            </div>
            <div className="stat-item">
              <strong>EN / 中文</strong>
              <span>{copy.hero.stats.languages}</span>
            </div>
          </div>
        </div>

        <div className="hero-art-wrap">
          <img
            src={`${getBasePath()}images/hero-botanical.jpg`}
            alt={
              lang === 'zh'
                ? '传统中草药插画：黄芪、枸杞、菊花、人参、甘草与传统砂锅煎药器具'
                : 'Botanical editorial illustration of Chinese medicinal herbs including Astragalus, Goji berries, Chrysanthemum, Ginseng, Licorice, and clay decoction pot'
            }
          />
          <div className="hero-art-caption">
            <span style={{ color: 'var(--cinnabar)', fontWeight: 700 }}>
              {lang === 'zh' ? '神农本草经 · 本草纲目' : 'Shennong Bencao Jing · Bencao Gangmu'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
