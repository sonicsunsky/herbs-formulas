import type {
  ClassicGrade,
  ClassicSource,
  DecoctionSpecial,
  FormulaPrepType,
  HerbCategory,
  HerbFlavor,
  HerbNature,
  IngredientRole,
  Lang,
  Meridian,
  PriceTier,
  UsageMethod,
} from '../types/tcm';

export const UI_COPY = {
  en: {
    brand: 'Bencao Atlas',
    brandSub: 'Chinese Materia Medica & Classical Formulas',
    nav: {
      herbs: 'Materia Medica',
      formulas: 'Classical Formulas',
      combiner: 'Formula Matcher',
      guide: 'Decoction & Storage',
    },
    hero: {
      eyebrow: 'Bilingual TCM Reference · Shennong Bencao Jing, Bencao Gangmu & Shiyi',
      title: 'The Complete Guide to Chinese Medicinal Herbs & Daily Classical Formulas',
      subtitle:
        'Explore 218 high-frequency Chinese herbs—covering Food-Medicine Homology staples and classics from Shennong Bencao Jing, Bencao Gangmu, and Bencao Gangmu Shiyi—with properties, global prices, decoction, storage, and 91 daily formulas.',
      searchPlaceholder: 'Search 218 herbs & 91 formulas by name, Pinyin, Latin, or goal (e.g., Astragalus, 西洋参, sleep, cough)...',
      quickFiltersLabel: 'Common daily wellness goals:',
      stats: {
        herbs: 'High-Freq Herbs',
        formulas: 'Daily Formulas',
        classics: 'Bencao Classics',
        languages: 'Bilingual Guide',
      },
    },
    quickGoals: [
      { id: 'qi', label: 'Fatigue & Qi' },
      { id: 'sleep', label: 'Restful Sleep' },
      { id: 'eyes', label: 'Screen & Eyes' },
      { id: 'digestion', label: 'Digestion & Spleen' },
      { id: 'dampness', label: 'Dampness Relief' },
      { id: 'throat', label: 'Throat & Lungs' },
      { id: 'blood', label: 'Blood & Radiance' },
      { id: 'warming', label: 'Warming & Cold Hands' },
      { id: 'food-grade', label: 'Food-Medicine Homology' },
    ],
    filters: {
      all: 'All',
      category: 'Category',
      nature: 'Four Natures',
      source: 'Classic Text',
      decoction: 'Decoction Rule',
      priceTier: 'Price Tier',
      fmhOnly: 'Food-Medicine Homology Only',
      reset: 'Reset Filters',
      showing: 'Showing',
      of: 'of',
      herbsUnit: 'herbs',
      formulasUnit: 'formulas',
      currency: 'Currency',
      weightUnit: 'Unit',
      sortBy: 'Sort',
      sortDefault: 'Classic Order',
      sortPriceAsc: 'Price: Low → High',
      sortPriceDesc: 'Price: High → Low',
      sortName: 'Name (A–Z)',
      prevPage: 'Previous',
      nextPage: 'Next',
      pageLabel: 'Page',
    },
    card: {
      priceRef: 'Ref. Price',
      dosage: 'Daily Dose',
      decoction: 'Decoction',
      storage: 'Storage',
      viewDetails: 'Full Monograph',
      addToMatcher: 'Add to Matcher',
      inMatcher: 'In Matcher',
      usedIn: 'formulas',
      fmhBadge: 'Food-Medicine',
    },
    detail: {
      backToList: 'Back to Materia Medica',
      backToFormulas: 'Back to Formulas',
      classicalExcerpt: 'Classical Citation',
      partUsed: 'Part Used',
      nature: 'Nature (Si Qi)',
      flavors: 'Flavors (Wu Wei)',
      meridians: 'Meridians (Gui Jing)',
      toxicity: 'Safety Profile',
      toxicityNone: 'Non-toxic (Traditional)',
      toxicitySlight: 'Mild caution / Processed only',
      sections: {
        properties: 'Properties & Meridians',
        pricing: 'Reference Pricing & Buying Tips',
        usage: 'How to Use & Safety',
        decoction: 'How to Decoct / Brew',
        storage: 'How to Store at Home',
        relatedFormulas: 'Classical Formulas Using This Herb',
      },
      priceCalculator: 'Weight & Cost Estimator',
      estimatedCost: 'Estimated retail cost',
      qualityGuide: 'Authenticity & Buying Tips',
      methods: 'Recommended Forms',
      dosageRange: 'Standard Daily Dosage',
      howToUse: 'Practical Preparation',
      benefits: 'Traditional Functions',
      cautions: 'Contraindications & Cautions',
      specialHandling: 'Decoction Technique',
      soakTime: 'Soak Time',
      waterRatio: 'Water Ratio',
      simmerTime: 'Simmer Duration',
      vessel: 'Recommended Vessel',
      decoctionSteps: 'Step-by-Step Protocol',
      storageMethod: 'Best Method',
      temp: 'Ideal Temp',
      humidity: 'Humidity',
      shelfLife: 'Shelf Life',
      months: 'months',
      spoilage: 'Signs of Spoilage',
      storageTips: 'Apothecary Storage Tip',
      minutes: 'min',
      shareLink: 'Copy Share Link',
      copied: 'Link Copied',
    },
    formulas: {
      title: '91 Classical Daily Formulas from the Three Bencao Classics',
      subtitle:
        'Time-tested everyday teas, soups, congees, and decoctions assembled from Shennong Bencao Jing, Bencao Gangmu, and Bencao Gangmu Shiyi—with Jun-Chen-Zuo-Shi roles, batch scalers, and brew timers.',
      prepFilter: 'Preparation Type',
      sourceFilter: 'Classical Lineage',
      servings: 'Batch Scaler',
      servingUnit: 'serving(s)',
      estBatchCost: 'Estimated Herb Cost',
      composition: 'Formula Architecture (Jun · Chen · Zuo · Shi)',
      brewingProtocol: 'Decoction & Brewing Instructions',
      waterNeeded: 'Water Volume',
      soakLabel: 'Soak',
      simmerLabel: 'Simmer',
      bestFor: 'Best Suited For',
      avoidIf: 'When to Avoid / Caution',
      frequency: 'Suggested Rhythm',
      timerTitle: 'Interactive Brewing Timer',
      startSoak: 'Start Soak Timer',
      startSimmer: 'Start Simmer Timer',
      pause: 'Pause',
      resetTimer: 'Reset',
      timerDone: 'Step complete! Ready for the next stage.',
      viewFormula: 'Open Formula',
    },
    combiner: {
      title: 'Interactive Herb-to-Formula Matcher',
      subtitle:
        'Select any of the 218 Chinese herbs you have on hand to immediately match 91 classical daily formulas and see which missing herbs complete each prescription.',
      selectedTray: 'Your Selected Herbs',
      clearAll: 'Clear Selection',
      emptyTray: 'Click any herbs below to build your apothecary basket (try Astragalus, Goji Berry, and Jujube, or American Ginseng and Dendrobium).',
      quickPresets: 'Try a sample pantry:',
      preset1: 'Office Desk Pantry (Goji, Chrysanthemum, Astragalus, Jujube)',
      preset2: 'Soup Kitchen (Yam, Poria, Lotus Seed, Gorgon Fruit)',
      preset3: 'Calm Evening (Jujube Seed, Lily Bulb, Poria, Licorice)',
      matchesTitle: 'Matched Classical Formulas',
      fullMatch: '100% Ready to Brew',
      partialMatch: 'Match',
      haveHerbs: 'In your basket',
      missingHerbs: 'Missing to complete',
      searchHerbs: 'Filter 218 herbs to add...',
    },
    guide: {
      title: 'Master Guide: How to Decoct & Store Chinese Medicinal Herbs',
      subtitle:
        'Essential apothecary principles for overseas home brewers—from selecting the right clay pot and mastering First-Decoct vs. Add-Last timing to preventing mold, oxidation, and insect damage.',
      decoctionTitle: 'The 6 Golden Rules of Traditional Decoction (煎药六法)',
      storageTitle: 'Home Herb Preservation by Botanical Type (分类储藏指南)',
      faqTitle: 'Frequently Asked Questions',
    },
    disclaimer: {
      title: 'Educational & Cultural Reference Notice',
      body: 'Bencao Atlas is an educational reference on Traditional Chinese Medicine classics (Shennong Bencao Jing, Bencao Gangmu, and Bencao Gangmu Shiyi), market price benchmarks, and traditional preparation methods. It does not constitute medical advice, diagnosis, or treatment. Always consult a qualified healthcare professional or licensed TCM practitioner before taking herbal formulas, especially if pregnant, nursing, or taking prescription medications (such as blood thinners or blood-pressure drugs). Reference prices reflect typical retail ranges and vary by origin, harvest grade, and supplier.',
    },
    footer: {
      tagline: 'Bridging classical Chinese botanical wisdom with clear modern usability.',
      rights: 'Educational TCM Materia Medica Reference',
    },
  },
  zh: {
    brand: '本草图鉴',
    brandSub: 'Bencao Atlas · 中草药药性价格、煎煮储藏与经典药方查询',
    nav: {
      herbs: '药材图鉴',
      formulas: '经典药方',
      combiner: '药材配伍器',
      guide: '煎药与储藏',
    },
    hero: {
      eyebrow: '中英双语出海本草百科 · 《神农本草经》《本草纲目》《本草纲目拾遗》',
      title: '一站式查询 218 味高频中草药药性、参考价、煎药储藏与 91 首经典日常药方',
      subtitle:
        '全面覆盖国家药食同源核心目录、海外中药房高频药材及《神农本草经》《本草纲目》《本草纲目拾遗》名药，提供四气五味、归经、全球参考价、煎煮储藏指南与智能药材配伍器。',
      searchPlaceholder: '搜索 218 味药材与 91 首药方（如 西洋参、冬虫夏草、铁皮石斛、藏红花、玉屏风、止咳、助眠）...',
      quickFiltersLabel: '常见日常调理场景：',
      stats: {
        herbs: '味高频实用药材',
        formulas: '首经典日用方',
        classics: '部本草经典',
        languages: '中英双语切换',
      },
    },
    quickGoals: [
      { id: 'qi', label: '补气抗疲劳' },
      { id: 'sleep', label: '安神助眠' },
      { id: 'eyes', label: '护眼明目' },
      { id: 'digestion', label: '健脾消食' },
      { id: 'dampness', label: '温和祛湿' },
      { id: 'throat', label: '润肺利咽' },
      { id: 'blood', label: '养血提气色' },
      { id: 'warming', label: '暖胃驱寒' },
      { id: 'food-grade', label: '药食同源' },
    ],
    filters: {
      all: '全部',
      category: '功效分类',
      nature: '四气药性',
      source: '典籍出处',
      decoction: '煎煮方式',
      priceTier: '价格区间',
      fmhOnly: '仅看药食同源',
      reset: '重置筛选',
      showing: '当前显示',
      of: '/',
      herbsUnit: '味药材',
      formulasUnit: '首药方',
      currency: '计价币种',
      weightUnit: '重量单位',
      sortBy: '排序',
      sortDefault: '经典默认',
      sortPriceAsc: '价格：从低到高',
      sortPriceDesc: '价格：从高到低',
      sortName: '拼音 A–Z',
      prevPage: '上一页',
      nextPage: '下一页',
      pageLabel: '第',
    },
    card: {
      priceRef: '参考价',
      dosage: '常用剂量',
      decoction: '煎煮要点',
      storage: '储藏方式',
      viewDetails: '查看详情',
      addToMatcher: '加入配伍',
      inMatcher: '已选配伍',
      usedIn: '首关联药方',
      fmhBadge: '药食同源',
    },
    detail: {
      backToList: '返回药材列表',
      backToFormulas: '返回药方列表',
      classicalExcerpt: '本草典籍原文',
      partUsed: '药用部位',
      nature: '四气药性',
      flavors: '五味',
      meridians: '归经',
      toxicity: '安全性',
      toxicityNone: '无毒（传统本草记载）',
      toxicitySlight: '有小毒 / 须炮制慎用',
      sections: {
        properties: '药性与归经',
        pricing: '参考价格与挑选鉴别',
        usage: '如何使用与用药禁忌',
        decoction: '如何煎药与冲泡',
        storage: '家庭如何储存养护',
        relatedFormulas: '包含该药材的经典日常药方',
      },
      priceCalculator: '克重与参考花费换算器',
      estimatedCost: '预估零售参考花费',
      qualityGuide: '道地挑选与鉴别要点',
      methods: '常见使用方式',
      dosageRange: '常规日用量',
      howToUse: '日常用法说明',
      benefits: '传统功效与适用场景',
      cautions: '禁忌与注意事项',
      specialHandling: '特殊煎法',
      soakTime: '浸泡时长',
      waterRatio: '加水量',
      simmerTime: '煎煮时长',
      vessel: '推荐器具',
      decoctionSteps: '分步煎煮说明',
      storageMethod: '推荐储存方法',
      temp: '适宜温度',
      humidity: '适宜湿度',
      shelfLife: '参考保质期',
      months: '个月',
      spoilage: '变质判断特征',
      storageTips: '家庭养护贴士',
      minutes: '分钟',
      shareLink: '复制分享链接',
      copied: '已复制链接',
    },
    formulas: {
      title: '三大本草经典 · 91 首高频日常药方库',
      subtitle:
        '精选源自《神农本草经》《本草纲目》与《本草纲目拾遗》的 91 首日常茶饮、煲汤、煮粥与温和煎剂，清晰标注君臣佐使配伍、参考花费、剂次换算与煎煮计时器。',
      prepFilter: '剂型/做法',
      sourceFilter: '典籍渊源',
      servings: '份数换算',
      servingUnit: '副 / 份',
      estBatchCost: '本批药材预估参考价',
      composition: '君臣佐使配伍结构',
      brewingProtocol: '规范煎煮与冲泡步骤',
      waterNeeded: '建议加水量',
      soakLabel: '浸泡',
      simmerLabel: '煎煮',
      bestFor: '适宜人群与场景',
      avoidIf: '忌用与慎用提示',
      frequency: '建议饮用频率',
      timerTitle: '煎药浸泡/文火计时器',
      startSoak: '开始浸泡计时',
      startSimmer: '开始煎煮计时',
      pause: '暂停',
      resetTimer: '重置',
      timerDone: '本阶段计时完成，可进行下一步！',
      viewFormula: '查看完整方解',
    },
    combiner: {
      title: '药材智能配伍组方器',
      subtitle:
        '在 218 味常用中草药中勾选家中已有或准备采购的药材，系统即时匹配 91 首经典日常药方，并提示缺少哪几味即可凑齐整方。',
      selectedTray: '已选药材篮',
      clearAll: '清空全部',
      emptyTray: '点击下方任意药材开始配伍（试试：黄芪 + 红枣 + 枸杞，或 西洋参 + 铁皮石斛）。',
      quickPresets: '一键试玩常见家庭组合：',
      preset1: '办公护眼补气篮（枸杞、菊花、黄芪、大枣）',
      preset2: '广式祛湿煲汤篮（山药、茯苓、莲子、芡实）',
      preset3: '宁心助眠夜茶篮（酸枣仁、百合、茯苓、甘草）',
      matchesTitle: '匹配到的经典药方',
      fullMatch: '100% 药材齐备 · 即可煎煮',
      partialMatch: '匹配度',
      haveHerbs: '已有药材',
      missingHerbs: '尚缺药材（点击可查价与用法）',
      searchHerbs: '在 218 味药材中快速筛选...',
    },
    guide: {
      title: '中药煎煮与家庭储藏完全指南',
      subtitle:
        '面向海内外用户的实用本草操作手册：从砂锅器具选择、文武火候、先煎后下包煎烊化，到不同质地药材如何防潮、防走油与防虫蛀。',
      decoctionTitle: '传统中药煎煮六大黄金法则',
      storageTitle: '按药材质地分类的家庭储藏指南',
      faqTitle: '常见问题解答（FAQ）',
    },
    disclaimer: {
      title: '免责声明与健康提示',
      body: '本草图鉴（Bencao Atlas）旨在提供《神农本草经》《本草纲目》《本草纲目拾遗》等传统中医药文化科普、参考价格区间与常规煎煮储藏知识，不构成任何医疗诊断或个体化处方建议。若存在基础疾病、孕期/哺乳期、或正在服用抗凝药（如华法林、阿司匹林）与降压/降糖等处方药，请在服用任何中药材前咨询执业医师或中医师。参考价格因产地、年份、炮制工艺及海内外渠道存在合理浮动。',
    },
    footer: {
      tagline: '以现代清晰交互，连接千年中华本草智慧与全球养生爱好者。',
      rights: '中英双语中医药材科普与经典药方参考平台',
    },
  },
} as const;

