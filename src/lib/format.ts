import { COLOR_TEXT, FORM_TEXT } from '../data/appearance';
import type { Form } from '../data/appearance';
import type { ElementData, L } from '../data/types';
import type { Lang } from '../i18n';

/** Разбор идентификатора внешнего вида: 'metal:gold' | 'metal' | 'crystal:blue'. */
export function parseApp(app: string): { form: Form; tint: string } {
  const [rawForm, rawTint] = app.includes(':') ? app.split(':') : [app, ''];
  const form = (rawForm in FORM_TEXT ? rawForm : 'metal') as Form;
  const tint = rawTint && rawTint in COLOR_TEXT ? rawTint : '';
  return { form, tint };
}

/** Цвет образца: из данных элемента либо по семейству/символу. */
const TINT_BY_SYMBOL: Record<string, string> = {
  H: 'colorless', He: 'colorless', Li: 'silver', Be: 'steel', B: 'brown', C: 'black',
  N: 'colorless', O: 'colorless', F: 'yellow', Ne: 'colorless', Na: 'silver', Mg: 'silver',
  Al: 'silver', Si: 'grey', P: 'white', S: 'yellow', Cl: 'green', Ar: 'colorless',
  K: 'silver', Ca: 'silver', Ti: 'steel', V: 'steel', Cr: 'silver', Mn: 'grey',
  Fe: 'steel', Co: 'steel', Ni: 'silver', Cu: 'copper', Zn: 'silver', Ga: 'silver',
  Ge: 'grey', As: 'grey', Se: 'red', Br: 'brown', Kr: 'colorless', Rb: 'silver',
  Sr: 'silver', Zr: 'silver', Nb: 'steel', Mo: 'silver', Tc: 'silver', Ru: 'silver',
  Rh: 'silver', Pd: 'silver', Ag: 'silver', Cd: 'silver', In: 'silver', Sn: 'silver',
  Sb: 'silver', Te: 'silver', I: 'violet', Xe: 'colorless', Cs: 'gold', Ba: 'silver',
  La: 'silver', Ce: 'silver', Pr: 'silver', Nd: 'silver', Sm: 'silver', Eu: 'silver',
  Gd: 'silver', Tb: 'silver', Dy: 'silver', Ho: 'silver', Er: 'silver', Tm: 'silver',
  Yb: 'silver', Lu: 'silver', Hf: 'steel', Ta: 'steel', W: 'steel', Re: 'silver',
  Os: 'steel', Ir: 'silver', Pt: 'silver', Au: 'gold', Hg: 'silver', Tl: 'silver',
  Pb: 'steel', Bi: 'silver', Po: 'silver', At: 'black', Rn: 'colorless', Fr: 'silver',
  Ra: 'silver', Ac: 'silver', Th: 'silver', Pa: 'silver', U: 'steel', Np: 'silver',
  Pu: 'silver', Am: 'silver', Cm: 'silver', Bk: 'silver', Cf: 'silver', Es: 'silver',
  Fm: 'silver', Md: 'silver', No: 'silver', Lr: 'silver', Rf: 'silver', Db: 'silver',
  Sg: 'silver', Bh: 'silver', Hs: 'silver', Mt: 'silver', Ds: 'silver', Rg: 'silver',
  Cn: 'silver', Nh: 'silver', Fl: 'silver', Mc: 'silver', Lv: 'silver', Ts: 'black', Og: 'colorless',
};

const TINT_BY_CAT: Record<string, string> = {
  alkali: 'silver',
  alkaline: 'silver',
  transition: 'steel',
  post: 'silver',
  metalloid: 'grey',
  nonmetal: 'colorless',
  halogen: 'yellow',
  noble: 'colorless',
  lanthanide: 'silver',
  actinide: 'silver',
};

export function tintOf(el: ElementData): string {
  const { tint } = parseApp(el.app);
  if (tint) return tint;
  return TINT_BY_SYMBOL[el.sym] || TINT_BY_CAT[el.cat] || 'silver';
}

export function formOf(el: ElementData): Form {
  return parseApp(el.app).form;
}

/** Текст внешнего вида элемента на выбранном языке. */
export function appearanceOf(el: ElementData, lang: Lang): string {
  const form = formOf(el);
  const tint = tintOf(el);
  const color = COLOR_TEXT[tint]?.[lang] ?? COLOR_TEXT.silver[lang];
  const formText = FORM_TEXT[form]?.[lang] ?? FORM_TEXT.metal[lang];
  return `${color.charAt(0).toUpperCase()}${color.slice(1)}. ${formText}.`;
}

export function fmt(n: number | null | undefined, digits = 2, lang: Lang = 'ru'): string {
  if (n === null || n === undefined || Number.isNaN(n)) return '—';
  return n.toLocaleString(lang === 'en' ? 'en-US' : 'ru-RU', {
    maximumFractionDigits: digits,
  });
}

export function kToC(k: number | null | undefined): number | null {
  if (k === null || k === undefined) return null;
  return Math.round((k - 273.15) * 10) / 10;
}

export function tempStr(k: number | null | undefined, lang: Lang = 'ru'): string {
  if (k === null || k === undefined) return '—';
  return `${fmt(k, 0, lang)} K · ${fmt(kToC(k), 0, lang)} °C`;
}

/** ppm → удобная запись (ppm, %). */
export function crustStr(ppm: number | null | undefined, lang: Lang = 'ru'): string {
  if (ppm === null || ppm === undefined) return '—';
  if (ppm >= 1000) return `${fmt(ppm / 10000, 3, lang)} % · ${fmt(ppm, 0, lang)} ppm`;
  return `${fmt(ppm, ppm < 1 ? 4 : 2, lang)} ppm`;
}

export function valElectrons(el: ElementData): number {
  const n = el.sh[el.sh.length - 1] || 0;
  if (el.block === 'd' && el.sh.length > 1) return n + (el.sh[el.sh.length - 2] || 0);
  if (el.block === 'f') return 2 + (el.sh[el.sh.length - 2] || 0);
  return n;
}

export function isotopeMass(el: ElementData): number {
  return Math.round(el.mass);
}

export function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const pick = (v: L | undefined | null, lang: Lang): string => (v ? v[lang] || v.ru || v.en : '');
