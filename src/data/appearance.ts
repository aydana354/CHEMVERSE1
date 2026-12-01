import type { L } from './types';

/**
 * Внешний вид элемента: форма образца + оттенок.
 * Текст собирается из реальных данных о внешнем виде вещества,
 * иллюстрация рисуется процедурно (SVG) по этим же параметрам.
 */

export type Form =
  | 'metal'
  | 'metal-dull'
  | 'liquid-metal'
  | 'powder'
  | 'crystal'
  | 'gas'
  | 'gas-colored'
  | 'liquid'
  | 'solid-brittle'
  | 'amorphous'
  | 'radioactive'
  | 'synthetic';

export const FORM_TEXT: Record<Form, L> = {
  metal: {
    ru: 'Блестящий металл с характерным металлическим блеском',
    kk: 'Металдық жылтыры айқын көрінетін жылтыр металл',
    en: 'Lustrous metal with a characteristic metallic sheen',
  },
  'metal-dull': {
    ru: 'Металл, который на воздухе быстро тускнеет и покрывается оксидной плёнкой',
    kk: 'Ауада тез күңгірттеніп, оксид қабықшасымен қапталатын металл',
    en: 'Metal that tarnishes quickly in air, forming an oxide film',
  },
  'liquid-metal': {
    ru: 'Единственный металл, жидкий при комнатной температуре',
    kk: 'Бөлме температурасында сұйық болатын жалғыз металл',
    en: 'The only metal that is liquid at room temperature',
  },
  powder: {
    ru: 'Порошок или мелкокристаллическая масса',
    kk: 'Ұнтақ немесе ұсақ кристалды масса',
    en: 'Powder or fine crystalline mass',
  },
  crystal: {
    ru: 'Хрупкие кристаллы с выраженной огранкой',
    kk: 'Айқын қырлы, морт кристалдар',
    en: 'Brittle crystals with well-defined facets',
  },
  gas: {
    ru: 'Бесцветный газ без запаха при нормальных условиях',
    kk: 'Қалыпты жағдайда иіссіз, түссіз газ',
    en: 'Colourless, odourless gas at standard conditions',
  },
  'gas-colored': {
    ru: 'Окрашенный газ с резким характерным запахом',
    kk: 'Айқын иісі бар түсті газ',
    en: 'Coloured gas with a sharp, characteristic odour',
  },
  liquid: {
    ru: 'Тяжёлая летучая жидкость, пары которой окрашены',
    kk: 'Буы түсті, ауыр ұшқыш сұйықтық',
    en: 'Dense, volatile liquid whose vapour is coloured',
  },
  'solid-brittle': {
    ru: 'Хрупкое твёрдое вещество с неметаллическим блеском',
    kk: 'Металдық емес жылтыры бар морт қатты зат',
    en: 'Brittle solid with a non-metallic lustre',
  },
  amorphous: {
    ru: 'Аморфное или стеклообразное вещество без правильной решётки',
    kk: 'Дұрыс торы жоқ аморфты немесе шыны тәрізді зат',
    en: 'Amorphous or glassy substance without a regular lattice',
  },
  radioactive: {
    ru: 'Радиоактивный образец: видимых количеств в природе практически нет',
    kk: 'Радиоактивті үлгі: табиғатта көзге көрінетін мөлшері жоқтың қасы',
    en: 'Radioactive sample: no weighable natural quantities exist',
  },
  synthetic: {
    ru: 'Искусственный элемент: получен в атомных количествах в лаборатории',
    kk: 'Жасанды элемент: зертханада атомдық мөлшерде алынған',
    en: 'Synthetic element: produced in atom-scale laboratory quantities',
  },
};

export const COLOR_TEXT: Record<string, L & { hex: string; hex2: string }> = {
  silver: { ru: 'серебристо-белый', kk: 'күміс-ақ', en: 'silvery-white', hex: '#dfe6f0', hex2: '#9aa8bd' },
  steel: { ru: 'стальной серый', kk: 'болат сұр', en: 'steel grey', hex: '#c8d2e0', hex2: '#7f8da3' },
  white: { ru: 'белый', kk: 'ақ', en: 'white', hex: '#f7f9fd', hex2: '#c9d4e4' },
  grey: { ru: 'серый', kk: 'сұр', en: 'grey', hex: '#b9c1cf', hex2: '#78828f' },
  black: { ru: 'чёрный', kk: 'қара', en: 'black', hex: '#3a4050', hex2: '#151a24' },
  yellow: { ru: 'жёлтый', kk: 'сары', en: 'yellow', hex: '#f0d357', hex2: '#c39c1c' },
  gold: { ru: 'золотисто-жёлтый', kk: 'алтын-сары', en: 'golden yellow', hex: '#e7c463', hex2: '#b98c22' },
  copper: { ru: 'медно-красный', kk: 'мыс-қызыл', en: 'copper-red', hex: '#d68b5c', hex2: '#a2502a' },
  red: { ru: 'красный', kk: 'қызыл', en: 'red', hex: '#cf5b4c', hex2: '#8e2c22' },
  brown: { ru: 'коричневый', kk: 'қоңыр', en: 'brown', hex: '#a3703f', hex2: '#6b421f' },
  blue: { ru: 'синий', kk: 'көк', en: 'blue', hex: '#6f9fdf', hex2: '#2f5fa8' },
  green: { ru: 'зелёный', kk: 'жасыл', en: 'green', hex: '#7cbb8d', hex2: '#357a4b' },
  purple: { ru: 'фиолетовый', kk: 'күлгін', en: 'purple', hex: '#9a7ed6', hex2: '#5a3fa0' },
  violet: { ru: 'тёмно-фиолетовый', kk: 'қою күлгін', en: 'deep violet', hex: '#7b6ac4', hex2: '#3d2f80' },
  orange: { ru: 'оранжевый', kk: 'қызғылт сары', en: 'orange', hex: '#e79a55', hex2: '#b05f1c' },
  colorless: { ru: 'бесцветный', kk: 'түссіз', en: 'colourless', hex: '#eef6ff', hex2: '#c4dcf2' },
  pink: { ru: 'розовый', kk: 'қызғылт', en: 'pink', hex: '#f0aec6', hex2: '#bd6f92' },
};

export function colorOf(tint: string) {
  return COLOR_TEXT[tint] || COLOR_TEXT.silver;
}

/** Полное описание внешнего вида на выбранном языке. */
export function appearanceText(form: Form, tint: string, lang: 'kk' | 'ru' | 'en'): string {
  const f = FORM_TEXT[form]?.[lang] ?? FORM_TEXT.metal[lang];
  const c = colorOf(tint)[lang];
  const joined: Record<string, string> = {
    ru: `${c.charAt(0).toUpperCase()}${c.slice(1)}. ${f}.`,
    kk: `${c.charAt(0).toUpperCase()}${c.slice(1)}. ${f}.`,
    en: `${c.charAt(0).toUpperCase()}${c.slice(1)}. ${f}.`,
  };
  return joined[lang];
}
