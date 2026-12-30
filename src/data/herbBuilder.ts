import type {
  BilingualText,
  ClassicGrade,
  ClassicSource,
  DecoctionSpecial,
  Herb,
  HerbCategory,
  HerbFlavor,
  HerbNature,
  Meridian,
  PriceTier,
  UsageMethod,
} from '../types/tcm';

export interface CompactHerbInput {
  id: string;
  zhName: string;
  pinyin: string;
  enName: string;
  latinName: string;
  aliases: BilingualText;
  category: HerbCategory;
  classicSource: ClassicSource;
  classicGrade: ClassicGrade;
  fmh?: boolean;
  quote: BilingualText;
  nature: HerbNature;
  flavors: HerbFlavor[];
  meridians: Meridian[];
  toxicity?: 'none' | 'slight';
  partUsed: BilingualText;
  usd: [number, number];
  cny: [number, number];
  tier: PriceTier;
  quality: BilingualText;
  dose: [number, number];
  methods: UsageMethod[];
  howToUse: BilingualText;
  benefits: BilingualText;
  cautions: BilingualText;
  special?: DecoctionSpecial;
  soak?: number;
  simmer?: number;
  waterRatio?: BilingualText;
  vessel?: BilingualText;
  decoctSteps: BilingualText;
  storageMethod: BilingualText;
  temp: string;
  humidity?: string;
  shelfMonths: number;
  spoilage: BilingualText;
  storageTips: BilingualText;
  tags: string[];
}

const DEFAULT_WATER_BY_SPECIAL: Record<DecoctionSpecial, BilingualText> = {
  standard: { en: '1:10 (cover herbs by 2–3 cm)', zh: '约1:10（冷水高出药面2–3厘米）' },
  'decoct-first': { en: '1:12 (pre-boil 20–30 min before other herbs)', zh: '约1:12（先煎20–30分钟再下群药）' },
  'add-last': { en: 'Add during final 3–10 min covered', zh: '后下：群药出锅前3–10分钟加盖投入' },
  'wrap-decoct': { en: '1:10 inside cotton/gauze pouch', zh: '约1:10（纱布袋包煎防浑浊或毛刺呛喉）' },
  'simmer-separate': { en: '1:15 in separate ceramic double-boiler', zh: '约1:15（陶瓷炖盅单独文火另煎兑服）' },
  dissolve: { en: 'Melt into hot strained decoction or warm wine', zh: '烊化：投入滤好的热药液中搅拌溶化温服' },
  steep: { en: '300ml hot water steep or stir powder into warm broth', zh: '泡服/冲服：约300毫升温热水焖泡或药液送服' },
};

const DEFAULT_VESSEL: BilingualText = {
  en: 'Clay pot, glazed ceramic, or borosilicate glass; avoid iron or aluminum.',
  zh: '宜用砂锅、陶瓷锅或高硼硅玻璃壶，忌铁锅、铝锅。',
};

export function createHerb(input: CompactHerbInput): Herb {
  const special = input.special ?? 'standard';
  return {
    id: input.id,
    zhName: input.zhName,
    pinyin: input.pinyin,
    enName: input.enName,
    latinName: input.latinName,
    aliases: input.aliases,
    category: input.category,
    classicSource: input.classicSource,
    classicGrade: input.classicGrade,
    foodMedicineHomology: Boolean(input.fmh),
    classicQuote: input.quote,
    properties: {
      nature: input.nature,
      flavors: input.flavors,
      meridians: input.meridians,
      toxicity: input.toxicity ?? 'none',
      partUsed: input.partUsed,
    },
    pricing: {
      usdPer100g: input.usd,
      cnyPer100g: input.cny,
      tier: input.tier,
      qualityTips: input.quality,
    },
    usage: {
      dosageGrams: input.dose,
      methods: input.methods,
      howToUse: input.howToUse,
      benefits: input.benefits,
      cautions: input.cautions,
    },
    decoction: {
      specialMethod: special,
      soakMinutes: input.soak ?? (special === 'add-last' || special === 'steep' || special === 'dissolve' ? 0 : 25),
      waterRatio: input.waterRatio ?? DEFAULT_WATER_BY_SPECIAL[special],
      simmerMinutes: input.simmer ?? (special === 'add-last' ? 5 : special === 'steep' || special === 'dissolve' ? 0 : 25),
      vesselAdvice: input.vessel ?? DEFAULT_VESSEL,
      steps: input.decoctSteps,
    },
    storage: {
      method: input.storageMethod,
      temperature: input.temp,
      humidity: input.humidity ?? '< 55% RH',
      shelfLifeMonths: input.shelfMonths,
      spoilageSigns: input.spoilage,
      tips: input.storageTips,
    },
    tags: input.fmh && !input.tags.includes('food-grade') ? [...input.tags, 'food-grade'] : input.tags,
  };
}
