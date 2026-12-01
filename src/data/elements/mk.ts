import type { Category, ElementData, L, State } from '../types';

type Triple = [string, string, string];
const L3 = (t: Triple): L => ({ ru: t[0], kk: t[1], en: t[2] });

/**
 * Компактный конструктор записи элемента.
 * Порядок аргументов фиксирован — так проще проверять научные данные построчно.
 */
export function mk(
  z: number,
  sym: string,
  names: Triple,
  mass: number,
  cat: Category,
  group: number,
  period: number,
  block: 's' | 'p' | 'd' | 'f',
  state: State,
  cfg: string,
  sh: number[],
  eneg: number | null,
  dens: number | null,
  melt: number | null,
  boil: number | null,
  ox: string[],
  ie: number | null,
  year: number | null,
  by: string,
  crust: number | null,
  iso: string,
  ions: string,
  min: string[],
  uses: string[],
  bio: string,
  tox: string,
  app: string,
  crystal: string,
  mag: string,
  facts: Triple[],
  hardness?: number,
  radio?: boolean,
): ElementData {
  return {
    z, sym, name: L3(names), mass, cat, group, period, block, state, cfg, sh,
    en: eneg, dens, melt, boil, ox, ie, year, by, crust, iso, ions, min, uses,
    bio, tox, app, crystal, mag, facts: facts.map(L3), hardness, radio,
  };
}
