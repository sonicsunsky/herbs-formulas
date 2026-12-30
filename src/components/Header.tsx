import { BookOpen, FlaskConical, Leaf, ScrollText } from 'lucide-react';
import { UI_COPY } from '../data/i18n';
import type { Currency, Lang, RouteView, WeightUnit } from '../types/tcm';

interface HeaderProps {
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  currency: Currency;
  onCurrencyChange: (c: Currency) => void;
  unit: WeightUnit;
  onUnitChange: (u: WeightUnit) => void;
  route: RouteView;
  onNavigate: (route: RouteView) => void;
  selectedHerbCount: number;
}

export function Header({
  lang,
  onLangChange,
  currency,
  onCurrencyChange,
  unit,
  onUnitChange,
  route,
  onNavigate,
  selectedHerbCount,
}: HeaderProps) {
  const copy = UI_COPY[lang];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <button
          id="brand-home-btn"
          type="button"
          className="brand-btn"
          onClick={() => onNavigate({ tab: 'herbs' })}
        >
          <span className="brand-seal" aria-hidden="true">
            本草
          </span>
          <span>
            <span className="brand-title">{copy.brand}</span>
            <span className="brand-sub">{copy.brandSub}</span>
          </span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          <button
            id="nav-herbs"
            type="button"
            className={`nav-tab ${route.tab === 'herbs' ? 'active' : ''}`}
            onClick={() => onNavigate({ tab: 'herbs' })}
          >
            <Leaf size={15} />
            {copy.nav.herbs}
          </button>
          <button
            id="nav-formulas"
            type="button"
            className={`nav-tab ${route.tab === 'formulas' ? 'active' : ''}`}
            onClick={() => onNavigate({ tab: 'formulas' })}
          >
            <ScrollText size={15} />
            {copy.nav.formulas}
          </button>
          <button
            id="nav-combiner"
            type="button"
            className={`nav-tab ${route.tab === 'combiner' ? 'active' : ''}`}
            onClick={() => onNavigate({ tab: 'combiner' })}
          >
            <FlaskConical size={15} />
            {copy.nav.combiner}
            {selectedHerbCount > 0 && <span className="nav-badge">{selectedHerbCount}</span>}
          </button>
          <button
            id="nav-guide"
            type="button"
            className={`nav-tab ${route.tab === 'guide' ? 'active' : ''}`}
            onClick={() => onNavigate({ tab: 'guide' })}
          >
            <BookOpen size={15} />
            {copy.nav.guide}
          </button>
        </nav>

        <div className="header-controls">
          <div className="segmented-toggle" role="group" aria-label="Currency">
            <button
              id="currency-usd"
              type="button"
              className={currency === 'USD' ? 'active' : ''}
              onClick={() => onCurrencyChange('USD')}
            >
              USD
            </button>
            <button
              id="currency-cny"
              type="button"
              className={currency === 'CNY' ? 'active' : ''}
              onClick={() => onCurrencyChange('CNY')}
            >
              CNY
            </button>
          </div>

          <div className="segmented-toggle" role="group" aria-label="Weight unit">
            <button
              id="unit-g"
              type="button"
              className={unit === 'g' ? 'active' : ''}
              onClick={() => onUnitChange('g')}
            >
              g
            </button>
            <button
              id="unit-oz"
              type="button"
              className={unit === 'oz' ? 'active' : ''}
              onClick={() => onUnitChange('oz')}
            >
              oz
            </button>
          </div>

          <div className="segmented-toggle" role="group" aria-label="Language">
            <button
              id="lang-en"
              type="button"
              className={lang === 'en' ? 'active' : ''}
              onClick={() => onLangChange('en')}
            >
              EN
            </button>
            <button
              id="lang-zh"
              type="button"
              className={lang === 'zh' ? 'active' : ''}
              onClick={() => onLangChange('zh')}
            >
              中文
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
