import type { Category } from '../data/types';

export const CAT_ORDER: Category[] = [
  'alkali', 'alkaline', 'transition', 'post', 'metalloid',
  'nonmetal', 'halogen', 'noble', 'lanthanide', 'actinide',
];

/** Пастельные тона в духе светлой космической лаборатории. */
export const CAT_COLOR: Record<Category, { bg: string; edge: string; ink: string }> = {
  alkali: { bg: 'linear-gradient(155deg,#fff0f4,#fbd9e3)', edge: 'rgba(214,120,150,0.42)', ink: '#8c3f58' },
  alkaline: { bg: 'linear-gradient(155deg,#fff4ec,#fbe0cd)', edge: 'rgba(214,150,100,0.42)', ink: '#8a5228' },
  transition: { bg: 'linear-gradient(155deg,#eef5ff,#dbe7fb)', edge: 'rgba(90,132,200,0.42)', ink: '#2f4f86' },
  post: { bg: 'linear-gradient(155deg,#f1f4f9,#dfe6f1)', edge: 'rgba(120,138,166,0.42)', ink: '#42506b' },
  metalloid: { bg: 'linear-gradient(155deg,#eefaf3,#d6f0e2)', edge: 'rgba(70,160,120,0.4)', ink: '#286a4c' },
  nonmetal: { bg: 'linear-gradient(155deg,#f0fbff,#d9f2fb)', edge: 'rgba(60,160,190,0.4)', ink: '#1d6277' },
  halogen: { bg: 'linear-gradient(155deg,#f3fbe9,#e0f3c9)', edge: 'rgba(130,175,70,0.42)', ink: '#4a6b1e' },
  noble: { bg: 'linear-gradient(155deg,#f7f0ff,#e9dcfb)', edge: 'rgba(140,105,210,0.4)', ink: '#523286' },
  lanthanide: { bg: 'linear-gradient(155deg,#fff6f0,#fbe6d8)', edge: 'rgba(200,140,100,0.4)', ink: '#7a4a26' },
  actinide: { bg: 'linear-gradient(155deg,#fdf1f7,#f7dcea)', edge: 'rgba(190,110,160,0.4)', ink: '#7c3559' },
};

/** Цвет для шкалы свойств: от холодного к тёплому. */
export function scaleColor(t: number): string {
  const x = Math.max(0, Math.min(1, t));
  const stops: [number, [number, number, number]][] = [
    [0, [207, 241, 246]],
    [0.35, [186, 214, 247]],
    [0.62, [210, 200, 246]],
    [0.85, [246, 205, 224]],
    [1, [244, 196, 168]],
  ];
  let a = stops[0];
  let b = stops[stops.length - 1];
  for (let i = 0; i < stops.length - 1; i++) {
    if (x >= stops[i][0] && x <= stops[i + 1][0]) {
      a = stops[i];
      b = stops[i + 1];
      break;
    }
  }
  const k = b[0] === a[0] ? 0 : (x - a[0]) / (b[0] - a[0]);
  const c = a[1].map((v, i) => Math.round(v + (b[1][i] - v) * k));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}
