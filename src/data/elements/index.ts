import type { ElementData } from '../types';
import { PART_1 } from './part1';
import { PART_2 } from './part2';
import { PART_3 } from './part3';
import { PART_4 } from './part4';
import { PART_5 } from './part5';
import { PART_6 } from './part6';

/** Все 118 элементов в порядке атомного номера. */
export const ELEMENTS: ElementData[] = [
  ...PART_1,
  ...PART_2,
  ...PART_3,
  ...PART_4,
  ...PART_5,
  ...PART_6,
].sort((a, b) => a.z - b.z);

export const BY_SYMBOL = new Map<string, ElementData>(ELEMENTS.map((e) => [e.symbol.toLowerCase(), e]));
export const BY_Z = new Map<number, ElementData>(ELEMENTS.map((e) => [e.z, e]));

export function getElement(id: string | number | undefined): ElementData | undefined {
  if (id === undefined) return undefined;
  if (typeof id === 'number') return BY_Z.get(id);
  const raw = id.trim();
  if (/^\d+$/.test(raw)) return BY_Z.get(Number(raw));
  return BY_SYMBOL.get(raw.toLowerCase());
}

/** Лантаноиды и актиноиды вынесены в два дополнительных ряда. */
export const LANTHANIDES = ELEMENTS.filter((e) => e.category === 'lanthanide');
export const ACTINIDES = ELEMENTS.filter((e) => e.category === 'actinide');

/** Позиция ячейки в сетке 18 × 10 (7 периодов + 2 ряда f-блока). */
export function cellPosition(e: ElementData): { col: number; row: number } {
  if (e.category === 'lanthanide') return { col: e.z - 57 + 3, row: 9 };
  if (e.category === 'actinide') return { col: e.z - 89 + 3, row: 10 };
  return { col: e.group, row: e.period };
}

export const TOTAL_ELEMENTS = ELEMENTS.length;
