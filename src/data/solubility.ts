/** Растворимость солей и оснований в воде (учебная таблица, 20 °C). */

export type Sol = 's' | 'i' | 'sl' | 'd';

export const CATIONS = [
  'H⁺', 'K⁺', 'Na⁺', 'NH₄⁺', 'Ba²⁺', 'Ca²⁺', 'Mg²⁺', 'Al³⁺',
  'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'Cu²⁺', 'Ag⁺', 'Pb²⁺',
];

export const ANIONS = [
  'OH⁻', 'Cl⁻', 'Br⁻', 'I⁻', 'SO₄²⁻', 'CO₃²⁻', 'PO₄³⁻', 'NO₃⁻', 'S²⁻', 'SiO₃²⁻',
];

const ALKALI = ['K⁺', 'Na⁺', 'NH₄⁺', 'H⁺'];

export function solubility(c: string, a: string): Sol {
  if (a === 'NO₃⁻') return 's';
  if (ALKALI.includes(c)) return 's';

  if (a === 'Cl⁻' || a === 'Br⁻' || a === 'I⁻') {
    if (c === 'Ag⁺' || c === 'Pb²⁺') return 'i';
    return 's';
  }
  if (a === 'SO₄²⁻') {
    if (c === 'Ba²⁺' || c === 'Pb²⁺') return 'i';
    if (c === 'Ca²⁺' || c === 'Ag⁺') return 'sl';
    return 's';
  }
  if (a === 'OH⁻') {
    if (c === 'Ba²⁺') return 's';
    if (c === 'Ca²⁺') return 'sl';
    return 'i';
  }
  if (a === 'CO₃²⁻' || a === 'PO₄³⁻' || a === 'SiO₃²⁻') return 'i';
  if (a === 'S²⁻') {
    if (c === 'Ca²⁺' || c === 'Ba²⁺' || c === 'Mg²⁺') return 's';
    return 'i';
  }
  return 's';
}

const COLORS: Record<string, string> = {
  'Cu²⁺|OH⁻': '#4aa3df',
  'Fe²⁺|OH⁻': '#5d8f4e',
  'Fe³⁺|OH⁻': '#a35a2a',
  'Al³⁺|OH⁻': '#f2f5f8',
  'Zn²⁺|OH⁻': '#f4f6f8',
  'Mg²⁺|OH⁻': '#ffffff',
  'Pb²⁺|OH⁻': '#f7f7f2',
  'Ag⁺|Cl⁻': '#ffffff',
  'Ag⁺|Br⁻': '#f5edd2',
  'Ag⁺|I⁻': '#f2d34a',
  'Pb²⁺|I⁻': '#f5d23c',
  'Pb²⁺|Cl⁻': '#ffffff',
  'Ba²⁺|SO₄²⁻': '#ffffff',
  'Pb²⁺|SO₄²⁻': '#ffffff',
  'Ca²⁺|CO₃²⁻': '#ffffff',
  'Ba²⁺|CO₃²⁻': '#ffffff',
  'Cu²⁺|CO₃²⁻': '#5fa88a',
  'Cu²⁺|S²⁻': '#1c1c1c',
  'Fe²⁺|S²⁻': '#232323',
  'Zn²⁺|S²⁻': '#f2f4f5',
  'Ag⁺|S²⁻': '#141414',
  'Pb²⁺|S²⁻': '#191919',
};

export function precipitateColor(c: string, a: string): string {
  return COLORS[`${c}|${a}`] ?? '#eef2f7';
}

/** Формулы осадков для отображения. */
const FORMULA: Record<string, string> = {
  'Cu²⁺|OH⁻': 'Cu(OH)₂',
  'Fe²⁺|OH⁻': 'Fe(OH)₂',
  'Fe³⁺|OH⁻': 'Fe(OH)₃',
  'Al³⁺|OH⁻': 'Al(OH)₃',
  'Zn²⁺|OH⁻': 'Zn(OH)₂',
  'Mg²⁺|OH⁻': 'Mg(OH)₂',
  'Pb²⁺|OH⁻': 'Pb(OH)₂',
  'Ag⁺|Cl⁻': 'AgCl',
  'Ag⁺|Br⁻': 'AgBr',
  'Ag⁺|I⁻': 'AgI',
  'Pb²⁺|I⁻': 'PbI₂',
  'Pb²⁺|Cl⁻': 'PbCl₂',
  'Ba²⁺|SO₄²⁻': 'BaSO₄',
  'Pb²⁺|SO₄²⁻': 'PbSO₄',
  'Ca²⁺|CO₃²⁻': 'CaCO₃',
  'Ba²⁺|CO₃²⁻': 'BaCO₃',
  'Cu²⁺|CO₃²⁻': 'CuCO₃',
  'Cu²⁺|S²⁻': 'CuS',
  'Fe²⁺|S²⁻': 'FeS',
  'Zn²⁺|S²⁻': 'ZnS',
  'Ag⁺|S²⁻': 'Ag₂S',
  'Pb²⁺|S²⁻': 'PbS',
  'Ag⁺|PO₄³⁻': 'Ag₃PO₄',
  'Ca²⁺|PO₄³⁻': 'Ca₃(PO₄)₂',
  'Ba²⁺|PO₄³⁻': 'Ba₃(PO₄)₂',
};

export function precipitateFormula(c: string, a: string): string {
  return FORMULA[`${c}|${a}`] ?? '—';
}

/** Ряд активности металлов (Бекетов). */
export const ACTIVITY: { sym: string; note: string }[] = [
  { sym: 'Li', note: 'сумен белсенді әрекеттеседі' },
  { sym: 'K', note: 'сумен белсенді әрекеттеседі' },
  { sym: 'Ba', note: 'сумен әрекеттеседі' },
  { sym: 'Ca', note: 'сумен әрекеттеседі' },
  { sym: 'Na', note: 'сумен белсенді әрекеттеседі' },
  { sym: 'Mg', note: 'қыздырғанда сумен' },
  { sym: 'Al', note: 'оксид қабықшасын қорғайды' },
  { sym: 'Zn', note: 'қышқылдармен' },
  { sym: 'Fe', note: 'сұйылтылған қышқылдармен' },
  { sym: 'Ni', note: 'қышқылдармен баяу' },
  { sym: 'Sn', note: 'қышқылдармен баяу' },
  { sym: 'Pb', note: 'қышқылдармен баяу' },
  { sym: 'H', note: 'сутек — салыстыру нүктесі' },
  { sym: 'Cu', note: 'қышқылдармен әрекеттеспейді' },
  { sym: 'Ag', note: 'тек тотықтырғыш қышқылдармен' },
  { sym: 'Au', note: 'тек «патша сұйығымен»' },
];
