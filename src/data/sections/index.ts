import type { SectionData } from '../types';
import { CHEM_SECTIONS } from './chem';
import { CORE_SECTIONS } from './core';

export const SECTIONS: SectionData[] = [...CHEM_SECTIONS, ...CORE_SECTIONS];

export function sectionBySlug(slug: string): SectionData | undefined {
  return SECTIONS.find((s) => s.slug === slug);
}

/** Разделы, для которых обязательны отдельные QR-коды. */
export const QR_SECTIONS = [
  'organic', 'inorganic', 'biochemistry', 'analytical', 'polymers', 'minerals',
  'redox', 'electrochemistry', 'ecology', 'everyday', 'solubility', 'acids',
  'physical', 'history', 'geochemistry',
].filter((s) => SECTIONS.some((x) => x.slug === s));
