import { useCallback, useEffect, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { FormulaCombiner } from './components/FormulaCombiner';
import { FormulaDetail } from './components/FormulaDetail';
import { FormulaExplorer } from './components/FormulaExplorer';
import { GuideSection } from './components/GuideSection';
import { Header } from './components/Header';
import { HerbDetail } from './components/HerbDetail';
import { HerbExplorer } from './components/HerbExplorer';
import { Hero } from './components/Hero';
import { FORMULAS } from './data/formulas';
import { HERB_BY_ID } from './data/herbs';
import { UI_COPY } from './data/i18n';
import type { Currency, Lang, RouteView, WeightUnit } from './types/tcm';
import { buildRouteUrl, parseRouteFromLocation, updateDocumentSeo } from './utils/seo';

function detectInitialLang(urlLang?: Lang): Lang {
  if (urlLang) return urlLang;
  try {
    const saved = window.localStorage.getItem('bencao_lang');
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {
    // ignore storage restriction
  }
  const navLang = (navigator.language || '').toLowerCase();
  return navLang.startsWith('zh') ? 'zh' : 'en';
}

export function App() {
  const initial = parseRouteFromLocation();
  const [lang, setLang] = useState<Lang>(() => detectInitialLang(initial.lang));
  const [currency, setCurrency] = useState<Currency>(() => (detectInitialLang(initial.lang) === 'zh' ? 'CNY' : 'USD'));
  const [unit, setUnit] = useState<WeightUnit>('g');
  const [route, setRoute] = useState<RouteView>(initial.route);
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('q') || '';
  });
  const [activeGoal, setActiveGoal] = useState<string>('');
  const [selectedHerbs, setSelectedHerbs] = useState<string[]>(['huang-qi', 'gou-qi-zi', 'da-zao']);

  const navigate = useCallback(
    (nextRoute: RouteView, nextLang: Lang = lang, replace = false) => {
      setRoute(nextRoute);
      const nextUrl = buildRouteUrl(nextRoute, nextLang);
      if (replace) {
        window.history.replaceState(null, '', nextUrl);
      } else {
        window.history.pushState(null, '', nextUrl);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [lang]
  );

  const handleLangChange = (nextLang: Lang) => {
    setLang(nextLang);
    setCurrency(nextLang === 'zh' ? 'CNY' : 'USD');
    try {
      window.localStorage.setItem('bencao_lang', nextLang);
    } catch {
      // ignore storage restriction
    }
    window.history.replaceState(null, '', buildRouteUrl(route, nextLang));
  };

  useEffect(() => {
    updateDocumentSeo(route, lang);
  }, [route, lang]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromLocation();
      setRoute(parsed.route);
      if (parsed.lang) setLang(parsed.lang);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const toggleMatcherHerb = (herbId: string) => {
    setSelectedHerbs((prev) =>
      prev.includes(herbId) ? prev.filter((id) => id !== herbId) : [...prev, herbId]
    );
  };

  const handleGoalToggle = (goalId: string) => {
    const next = activeGoal === goalId ? '' : goalId;
    setActiveGoal(next);
    if (route.tab !== 'herbs' || route.herbId) {
      navigate({ tab: 'herbs' });
    }
  };

  const activeHerb = route.tab === 'herbs' && route.herbId ? HERB_BY_ID[route.herbId] : undefined;
  const activeFormula =
    route.tab === 'formulas' && route.formulaId
      ? FORMULAS.find((f) => f.id === route.formulaId)
      : undefined;

  const showHero = !activeHerb && !activeFormula;
  const copy = UI_COPY[lang];

  return (
    <div>
      <Header
        lang={lang}
        onLangChange={handleLangChange}
        currency={currency}
        onCurrencyChange={setCurrency}
        unit={unit}
        onUnitChange={setUnit}
        route={route}
        onNavigate={(next) => navigate(next)}
        selectedHerbCount={selectedHerbs.length}
      />

      {showHero && (
        <Hero
          lang={lang}
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            if (route.tab === 'guide' || route.tab === 'combiner') {
              navigate({ tab: 'herbs' });
            }
          }}
          activeGoal={activeGoal}
          onGoalToggle={handleGoalToggle}
          onNavigate={(next) => navigate(next)}
        />
      )}

      <main className="container main-workspace">
        {activeHerb ? (
          <HerbDetail
            herb={activeHerb}
            lang={lang}
            currency={currency}
            unit={unit}
            onBack={() => navigate({ tab: 'herbs' })}
            onOpenFormula={(formulaId) => navigate({ tab: 'formulas', formulaId })}
            inMatcher={selectedHerbs.includes(activeHerb.id)}
            onToggleMatcher={() => toggleMatcherHerb(activeHerb.id)}
          />
        ) : activeFormula ? (
          <FormulaDetail
            formula={activeFormula}
            lang={lang}
            currency={currency}
            unit={unit}
            onBack={() => navigate({ tab: 'formulas' })}
            onSelectHerb={(herbId) => navigate({ tab: 'herbs', herbId })}
          />
        ) : route.tab === 'herbs' ? (
          <HerbExplorer
            lang={lang}
            currency={currency}
            unit={unit}
            searchQuery={searchQuery}
            activeGoal={activeGoal}
            onClearGoalAndSearch={() => {
              setActiveGoal('');
              setSearchQuery('');
            }}
            onSelectHerb={(herbId) => navigate({ tab: 'herbs', herbId })}
            selectedHerbs={selectedHerbs}
            onToggleMatcherHerb={toggleMatcherHerb}
          />
        ) : route.tab === 'formulas' ? (
          <FormulaExplorer
            lang={lang}
            currency={currency}
            unit={unit}
            searchQuery={searchQuery}
            onSelectFormula={(formulaId) => navigate({ tab: 'formulas', formulaId })}
            onSelectHerb={(herbId) => navigate({ tab: 'herbs', herbId })}
          />
        ) : route.tab === 'combiner' ? (
          <FormulaCombiner
            lang={lang}
            currency={currency}
            selectedHerbs={selectedHerbs}
            onToggleHerb={toggleMatcherHerb}
            onSetSelectedHerbs={setSelectedHerbs}
            onSelectFormula={(formulaId) => navigate({ tab: 'formulas', formulaId })}
            onSelectHerb={(herbId) => navigate({ tab: 'herbs', herbId })}
          />
        ) : (
          <GuideSection lang={lang} />
        )}
      </main>

      <aside className="disclaimer-banner" aria-label={copy.disclaimer.title}>
        <div className="container disclaimer-inner">
          <ShieldAlert size={20} color="var(--cinnabar)" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ display: 'block', color: 'var(--ink-primary)', marginBottom: '4px' }}>
              {copy.disclaimer.title}
            </strong>
            {copy.disclaimer.body}
          </div>
        </div>
      </aside>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">
              {copy.brand} · {lang === 'zh' ? 'Bencao Atlas' : '本草图鉴'}
            </div>
            <div style={{ opacity: 0.78, marginTop: '4px' }}>{copy.footer.tagline}</div>
          </div>
          <div style={{ textAlign: 'right', opacity: 0.75, fontSize: '12.5px' }}>
            <div>{copy.footer.rights}</div>
            <div>© {new Date().getFullYear()} Bencao Atlas</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
