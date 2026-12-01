/**
 * CHEMVERSE — базовые типы данных.
 * Все научные величины хранятся в единицах СИ-совместимого вида:
 *  - плотность: г/см³ (газы — г/л при н.у.)
 *  - температуры: K
 *  - энергия ионизации: кДж/моль
 *  - распространённость в земной коре: ppm (мг/кг)
 */

export type L = { kk: string; ru: string; en: string };

export type Category =
  | 'alkali'
  | 'alkaline'
  | 'transition'
  | 'post'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble'
  | 'lanthanide'
  | 'actinide';

export type State = 'solid' | 'liquid' | 'gas' | 'unknown';

export interface ElementData {
  z: number;
  sym: string;
  name: L;
  mass: number;
  cat: Category;
  /** группа 1–18; 0 для f-элементов (лантаноиды/актиноиды) */
  group: number;
  period: number;
  block: 's' | 'p' | 'd' | 'f';
  state: State;
  /** электронная конфигурация в нотации благородного газа */
  cfg: string;
  /** число электронов по оболочкам */
  sh: number[];
  /** электроотрицательность по Полингу */
  en: number | null;
  /** плотность, г/см³ (газы — г/л) */
  dens: number | null;
  melt: number | null;
  boil: number | null;
  /** характерные степени окисления */
  ox: string[];
  /** первая энергия ионизации, кДж/моль */
  ie: number | null;
  /** год открытия; null — известен с древности */
  year: number | null;
  /** кто открыл (латинская транскрипция) */
  by: string;
  /** распространённость в земной коре, ppm */
  crust: number | null;
  /** основные природные изотопы */
  iso: string;
  /** характерные ионы */
  ions: string;
  /** идентификаторы минералов (см. minerals.ts) */
  min: string[];
  /** идентификаторы применений (см. lexicon.ts) */
  uses: string[];
  /** биологическая роль (идентификатор) */
  bio: string;
  /** опасность/токсичность (идентификатор) */
  tox: string;
  /** внешний вид (идентификатор из appearance.ts) */
  app: string;
  /** 3 уникальных научных факта */
  facts: L[];
  radio?: boolean;
  /** тип кристаллической решётки при н.у. */
  crystal?: string;
  /** твёрдость по Моосу (для минералов/металлов) */
  hardness?: number;
  /** магнитные свойства (идентификатор) */
  mag?: string;
}

export interface MoleculeAtom {
  el: string;
  x: number;
  y: number;
  z: number;
}

export interface MoleculeData {
  id: string;
  formula: string;
  name: L;
  kind: 'inorganic' | 'organic' | 'bio' | 'polymer' | 'crystal';
  note: L;
  atoms: MoleculeAtom[];
  bonds: [number, number][];
}

export interface ReactionData {
  id: string;
  title: L;
  equation: string;
  ionic?: string;
  netIonic?: string;
  type: L;
  conditions: L;
  observation: L;
  explanation: L;
  redox?: { oxidizer: string; reducer: string; balance: string };
  elements: string[];
  category: 'redox' | 'exchange' | 'synthesis' | 'decomposition' | 'acidbase' | 'organic' | 'electro';
}

export interface Entry {
  id: string;
  title: L;
  subtitle?: L;
  formula?: string;
  body: L;
  points?: { label: L; value: L | string }[];
  equation?: string;
  tags?: string[];
  visual?: 'molecule' | 'crystal' | 'chain' | 'cell' | 'spectrum' | 'orbital';
}

export interface SectionData {
  slug: string;
  title: L;
  tagline: L;
  intro: L;
  accent: string;
  groups: { title: L; note?: L; entries: Entry[] }[];
  notes?: L[];
}
