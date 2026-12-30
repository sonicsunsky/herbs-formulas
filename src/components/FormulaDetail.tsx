import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Flame,
  Pause,
  Play,
  RotateCcw,
  ScrollText,
  Share2,
  Timer,
} from 'lucide-react';
import { HERB_BY_ID } from '../data/herbs';
import {
  DECOCTION_SPECIAL_LABELS,
  PREP_TYPE_LABELS,
  ROLE_LABELS,
  SOURCE_LABELS,
  UI_COPY,
  tText,
} from '../data/i18n';
import type { Currency, Formula, Lang, WeightUnit } from '../types/tcm';
import { estimateFormulaCost, formatMoneyRange, formatWeight } from '../utils/format';

interface FormulaDetailProps {
  formula: Formula;
  lang: Lang;
  currency: Currency;
  unit: WeightUnit;
  onBack: () => void;
  onSelectHerb: (herbId: string) => void;
}

export function FormulaDetail({
  formula,
  lang,
  currency,
  unit,
  onBack,
  onSelectHerb,
}: FormulaDetailProps) {
  const copy = UI_COPY[lang];
  const [servings, setServings] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  // Brewing countdown timer
  const [secondsLeft, setSecondsLeft] = useState<number>(
    (formula.soakMinutes > 0 ? formula.soakMinutes : formula.simmerMinutes) * 60
  );
  const [running, setRunning] = useState(false);
  const [timerMode, setTimerMode] = useState<'soak' | 'simmer'>(
    formula.soakMinutes > 0 ? 'soak' : 'simmer'
  );

  useEffect(() => {
    setRunning(false);
    const defaultMode = formula.soakMinutes > 0 ? 'soak' : 'simmer';
    setTimerMode(defaultMode);
    setSecondsLeft(
      (defaultMode === 'soak' ? formula.soakMinutes : formula.simmerMinutes) * 60
    );
  }, [formula.id, formula.soakMinutes, formula.simmerMinutes]);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  const startStage = (stage: 'soak' | 'simmer') => {
    const mins = stage === 'soak' ? formula.soakMinutes : formula.simmerMinutes;
    setTimerMode(stage);
    setSecondsLeft(Math.max(1, mins) * 60);
    setRunning(true);
  };

  const resetTimer = () => {
    setRunning(false);
    const mins = timerMode === 'soak' ? formula.soakMinutes : formula.simmerMinutes;
    setSecondsLeft(Math.max(1, mins) * 60);
  };

  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsDisplay = String(secondsLeft % 60).padStart(2, '0');
  const estCost = estimateFormulaCost(formula, servings, currency);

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
        <button id="back-to-formulas-btn" type="button" className="btn-ghost" onClick={onBack}>
          <ArrowLeft size={15} />
          {copy.detail.backToFormulas}
        </button>
        <button id="copy-formula-link" type="button" className="btn-ghost" onClick={handleCopyShare}>
          <Share2 size={14} />
          {copied ? copy.detail.copied : copy.detail.shareLink}
        </button>
      </div>

      <header className="monograph-header">
        <div className="monograph-title-row">
          <div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span className={`seal-stamp ${formula.classicOrigin === 'gangmu' ? 'gangmu' : ''}`}>
                {tText(PREP_TYPE_LABELS[formula.prepType], lang)}
              </span>
              <span className="chip">{tText(SOURCE_LABELS[formula.classicOrigin], lang)}</span>
            </div>
            <h1>
              {lang === 'zh'
                ? `${formula.zhName} · ${formula.enName}`
                : `${formula.enName} (${formula.zhName})`}
            </h1>
            <div className="monograph-latin">{formula.pinyin}</div>
            <p style={{ margin: '10px 0 0', fontSize: '15px', color: 'var(--ink-secondary)' }}>
              {tText(formula.scenario, lang)}
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              {copy.formulas.estBatchCost} ({servings}×)
            </div>
            <div className="mono" style={{ fontSize: '26px', fontWeight: 700, color: 'var(--sage)' }}>
              {formatMoneyRange(estCost, currency)}
            </div>
            <div className="calc-presets" style={{ justifyContent: 'flex-end' }}>
              {[1, 2, 3, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={servings === n ? 'active' : ''}
                  onClick={() => setServings(n)}
                >
                  {n}×
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="classic-quote-box">
          <div className="classic-quote-label">{tText(SOURCE_LABELS[formula.classicOrigin], lang)}</div>
          <p>{tText(formula.classicReference, lang)}</p>
        </div>
      </header>

      <div className="monograph-grid">
        {/* Composition table */}
        <section className="info-panel full-span">
          <h2 className="panel-heading">
            <ScrollText size={19} />
            {copy.formulas.composition}
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table className="role-table">
              <thead>
                <tr>
                  <th>{lang === 'zh' ? '君臣佐使' : 'Role'}</th>
                  <th>{lang === 'zh' ? '中药材' : 'Herb'}</th>
                  <th>
                    {lang === 'zh' ? '用量' : 'Amount'} ({servings} {copy.formulas.servingUnit})
                  </th>
                  <th>{lang === 'zh' ? '煎煮要点' : 'Decoction Rule'}</th>
                  <th>{lang === 'zh' ? '方中配伍作用' : 'Role in Formula'}</th>
                </tr>
              </thead>
              <tbody>
                {formula.ingredients.map((ing) => {
                  const herb = HERB_BY_ID[ing.herbId];
                  if (!herb) return null;
                  return (
                    <tr key={ing.herbId}>
                      <td>
                        <span className={`role-badge role-${ing.role}`}>
                          {tText(ROLE_LABELS[ing.role], lang)}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          onClick={() => onSelectHerb(herb.id)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            padding: 0,
                            textAlign: 'left',
                            color: 'var(--sage)',
                            fontWeight: 600,
                            textDecoration: 'underline',
                            textUnderlineOffset: '3px',
                          }}
                        >
                          {lang === 'zh'
                            ? `${herb.zhName} (${herb.enName})`
                            : `${herb.enName} (${herb.zhName})`}
                        </button>
                      </td>
                      <td className="mono" style={{ fontWeight: 600 }}>
                        {formatWeight(ing.grams * servings, unit)}
                      </td>
                      <td>
                        <span className="chip">
                          {tText(DECOCTION_SPECIAL_LABELS[herb.decoction.specialMethod], lang)}
                        </span>
                      </td>
                      <td style={{ color: 'var(--ink-secondary)' }}>{tText(ing.note, lang)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Brewing Guide & Timer */}
        <section className="info-panel full-span">
          <h2 className="panel-heading">
            <Flame size={19} />
            {copy.formulas.brewingProtocol}
          </h2>
          <div className="timeline-steps">
            <div className="timeline-pill">
              <span>{copy.formulas.waterNeeded}</span>
              <strong className="mono">{formula.waterMl * servings} ml</strong>
            </div>
            <div className="timeline-pill">
              <span>{copy.formulas.soakLabel}</span>
              <strong className="mono">
                {formula.soakMinutes} {copy.detail.minutes}
              </strong>
            </div>
            <div className="timeline-pill">
              <span>{copy.formulas.simmerLabel}</span>
              <strong className="mono">
                {formula.simmerMinutes} {copy.detail.minutes}
              </strong>
            </div>
            <div className="timeline-pill">
              <span>{copy.formulas.frequency}</span>
              <strong>{tText(formula.frequency, lang)}</strong>
            </div>
          </div>

          <p style={{ margin: '0 0 18px', fontSize: '15px', color: 'var(--ink-primary)' }}>
            {tText(formula.brewingGuide, lang)}
          </p>

          <div className="timer-box">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12.5px', fontWeight: 600, color: 'var(--ink-muted)' }}>
                <Timer size={15} />
                {copy.formulas.timerTitle} ·{' '}
                {timerMode === 'soak' ? copy.formulas.soakLabel : copy.formulas.simmerLabel}
              </div>
              <div className="timer-clock">
                {minsDisplay}:{secsDisplay}
              </div>
              {secondsLeft === 0 && (
                <div style={{ color: 'var(--cinnabar)', fontSize: '13px', fontWeight: 600 }}>
                  {copy.formulas.timerDone}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {formula.soakMinutes > 0 && (
                <button
                  id="timer-start-soak"
                  type="button"
                  className="btn-ghost"
                  onClick={() => startStage('soak')}
                >
                  <Play size={14} />
                  {copy.formulas.startSoak} ({formula.soakMinutes}m)
                </button>
              )}
              <button
                id="timer-start-simmer"
                type="button"
                className="btn-primary"
                onClick={() => startStage('simmer')}
              >
                <Play size={14} />
                {copy.formulas.startSimmer} ({formula.simmerMinutes}m)
              </button>
              <button
                id="timer-pause-resume"
                type="button"
                className="btn-ghost"
                onClick={() => setRunning((r) => !r)}
              >
                {running ? <Pause size={14} /> : <Play size={14} />}
                {running ? copy.formulas.pause : lang === 'zh' ? '继续' : 'Resume'}
              </button>
              <button id="timer-reset" type="button" className="btn-ghost" onClick={resetTimer}>
                <RotateCcw size={14} />
                {copy.formulas.resetTimer}
              </button>
            </div>
          </div>
        </section>

        {/* Best For */}
        <section className="info-panel">
          <h2 className="panel-heading">
            <CheckCircle2 size={19} />
            {copy.formulas.bestFor}
          </h2>
          <p style={{ margin: 0, fontSize: '14.5px', color: 'var(--ink-secondary)' }}>
            {tText(formula.bestFor, lang)}
          </p>
        </section>

        {/* Avoid If */}
        <section className="info-panel">
          <h2 className="panel-heading" style={{ color: 'var(--cinnabar)' }}>
            <AlertTriangle size={19} />
            {copy.formulas.avoidIf}
          </h2>
          <p style={{ margin: 0, fontSize: '14.5px', color: '#6f2318' }}>
            {tText(formula.avoidIf, lang)}
          </p>
        </section>
      </div>
    </article>
  );
}