export const CATEGORY_LABELS: Record<HerbCategory, { en: string; zh: string }> = {
  'qi-tonic': { en: 'Qi Tonics', zh: '补气药' },
  'blood-tonic': { en: 'Blood Tonics', zh: '补血药' },
  'yin-tonic': { en: 'Yin & Fluid Tonics', zh: '滋阴润燥药' },
  'yang-tonic': { en: 'Yang & Bone Tonics', zh: '温阳强筋药' },
  'heat-clearing': { en: 'Heat-Clearing', zh: '清热解毒药' },
  'exterior-releasing': { en: 'Exterior-Releasing', zh: '解表散邪药' },
  'dampness-draining': { en: 'Dampness-Draining', zh: '利水渗湿药' },
  'qi-blood-regulating': { en: 'Qi & Blood Moving', zh: '理气活血药' },
  'spirit-calming': { en: 'Spirit-Calming', zh: '安神息风药' },
  digestive: { en: 'Digestive', zh: '消食导滞药' },
};

export const NATURE_LABELS: Record<HerbNature, { en: string; zh: string }> = {
  cold: { en: 'Cold', zh: '寒' },
  cool: { en: 'Cool', zh: '凉 / 微寒' },
  neutral: { en: 'Neutral', zh: '平' },
  warm: { en: 'Warm', zh: '温' },
  hot: { en: 'Hot', zh: '热 / 大热' },
};

