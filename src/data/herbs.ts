import { HERBS_PART_1 } from './herbsPart1';
import { HERBS_PART_2 } from './herbsPart2';
import { HERBS_PART_3 } from './herbsPart3';
import { HERBS_PART_4 } from './herbsPart4';
import { HERBS_PART_5 } from './herbsPart5';
import { HERBS_PART_6 } from './herbsPart6';
import type { Herb } from '../types/tcm';

// Official National Food-Medicine Homology (药食同源) IDs present in Parts 1 & 2
const FMH_BASE_IDS = new Set([
  'ren-shen',
  'huang-qi',
  'dang-gui',
  'gou-qi-zi',
  'gan-cao',
  'da-zao',
  'fu-ling',
  'dang-shen',
  'shan-yao',
  'sheng-jiang',
  'chen-pi',
  'ju-hua',
  'jin-yin-hua',
  'bo-he',
  'suan-zao-ren',
  'lian-zi',
  'bai-he',
  'yi-yi-ren',
  'qian-shi',
  'tian-ma',
  'du-zhong',
  'rou-gui',
  'jue-ming-zi',
  'shan-zha',
  'ge-gen',
  'mei-gui-hua',
  'luo-han-guo',
  'yu-zhu',
]);

const baseHerbs: Herb[] = [...HERBS_PART_1, ...HERBS_PART_2].map((h) => {
  const isFmh = FMH_BASE_IDS.has(h.id);
  return {
    ...h,
    foodMedicineHomology: isFmh,
    tags: isFmh && !h.tags.includes('food-grade') ? [...h.tags, 'food-grade'] : h.tags,
  };
});

export const HERBS: Herb[] = [
  ...baseHerbs,
  ...HERBS_PART_3,
  ...HERBS_PART_4,
  ...HERBS_PART_5,
  ...HERBS_PART_6,
];

export const HERB_BY_ID: Record<string, Herb> = Object.fromEntries(
  HERBS.map((herb) => [herb.id, herb])
);
