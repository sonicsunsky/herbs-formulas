export type Lang = 'en' | 'zh';
export type Currency = 'USD' | 'CNY';
export type WeightUnit = 'g' | 'oz';

export interface BilingualText {
  en: string;
  zh: string;
}

export type HerbCategory =
  | 'qi-tonic'
  | 'blood-tonic'
  | 'yin-tonic'
  | 'yang-tonic'
  | 'heat-clearing'
  | 'exterior-releasing'
  | 'dampness-draining'
  | 'qi-blood-regulating'
  | 'spirit-calming'
  | 'digestive';

export type HerbNature = 'cold' | 'cool' | 'neutral' | 'warm' | 'hot';

export type HerbFlavor = 'sweet' | 'bitter' | 'pungent' | 'sour' | 'salty' | 'bland';

export type Meridian =
  | 'lung'
  | 'spleen'
  | 'stomach'
  | 'heart'
  | 'liver'
  | 'kidney'
  | 'gallbladder'
  | 'large-intestine'
  | 'small-intestine'
  | 'bladder'
  | 'pericardium';

export type ClassicSource = 'shennong' | 'gangmu' | 'shiyi' | 'both';
export type ClassicGrade = 'superior' | 'middle' | 'lower' | 'gangmu-entry' | 'shiyi-entry';
export type PriceTier = 'budget' | 'moderate' | 'premium' | 'rare';

export type UsageMethod =
  | 'decoction'
  | 'tea'
  | 'soup'
  | 'congee'
  | 'powder'
  | 'tincture'
  | 'topical';

export type DecoctionSpecial =
  | 'standard'
  | 'decoct-first'
  | 'add-last'
  | 'wrap-decoct'
  | 'simmer-separate'
  | 'dissolve'
  | 'steep';

export interface Herb {
  id: string;
  zhName: string;
  pinyin: string;
  enName: string;
  latinName: string;
  aliases: BilingualText;
  category: HerbCategory;
  classicSource: ClassicSource;
  classicGrade: ClassicGrade;
  foodMedicineHomology?: boolean;
  classicQuote: BilingualText;
  properties: {
    nature: HerbNature;
    flavors: HerbFlavor[];
    meridians: Meridian[];
    toxicity: 'none' | 'slight';
    partUsed: BilingualText;
  };
  pricing: {
    usdPer100g: [number, number];
    cnyPer100g: [number, number];
    tier: PriceTier;
    qualityTips: BilingualText;
  };
  usage: {
    dosageGrams: [number, number];
    methods: UsageMethod[];
    howToUse: BilingualText;
    benefits: BilingualText;
    cautions: BilingualText;
  };
  decoction: {
    specialMethod: DecoctionSpecial;
    soakMinutes: number;
    waterRatio: BilingualText;
    simmerMinutes: number;
    vesselAdvice: BilingualText;
    steps: BilingualText;
  };
  storage: {
    method: BilingualText;
    temperature: string;
    humidity: string;
    shelfLifeMonths: number;
    spoilageSigns: BilingualText;
    tips: BilingualText;
  };
  tags: string[];
}

export type FormulaPrepType = 'tea' | 'decoction' | 'soup' | 'congee';
export type IngredientRole = 'jun' | 'chen' | 'zuo' | 'shi';

export interface FormulaIngredient {
  herbId: string;
  grams: number;
  role: IngredientRole;
  note: BilingualText;
}

export interface Formula {
  id: string;
  zhName: string;
  pinyin: string;
  enName: string;
  classicOrigin: ClassicSource;
  classicReference: BilingualText;
  scenario: BilingualText;
  prepType: FormulaPrepType;
  ingredients: FormulaIngredient[];
  waterMl: number;
  soakMinutes: number;
  simmerMinutes: number;
  brewingGuide: BilingualText;
  bestFor: BilingualText;
  avoidIf: BilingualText;
  frequency: BilingualText;
  tags: string[];
}

export type RouteView =
  | { tab: 'herbs'; herbId?: string }
  | { tab: 'formulas'; formulaId?: string }
  | { tab: 'combiner' }
  | { tab: 'guide' };