export const FLAVOR_LABELS: Record<HerbFlavor, { en: string; zh: string }> = {
  sweet: { en: 'Sweet', zh: '甘' },
  bitter: { en: 'Bitter', zh: '苦' },
  pungent: { en: 'Pungent', zh: '辛' },
  sour: { en: 'Sour', zh: '酸' },
  salty: { en: 'Salty', zh: '咸' },
  bland: { en: 'Bland', zh: '淡' },
};

export const MERIDIAN_LABELS: Record<Meridian, { en: string; zh: string }> = {
  lung: { en: 'Lung', zh: '肺经' },
  spleen: { en: 'Spleen', zh: '脾经' },
  stomach: { en: 'Stomach', zh: '胃经' },
  heart: { en: 'Heart', zh: '心经' },
  liver: { en: 'Liver', zh: '肝经' },
  kidney: { en: 'Kidney', zh: '肾经' },
  gallbladder: { en: 'Gallbladder', zh: '胆经' },
  'large-intestine': { en: 'Large Intestine', zh: '大肠经' },
  'small-intestine': { en: 'Small Intestine', zh: '小肠经' },
  bladder: { en: 'Bladder', zh: '膀胱经' },
  pericardium: { en: 'Pericardium', zh: '心包经' },
};

export const SOURCE_LABELS: Record<ClassicSource, { en: string; zh: string }> = {
  shennong: { en: 'Shennong Bencao Jing', zh: '《神农本草经》' },
  gangmu: { en: 'Bencao Gangmu', zh: '《本草纲目》' },
  shiyi: { en: 'Bencao Gangmu Shiyi', zh: '《本草纲目拾遗》' },
  both: { en: 'Shennong & Bencao Gangmu', zh: '《神农本草经》·《本草纲目》' },
};

