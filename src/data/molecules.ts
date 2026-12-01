import type { MoleculeData } from './types';

/**
 * Библиотека молекул. Координаты заданы в ангстремах в приближённой
 * геометрии (VSEPR / экспериментальные углы), связи — индексами атомов.
 * Модель учебная: длины связей округлены.
 */

const A = (el: string, x: number, y: number, z: number) => ({ el, x, y, z });

export const MOLECULES: MoleculeData[] = [
  {
    id: 'h2o',
    formula: 'H₂O',
    name: { ru: 'Вода', kk: 'Су', en: 'Water' },
    kind: 'inorganic',
    note: {
      ru: 'Угол H–O–H ≈ 104,5° — следствие двух неподелённых пар кислорода.',
      kk: 'H–O–H бұрышы ≈ 104,5° — оттегінің екі жалқы жұбының салдары.',
      en: 'The H–O–H angle is ≈ 104.5°, set by the two lone pairs on oxygen.',
    },
    atoms: [A('O', 0, 0.12, 0), A('H', 0.757, -0.48, 0), A('H', -0.757, -0.48, 0)],
    bonds: [[0, 1], [0, 2]],
  },
  {
    id: 'co2',
    formula: 'CO₂',
    name: { ru: 'Углекислый газ', kk: 'Көмірқышқыл газы', en: 'Carbon dioxide' },
    kind: 'inorganic',
    note: {
      ru: 'Линейная молекула: два полярных связи C=O гасят друг друга, поэтому молекула неполярна.',
      kk: 'Сызықты молекула: екі полярлы C=O байланысы бірін-бірі өтейтіндіктен, молекула полярсыз.',
      en: 'A linear molecule: the two polar C=O bonds cancel, so the molecule is nonpolar.',
    },
    atoms: [A('C', 0, 0, 0), A('O', 1.16, 0, 0), A('O', -1.16, 0, 0)],
    bonds: [[0, 1], [0, 2]],
  },
  {
    id: 'ch4',
    formula: 'CH₄',
    name: { ru: 'Метан', kk: 'Метан', en: 'Methane' },
    kind: 'organic',
    note: {
      ru: 'Правильный тетраэдр, угол H–C–H 109,5°, все связи σ.',
      kk: 'Дұрыс тетраэдр, H–C–H бұрышы 109,5°, барлық байланыс σ.',
      en: 'A regular tetrahedron, H–C–H angle 109.5°, all σ bonds.',
    },
    atoms: [A('C', 0, 0, 0), A('H', 0.63, 0.63, 0.63), A('H', -0.63, -0.63, 0.63), A('H', -0.63, 0.63, -0.63), A('H', 0.63, -0.63, -0.63)],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4]],
  },
  {
    id: 'nh3',
    formula: 'NH₃',
    name: { ru: 'Аммиак', kk: 'Аммиак', en: 'Ammonia' },
    kind: 'inorganic',
    note: {
      ru: 'Тригональная пирамида, угол 107°; неподелённая пара азота даёт основность.',
      kk: 'Үшбұрышты пирамида, бұрыш 107°; азоттың жалқы жұбы негізділік береді.',
      en: 'Trigonal pyramid, 107° angle; the nitrogen lone pair makes it a base.',
    },
    atoms: [A('N', 0, 0.2, 0), A('H', 0.94, -0.3, 0), A('H', -0.47, -0.3, 0.81), A('H', -0.47, -0.3, -0.81)],
    bonds: [[0, 1], [0, 2], [0, 3]],
  },
  {
    id: 'hcl',
    formula: 'HCl',
    name: { ru: 'Хлороводород', kk: 'Хлорсутек', en: 'Hydrogen chloride' },
    kind: 'inorganic',
    note: {
      ru: 'Полярная σ-связь; в воде полностью ионизируется с образованием H₃O⁺ и Cl⁻.',
      kk: 'Полярлы σ-байланыс; суда толық иондалып H₃O⁺ және Cl⁻ түзеді.',
      en: 'A polar σ bond; in water it ionises completely to H₃O⁺ and Cl⁻.',
    },
    atoms: [A('Cl', 0, 0, 0), A('H', 1.27, 0, 0)],
    bonds: [[0, 1]],
  },
  {
    id: 'h2so4',
    formula: 'H₂SO₄',
    name: { ru: 'Серная кислота', kk: 'Күкірт қышқылы', en: 'Sulfuric acid' },
    kind: 'inorganic',
    note: {
      ru: 'Тетраэдрический атом серы, две группы S=O и две S–OH; сильная двухосновная кислота.',
      kk: 'Күкірттің тетраэдрлік атомы, екі S=O және екі S–OH тобы; күшті екі негізді қышқыл.',
      en: 'Tetrahedral sulfur with two S=O and two S–OH groups; a strong diprotic acid.',
    },
    atoms: [
      A('S', 0, 0, 0),
      A('O', 1.42, 0, 0), A('O', -0.71, 1.23, 0),
      A('O', -0.5, -0.75, 1.05), A('O', -0.5, -0.75, -1.05),
      A('H', -0.75, -1.5, 1.2), A('H', -0.75, -1.5, -1.2),
    ],
    bonds: [[0, 1], [0, 2], [0, 3], [0, 4], [3, 5], [4, 6]],
  },
  {
    id: 'nacl',
    formula: 'NaCl',
    name: { ru: 'Хлорид натрия', kk: 'Натрий хлориді', en: 'Sodium chloride' },
    kind: 'crystal',
    note: {
      ru: 'Ионная пара в узле решётки: расстояние Na–Cl ≈ 2,82 Å.',
      kk: 'Тор түйініндегі иондық жұп: Na–Cl қашықтығы ≈ 2,82 Å.',
      en: 'An ion pair in the lattice: the Na–Cl distance is ≈ 2.82 Å.',
    },
    atoms: [A('Na', -1.41, 0, 0), A('Cl', 1.41, 0, 0)],
    bonds: [],
  },
  {
    id: 'c6h6',
    formula: 'C₆H₆',
    name: { ru: 'Бензол', kk: 'Бензол', en: 'Benzene' },
    kind: 'organic',
    note: {
      ru: 'Плоское кольцо, все C–C связи 1,40 Å — делокализованная π-система.',
      kk: 'Жазық сақина, барлық C–C байланысы 1,40 Å — делокализацияланған π-жүйе.',
      en: 'A planar ring with all C–C bonds at 1.40 Å — a delocalised π system.',
    },
    atoms: [
      ...Array.from({ length: 6 }, (_, i) => A('C', Math.cos((i * Math.PI) / 3) * 1.4, Math.sin((i * Math.PI) / 3) * 1.4, 0)),
      ...Array.from({ length: 6 }, (_, i) => A('H', Math.cos((i * Math.PI) / 3) * 2.48, Math.sin((i * Math.PI) / 3) * 2.48, 0)),
    ],
    bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11]],
  },
  {
    id: 'o2',
    formula: 'O₂',
    name: { ru: 'Кислород', kk: 'Оттегі', en: 'Oxygen' },
    kind: 'inorganic',
    note: {
      ru: 'Двойная связь O=O, длина 1,21 Å; молекула парамагнитна из-за двух неспаренных электронов.',
      kk: 'Қос байланыс O=O, ұзындығы 1,21 Å; екі жұпталмаған электронға байланысты парамагнитті.',
      en: 'An O=O double bond of 1.21 Å; paramagnetic due to two unpaired electrons.',
    },
    atoms: [A('O', -0.605, 0, 0), A('O', 0.605, 0, 0)],
    bonds: [[0, 1]],
  },
  {
    id: 'n2',
    formula: 'N₂',
    name: { ru: 'Азот', kk: 'Азот', en: 'Nitrogen' },
    kind: 'inorganic',
    note: {
      ru: 'Тройная связь N≡N (1,10 Å) — одна из самых прочных, 941 кДж/моль.',
      kk: 'Үш еселі N≡N байланысы (1,10 Å) — ең беріктердің бірі, 941 кДж/моль.',
      en: 'A triple N≡N bond (1.10 Å) — among the strongest, 941 kJ/mol.',
    },
    atoms: [A('N', -0.55, 0, 0), A('N', 0.55, 0, 0)],
    bonds: [[0, 1]],
  },
  {
    id: 'ethanol',
    formula: 'C₂H₅OH',
    name: { ru: 'Этанол', kk: 'Этанол', en: 'Ethanol' },
    kind: 'organic',
    note: {
      ru: 'Гидроксильная группа образует водородные связи, поэтому этанол смешивается с водой.',
      kk: 'Гидроксил тобы сутектік байланыс түзеді, сондықтан этанол сумен араласады.',
      en: 'The hydroxyl group forms hydrogen bonds, so ethanol mixes with water in all ratios.',
    },
    atoms: [
      A('C', -1.25, 0, 0), A('C', 0, 0.55, 0),
      A('O', 1.15, -0.35, 0), A('H', 1.9, 0.25, 0),
      A('H', -2.05, -0.72, 0), A('H', -1.3, 0.62, 0.9), A('H', -1.3, 0.62, -0.9),
      A('H', 0.05, 1.2, 0.88), A('H', 0.05, 1.2, -0.88),
    ],
    bonds: [[0, 1], [1, 2], [2, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 8]],
  },
  {
    id: 'acetic',
    formula: 'CH₃COOH',
    name: { ru: 'Уксусная кислота', kk: 'Сірке қышқылы', en: 'Acetic acid' },
    kind: 'organic',
    note: {
      ru: 'Слабая карбоновая кислота: pKa 4,76, в воде диссоциирует частично.',
      kk: 'Әлсіз карбон қышқылы: pKa 4,76, суда ішінара диссоцияланады.',
      en: 'A weak carboxylic acid with pKa 4.76 that only partly dissociates in water.',
    },
    atoms: [
      A('C', -0.8, 0, 0), A('C', 0.55, 0, 0),
      A('O', 1.15, 1.05, 0), A('O', 1.15, -1.1, 0), A('H', 1.95, -1.1, 0),
      A('H', -1.3, 0.95, 0.55), A('H', -1.3, 0.95, -0.55), A('H', -1.3, -0.9, 0),
    ],
    bonds: [[0, 1], [1, 2], [1, 3], [3, 4], [0, 5], [0, 6], [0, 7]],
  },
  {
    id: 'glucose',
    formula: 'C₆H₁₂O₆',
    name: { ru: 'Глюкоза (пираноза)', kk: 'Глюкоза (пираноза)', en: 'Glucose (pyranose)' },
    kind: 'bio',
    note: {
      ru: 'Циклическая пиранозная форма; в растворе сосуществует с открытой формой.',
      kk: 'Циклдік пираноздық форма; ерітіндіде ашық формамен тепе-теңдікте болады.',
      en: 'The cyclic pyranose form, in equilibrium with the open-chain form in solution.',
    },
    atoms: [
      ...Array.from({ length: 6 }, (_, i) => A('C', Math.cos((i * Math.PI) / 3) * 1.5, Math.sin((i * Math.PI) / 3) * 1.5, i % 2 ? 0.3 : -0.3)),
      A('O', 0, 0, 0),
      ...Array.from({ length: 6 }, (_, i) => A('O', Math.cos((i * Math.PI) / 3) * 2.55, Math.sin((i * Math.PI) / 3) * 2.55, 0)),
    ],
    bonds: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [1, 6], [1, 7], [2, 8], [3, 9], [4, 10], [5, 11], [6, 12]],
  },
  {
    id: 'polyethylene',
    formula: '(C₂H₄)ₙ',
    name: { ru: 'Полиэтилен', kk: 'Полиэтилен', en: 'Polyethylene' },
    kind: 'polymer',
    note: {
      ru: 'Цепь из повторяющихся звеньев –CH₂–CH₂–; степень полимеризации достигает 10⁵.',
      kk: 'Қайталанатын –CH₂–CH₂– буындарынан тұратын тізбек; полимерлену дәрежесі 10⁵-ке жетеді.',
      en: 'A chain of repeating –CH₂–CH₂– units; the degree of polymerisation reaches 10⁵.',
    },
    atoms: Array.from({ length: 10 }, (_, i) => A(i % 2 === 0 ? 'C' : 'C', i * 1.25 - 5.6, Math.sin(i * 0.9) * 0.5, 0)),
    bonds: Array.from({ length: 9 }, (_, i) => [i, i + 1] as [number, number]),
  },
  {
    id: 'dna',
    formula: 'ДНК',
    name: { ru: 'Фрагмент двойной спирали ДНК', kk: 'ДНҚ қос спиралінің фрагменті', en: 'DNA double-helix fragment' },
    kind: 'bio',
    note: {
      ru: 'Схематичный фрагмент: две цепи, связанные водородными связями пар A–T и G–C.',
      kk: 'Схемалық фрагмент: A–T және G–C жұптарының сутектік байланыстарымен қосылған екі тізбек.',
      en: 'A schematic fragment: two strands joined by hydrogen bonds in A–T and G–C pairs.',
    },
    atoms: [
      ...Array.from({ length: 12 }, (_, i) => {
        const t = i * 0.55;
        return A(i % 2 === 0 ? 'P' : 'C', Math.cos(t) * 2, i * 0.62 - 3.4, Math.sin(t) * 2);
      }),
      ...Array.from({ length: 12 }, (_, i) => {
        const t = i * 0.55 + Math.PI;
        return A(i % 2 === 0 ? 'C' : 'N', Math.cos(t) * 2, i * 0.62 - 3.4, Math.sin(t) * 2);
      }),
    ],
    bonds: [
      ...Array.from({ length: 11 }, (_, i) => [i, i + 1] as [number, number]),
      ...Array.from({ length: 11 }, (_, i) => [i + 12, i + 13] as [number, number]),
      ...Array.from({ length: 6 }, (_, i) => [i * 2, i * 2 + 12] as [number, number]),
    ],
  },
];

export const ATOM_COLORS: Record<string, string> = {
  H: '#f3f6fb',
  C: '#3f4a5c',
  N: '#4f6fd8',
  O: '#e2694f',
  P: '#e09a3c',
  S: '#d4b02c',
  Cl: '#4fae5a',
  Na: '#9b6fd8',
  Fe: '#c07a3e',
  Cu: '#b96a3f',
  Zn: '#8f9bb0',
  Mg: '#7fbf6a',
  Ca: '#5aa9a0',
  I: '#7b4fc9',
  F: '#8fd06a',
  Br: '#a8503f',
};

export const ATOM_RADIUS: Record<string, number> = {
  H: 0.26,
  C: 0.36,
  N: 0.35,
  O: 0.34,
  P: 0.44,
  S: 0.44,
  Cl: 0.42,
  Na: 0.5,
  Fe: 0.5,
  Cu: 0.48,
  Zn: 0.48,
  Mg: 0.5,
  Ca: 0.52,
  I: 0.5,
  F: 0.32,
  Br: 0.46,
};

export function moleculeById(id: string) {
  return MOLECULES.find((m) => m.id === id);
}
