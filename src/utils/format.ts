import type { Currency, Formula, Herb, WeightUnit } from '../types/tcm';
import { HERB_BY_ID } from '../data/herbs';

export const GRAMS_PER_OZ = 28.3495;

export function formatWeight(grams: number, unit: WeightUnit): string {
  if (unit === 'oz') {
    const oz = grams / GRAMS_PER_OZ;
    return `${oz < 1 ? oz.toFixed(2) : oz.toFixed(1)} oz`;
  }
  return `${Math.round(grams * 10) / 10}g`;
}

export function formatWeightRange(range: [number, number], unit: WeightUnit): string {
  if (unit === 'oz') {
    const minOz = (range[0] / GRAMS_PER_OZ).toFixed(2);
    const maxOz = (range[1] / GRAMS_PER_OZ).toFixed(2);
    return `${minOz}–${maxOz} oz`;
  }
  return `${range[0]}–${range[1]}g`;
}

export function formatHerbPrice(
  herb: Herb,
  currency: Currency,
  unit: WeightUnit
): { rangeText: string; perLabel: string } {
  const [min100, max100] = currency === 'USD' ? herb.pricing.usdPer100g : herb.pricing.cnyPer100g;
  const symbol = currency === 'USD' ? '$' : '¥';
  if (unit === 'oz') {
    const factor = GRAMS_PER_OZ / 100;
    const minOz = (min100 * factor).toFixed(2);
    const maxOz = (max100 * factor).toFixed(2);
    return { rangeText: `${symbol}${minOz}–${symbol}${maxOz}`, perLabel: '/ oz' };
  }
  return { rangeText: `${symbol}${min100}–${symbol}${max100}`, perLabel: '/ 100g' };
}

export function estimateHerbCost(
  herb: Herb,
  grams: number,
  currency: Currency
): [number, number] {
  const [min100, max100] = currency === 'USD' ? herb.pricing.usdPer100g : herb.pricing.cnyPer100g;
  return [(min100 * grams) / 100, (max100 * grams) / 100];
}

export function estimateFormulaCost(
  formula: Formula,
  servings: number,
  currency: Currency
): [number, number] {
  let minTotal = 0;
  let maxTotal = 0;
  for (const ing of formula.ingredients) {
    const herb = HERB_BY_ID[ing.herbId];
    if (!herb) continue;
    const [minC, maxC] = estimateHerbCost(herb, ing.grams * servings, currency);
    minTotal += minC;
    maxTotal += maxC;
  }
  return [minTotal, maxTotal];
}

export function formatMoneyRange(range: [number, number], currency: Currency): string {
  const symbol = currency === 'USD' ? '$' : '¥';
  return `${symbol}${range[0].toFixed(2)}–${symbol}${range[1].toFixed(2)}`;
}

export function normalizeQuery(q: string): string {
  return q.trim().toLowerCase().replace(/\s+/g, '');
}

export function matchesHerbQuery(herb: Herb, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const compact = normalizeQuery(rawQuery);
  const haystack = [
    herb.zhName,
    herb.pinyin,
    herb.pinyin.replace(/\s+/g, ''),
    herb.enName,
    herb.latinName,
    herb.aliases.en,
    herb.aliases.zh,
    herb.usage.benefits.en,
    herb.usage.benefits.zh,
    herb.usage.howToUse.en,
    herb.usage.howToUse.zh,
    herb.tags.join(' '),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q) || haystack.replace(/\s+/g, '').includes(compact);
}

export function matchesFormulaQuery(formula: Formula, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const compact = normalizeQuery(rawQuery);
  const ingNames = formula.ingredients
    .map((i) => {
      const h = HERB_BY_ID[i.herbId];
      return h ? `${h.zhName} ${h.pinyin} ${h.enName}` : '';
    })
    .join(' ');
  const haystack = [
    formula.zhName,
    formula.pinyin,
    formula.pinyin.replace(/\s+/g, ''),
    formula.enName,
    formula.scenario.en,
    formula.scenario.zh,
    formula.bestFor.en,
    formula.bestFor.zh,
    formula.classicReference.en,
    formula.classicReference.zh,
    formula.tags.join(' '),
    ingNames,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q) || haystack.replace(/\s+/g, '').includes(compact);
}