export const GRADE_LABELS: Record<ClassicGrade, { en: string; zh: string }> = {
  superior: { en: 'Superior Grade', zh: '上品' },
  middle: { en: 'Middle Grade', zh: '中品' },
  lower: { en: 'Lower Grade', zh: '下品' },
  'gangmu-entry': { en: 'Gangmu Classic', zh: '纲目名药' },
  'shiyi-entry': { en: 'Shiyi Addition', zh: '拾遗增补' },
};

export const PRICE_TIER_LABELS: Record<PriceTier, { en: string; zh: string }> = {
  budget: { en: '$ Everyday ($1–15 / 100g)', zh: '$ 亲民常备' },
  moderate: { en: '$$ Mid-Range ($15–35 / 100g)', zh: '$$ 经典道地' },
  premium: { en: '$$$ Specialty ($35–65 / 100g)', zh: '$$$ 精品名贵' },
  rare: { en: '$$$$ Precious ($65+ / 100g)', zh: '$$$$ 珍稀滋补' },
};

export const USAGE_METHOD_LABELS: Record<UsageMethod, { en: string; zh: string }> = {
  decoction: { en: 'Herbal Decoction', zh: '传统煎服' },
  tea: { en: 'Steeped Tea', zh: '代茶冲泡' },
  soup: { en: 'Medicinal Soup', zh: '药膳煲汤' },
  congee: { en: 'Wellness Congee', zh: '养生煮粥' },
  powder: { en: 'Fine Powder', zh: '研末冲服' },
  tincture: { en: 'Herbal Infusion / Wine', zh: '药酒浸泡' },
  topical: { en: 'External / Foot Soak', zh: '外敷 / 泡脚' },
};

