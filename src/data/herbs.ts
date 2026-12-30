import { HERBS_PART_1 } from './herbsPart1';
import { HERBS_PART_2 } from './herbsPart2';
import type { Herb } from '../types/tcm';

export const HERBS: Herb[] = [...HERBS_PART_1, ...HERBS_PART_2];

export const HERB_BY_ID: Record<string, Herb> = Object.fromEntries(
  HERBS.map((herb) => [herb.id, herb])
);