export const DECOCTION_SPECIAL_LABELS: Record<DecoctionSpecial, { en: string; zh: string }> = {
  standard: { en: 'Standard Simmer', zh: '常规同煎' },
  'decoct-first': { en: 'Decoct First', zh: '先煎' },
  'add-last': { en: 'Add Last (3–10m)', zh: '后下' },
  'wrap-decoct': { en: 'Wrap in Gauze', zh: '包煎' },
  'simmer-separate': { en: 'Simmer Separately', zh: '另煎' },
  dissolve: { en: 'Melt / Dissolve', zh: '烊化' },
  steep: { en: 'Steep / Stir Powder', zh: '冲服 / 泡服' },
};

export const PREP_TYPE_LABELS: Record<FormulaPrepType, { en: string; zh: string }> = {
  tea: { en: 'Herbal Tea', zh: '代茶饮' },
  decoction: { en: 'Classic Decoction', zh: '经典汤剂' },
  soup: { en: 'Medicinal Soup', zh: '药膳煲汤' },
  congee: { en: 'Wellness Congee', zh: '养生粥方' },
};

export const ROLE_LABELS: Record<IngredientRole, { en: string; zh: string }> = {
  jun: { en: 'Monarch (Jun)', zh: '君药' },
  chen: { en: 'Minister (Chen)', zh: '臣药' },
  zuo: { en: 'Assistant (Zuo)', zh: '佐药' },
  shi: { en: 'Envoy (Shi)', zh: '使药' },
};

export const MASTER_DECOCTION_RULES = [
  {
    step: '01',
    title: { en: 'Choose the Right Vessel', zh: '选对煎药器具' },
    desc: {
      en: 'Use unglazed/glazed clay pots (Sha Guo), borosilicate glass, porcelain, or food-grade 304 stainless steel. Avoid cast-iron, copper, or aluminum pots, which react with tannins and organic acids in herbs like Hawthorn, Schisandra, and Peony.',
      zh: '首选砂锅、瓦罐、高硼硅玻璃壶或陶瓷锅，次选304食品级不锈钢锅。切忌使用铁锅、铜锅、铝锅，以免金属离子与山楂、五味子、白芍中的鞣质和有机酸发生反应，降低药效甚至产生不适。',
    },
  },
  {
    step: '02',
    title: { en: 'Rinse Briefly & Soak in Cool Water', zh: '轻淘洗 + 冷水充分浸泡' },
    desc: {
      en: 'Never wash herbs aggressively or soak in boiling water first (heat coagulates surface proteins and locks actives inside). Rinse once for 5 seconds, then soak in room-temperature water 20–30 minutes until herbs plump up.',
      zh: '切忌用力反复搓洗或直接用沸水泡（高温会使表面蛋白质凝固反而不易出汁）。快速冲去浮尘后，以常温冷水高出药面2–3厘米浸泡20–30分钟（种子根块可泡40–60分钟）。',
    },
  },
  {
    step: '03',
    title: { en: 'Master High Flame → Gentle Simmer', zh: '先武火煮沸，后文火慢煎' },
    desc: {
      en: 'Bring to a rolling boil on high heat ("Wu Huo"), then immediately turn down to a quiet, barely bubbling simmer ("Wen Huo"). Exterior-releasing/aromatic herbs simmer 15–20 min; everyday tonics simmer 25–35 min.',
      zh: '大火（武火）烧开后立即转小火（文火）保持微沸。解表发散或芳香类药（桂枝、薄荷、菊花）煎15–20分钟即可；补益根茎类（黄芪、熟地、党参）文火煎25–35分钟。',
    },
  },
  {
    step: '04',
    title: { en: 'Respect Special Timing Rules', zh: '恪守先煎、后下、另煎、冲服' },
    desc: {
      en: 'Add-Last (Hou Xia): drop Mint, Chrysanthemum, Cassia Bark, and Gastrodia in the final 3–15 min. Simmer Separately (Ling Jian): Ginseng. Stir Powder (Chong Fu): raw Notoginseng (San Qi) powder goes into warm strained broth, never boiling pots.',
      zh: '后下：薄荷、肉桂、菊花、天麻等含挥发油或怕高温成分，须在出锅前3–15分钟投入；另煎：人参贵重单炖防药渣吸附；冲服：生三七粉用40°C以下温药液直接冲服。',
    },
  },
  {
    step: '05',
    title: { en: 'Double-Decoction & Blending', zh: '一剂两煎，合并均分温服' },
    desc: {
      en: 'For classical decoctions, strain the first brew, add ~60% fresh warm water for a second 20-minute simmer, then mix both broths together and divide into 2 equal servings (morning & evening) so strength stays consistent.',
      zh: '传统汤剂建议煎两次：头煎滤出后，再加约六成温水复煎20分钟；将头煎与二煎药液混合均匀后再分早晚两次温服，确保每次有效浓度均衡。',
    },
  },
  {
    step: '06',
    title: { en: 'Best Timing & Dietary Harmony', zh: '服药时机与饮食搭配' },
    desc: {
      en: 'Take gentle tonics 30–60 min before meals; take digestive or bitter cooling herbs 30 min after meals; take sleep brews 1 hour before bed. Avoid icy water, strong black tea, and greasy raw food within 1 hour of drinking.',
      zh: '补益类宜饭前温服；消食或偏寒凉药物宜饭后半小时温服；安神助眠类宜睡前1小时温服。服药前后1小时内少饮浓茶、咖啡及冰饮生冷。',
    },
  },
];

export const MASTER_STORAGE_GUIDES = [
  {
    group: { en: 'Sugary & Oily Roots / Berries', zh: '含糖与含油类（极易走油生虫）' },
    examples: { en: 'Goji Berry, Angelica, Prepared Rehmannia, Codonopsis, Jujube Seed, Ophiopogon, Solomon’s Seal', zh: '枸杞子、当归、熟地黄、党参、酸枣仁、麦冬、玉竹、红枣' },
    rule: {
      en: 'Refrigerate (2–8°C / 36–46°F) inside airtight glass jars or double zip-seal bags. High sugar and seed oils darken ("Zou You"), turn rancid, and attract moths rapidly above 20°C.',
      zh: '强烈建议密封后置冰箱冷藏室（2–8°C）保存！室温高于20°C极易泛油变黑（走油）、结块发黏或滋生药虫。按月分装小袋可减少开关带入水汽。',
    },
  },
  {
    group: { en: 'Aromatic Flowers, Leaves & Spices', zh: '花叶与芳香挥发油类（怕光怕散味）' },
    examples: { en: 'Chrysanthemum, Honeysuckle, Rose Bud, Chinese Mint, Cinnamon Twig, Cassia Bark, Chuanxiong', zh: '菊花、金银花、玫瑰花、薄荷、桂枝、肉桂、川芎' },
    rule: {
      en: 'Store in opaque metal tins or dark amber glass jars away from sunlight and heat. Never store in clear jars on sunny countertops—UV light fades petals and evaporates essential oils within weeks.',
      zh: '务必装入不透明铁罐或深色避光密封罐，远离窗台阳光与灶台热源；花茶类尽量购买当年新货并在12个月内饮完。',
    },
  },
  {
    group: { en: 'Starchy Grains, Seeds & Bulbs', zh: '淀粉种子与鳞茎类（重点防虫防霉）' },
    examples: { en: 'Chinese Yam, Lotus Seed, Gorgon Fruit, Job’s Tears, Lily Bulb, Kudzu Root, Astragalus', zh: '山药、莲子、芡实、薏苡仁、百合、葛根、黄芪' },
    rule: {
      en: 'Transfer out of paper/thin plastic bags into rigid airtight jars with a food-grade silica packet. Inspect once a month in humid summers; freeze for 48 hours if you want to sterilize pantry eggs upon purchase.',
      zh: '买回后立刻脱离普通塑料袋，转入硬质密封玻璃罐并放食品级干燥剂；梅雨季建议冷藏。若刚买散装干货担心带虫卵，可密封冷冻48小时后再转干燥常温存放。',
    },
  },
  {
    group: { en: 'Aged Peels, Fungi & Woody Barks', zh: '陈皮、菌核与树皮类（耐存或越陈越香）' },
    examples: { en: 'Aged Tangerine Peel (Chen Pi), Poria Cocos, Eucommia Bark, Licorice Root, Dan Shen', zh: '陈皮、茯苓、杜仲、甘草、丹参' },
    rule: {
      en: 'Keep dry (<55% RH) and well-ventilated/sealed away from kitchen grease odors. Authentic Chen Pi improves over decades—briefly air-sun on crisp dry autumn days once a year if humidity rises.',
      zh: '质地稳定不易生虫，核心是防潮防异味。新会陈皮用铁罐或陶罐密封于干燥高处，每年干燥晴天可短时翻晒防霉，越陈越香。',
    },
  },
];

export const SEO_FAQS = [
  {
    q: {
      en: 'How should I decoct Chinese medicinal herbs at home if I don’t own a clay pot?',
      zh: '家里没有传统砂锅，可以用什么锅煎中药？',
    },
    a: {
      en: 'A borosilicate glass kettle, glazed ceramic saucepan, or 304 food-grade stainless steel pot works safely. Avoid cast-iron, copper, and aluminum cookware because metal ions react with herbal tannins and organic acids.',
      zh: '可以使用高硼硅玻璃养生壶、陶瓷锅、搪瓷锅（无掉瓷）或食品级304不锈钢锅。切忌使用铁锅、铝锅和铜锅，以免与药材中的鞣质、有机酸发生化学反应。',
    },
  },
  {
    q: {
      en: 'Why do some herbs say "Add Last" (Hou Xia) or "Simmer Separately" (Ling Jian)?',
      zh: '为什么薄荷、肉桂、菊花要“后下”，而人参要“另煎”？',
    },
    a: {
      en: 'Aromatic herbs like Mint, Chrysanthemum, and Cassia Bark rely on volatile essential oils that evaporate if boiled for 30 minutes, so they are added in the final 3–10 minutes. Precious Asian Ginseng is simmered separately so bulky root fibers of other herbs do not absorb its saponins.',
      zh: '薄荷、肉桂、菊花、天麻的有效成分多为易挥发芳香油或不耐高温物质，久煎会大幅降效，因此需在出锅前3–15分钟“后下”；人参价格昂贵，单独慢炖“另煎”可避免有效皂苷被其他药渣吸附浪费。',
    },
  },
  {
    q: {
      en: 'How do Shennong Bencao Jing and Bencao Gangmu differ?',
      zh: '《神农本草经》和《本草纲目》有什么区别？',
    },
    a: {
      en: 'Shennong Bencao Jing (Han Dynasty, ~200 CE) is the earliest surviving Chinese materia medica, classifying 365 substances into Superior (daily tonic/longevity), Middle (balanced therapeutic), and Lower (targeted/strong) grades. Bencao Gangmu (1596 CE) by Li Shizhen is the monumental Ming-era encyclopedia expanding to 1,892 entries and over 11,000 practical formulas.',
      zh: '《神农本草经》成书于汉代，是现存最早的中药学经典，收药365种并首创“上、中、下三品”分类，上品多为平和养生延年之药；《本草纲目》由明代李时珍编撰，集大成收录1892味药材与11000余首附方，详述炮制、性味与日常应用。',
    },
  },
  {
    q: {
      en: 'Can I combine everyday herbs safely if I take Western medications?',
      zh: '正在服用西药时，可以同时喝中药茶或经典药方吗？',
    },
    a: {
      en: 'Always check for herb–drug interactions with your physician or pharmacist first. For example, blood-moving herbs like Dan Shen, San Qi, and Angelica Sinensis may interact with anticoagulants (warfarin, aspirin), and high-dose Licorice can raise blood pressure.',
      zh: '若正在服用处方西药，务必先咨询医生或药师。例如丹参、三七、当归等活血药材可能与华法林、阿司匹林等抗凝药叠加出血风险；长期大量服甘草可能影响血压与血钾水平。',
    },
  },
];

export function tText(item: { en: string; zh: string }, lang: Lang): string {
  return lang === 'zh' ? item.zh : item.en;
}
