import { useMemo, useState } from 'react';
import { ELEMENTS } from '../../data/elements';
import { useLang } from '../../i18n';

/* ============================ парсер формул ============================ */

const MASS: Record<string, number> = Object.fromEntries(ELEMENTS.map((e) => [e.sym, e.mass]));

export function parseFormula(src: string): Record<string, number> | null {
  const f = src.replace(/\s+/g, '').replace(/[₀-₉]/g, (d) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(d)));
  if (!f) return null;
  let i = 0;

  const num = (): number => {
    let s = '';
    while (i < f.length && /[0-9]/.test(f[i])) s += f[i++];
    return s ? parseInt(s, 10) : 1;
  };

  const group = (stop?: string): Record<string, number> | null => {
    const out: Record<string, number> = {};
    while (i < f.length) {
      const ch = f[i];
      if (ch === stop) return out;
      if (ch === '(') {
        i++;
        const inner = group(')');
        if (!inner || f[i] !== ')') return null;
        i++;
        const k = num();
        for (const s in inner) out[s] = (out[s] ?? 0) + inner[s] * k;
      } else if (ch === '[') {
        i++;
        const inner = group(']');
        if (!inner || f[i] !== ']') return null;
        i++;
        const k = num();
        for (const s in inner) out[s] = (out[s] ?? 0) + inner[s] * k;
      } else if (/[A-Z]/.test(ch)) {
        let sym = ch;
        i++;
        while (i < f.length && /[a-z]/.test(f[i])) sym += f[i++];
        if (!MASS[sym]) return null;
        const k = num();
        out[sym] = (out[sym] ?? 0) + k;
      } else {
        return null;
      }
    }
    return out;
  };

  const res = group();
  if (!res || i !== f.length) return null;
  return res;
}

export function molarMassOf(formula: string): number | null {
  const p = parseFormula(formula);
  if (!p) return null;
  return Object.entries(p).reduce((sum, [s, n]) => sum + (MASS[s] ?? 0) * n, 0);
}

/* ============================ поле ввода ============================ */

function Field({
  label, value, onChange, unit, placeholder, type = 'number', step = 'any',
}: {
  label: string; value: string; onChange: (v: string) => void;
  unit?: string; placeholder?: string; type?: string; step?: string;
}) {
  return (
    <label className="field">
      <span>{label}{unit ? <i> ({unit})</i> : null}</span>
      <input
        type={type}
        inputMode={type === 'number' ? 'decimal' : undefined}
        step={step}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </label>
  );
}

const nf = (x: number, d = 4) =>
  Number.isFinite(x) ? x.toLocaleString('ru-RU', { maximumFractionDigits: d }) : '—';

/* ============================ калькуляторы ============================ */

export function MolarMass() {
  const { t } = useLang();
  const [f, setF] = useState('H2SO4');
  const parsed = parseFormula(f);
  const mass = parsed ? molarMassOf(f) : null;

  return (
    <div className="tool">
      <Field label={t('calc.formula')} value={f} onChange={setF} type="text" placeholder={t('calc.massPlaceholder')} />
      <div className="tool__out">
        {mass ? (
          <>
            <div className="tool__big">M = {nf(mass, 3)} <small>г/моль</small></div>
            <ul className="tool__steps">
              {Object.entries(parsed!).map(([s, n]) => {
                const el = ELEMENTS.find((e) => e.sym === s)!;
                return <li key={s}><b>{s}</b> {n} × {el.mass} = {nf(el.mass * n, 3)}</li>;
              })}
              <li className="tool__sum">Σ = {nf(mass, 3)} г/моль</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function AmountCalc() {
  const { t } = useLang();
  const [f, setF] = useState('H2O');
  const [m, setM] = useState('18');
  const M = molarMassOf(f);
  const mass = parseFloat(m);
  const n = M && mass > 0 ? mass / M : null;

  return (
    <div className="tool">
      <div className="tool__row">
        <Field label={t('calc.formula')} value={f} onChange={setF} type="text" />
        <Field label={t('calc.mass')} value={m} onChange={setM} unit="г" />
      </div>
      <div className="tool__out">
        {n ? (
          <>
            <div className="tool__big">n = {nf(n)} <small>моль</small></div>
            <ul className="tool__steps">
              <li>M({f}) = {nf(M!, 3)} г/моль</li>
              <li>n = m / M = {nf(mass, 3)} / {nf(M!, 3)} = {nf(n)} моль</li>
              <li>N = n · N<sub>A</sub> = {nf(n * 6.02214076e23, 3)} частиц</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function FractionCalc() {
  const { t } = useLang();
  const [s, setS] = useState('20');
  const [sol, setSol] = useState('200');
  const sv = parseFloat(s);
  const so = parseFloat(sol);
  const w = sv > 0 && so > 0 && sv <= so ? (sv / so) * 100 : null;

  return (
    <div className="tool">
      <div className="tool__row">
        <Field label={t('calc.solute')} value={s} onChange={setS} unit="г" />
        <Field label={t('calc.solution')} value={sol} onChange={setSol} unit="г" />
      </div>
      <div className="tool__out">
        {w != null ? (
          <>
            <div className="tool__big">ω = {nf(w, 2)} <small>%</small></div>
            <ul className="tool__steps">
              <li>ω = m(зат) / m(ертінді) · 100 %</li>
              <li>ω = {nf(sv, 3)} / {nf(so, 3)} · 100 % = {nf(w, 2)} %</li>
              <li>m(еріткіш) = {nf(so - sv, 3)} г</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function ConcCalc() {
  const { t } = useLang();
  const [f, setF] = useState('NaCl');
  const [m, setM] = useState('5.85');
  const [v, setV] = useState('1');
  const M = molarMassOf(f);
  const mass = parseFloat(m);
  const vol = parseFloat(v);
  const c = M && mass > 0 && vol > 0 ? mass / M / vol : null;

  return (
    <div className="tool">
      <div className="tool__row">
        <Field label={t('calc.formula')} value={f} onChange={setF} type="text" />
        <Field label={t('calc.mass')} value={m} onChange={setM} unit="г" />
        <Field label={t('calc.volume')} value={v} onChange={setV} unit="л" />
      </div>
      <div className="tool__out">
        {c ? (
          <>
            <div className="tool__big">c = {nf(c, 3)} <small>моль/л</small></div>
            <ul className="tool__steps">
              <li>n = m / M = {nf(mass / M!, 4)} моль</li>
              <li>c = n / V = {nf(mass / M!, 4)} / {nf(vol, 3)} = {nf(c, 3)} моль/л</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function DensityCalc() {
  const { t } = useLang();
  const [m, setM] = useState('27');
  const [v, setV] = useState('10');
  const mass = parseFloat(m);
  const vol = parseFloat(v);
  const rho = mass > 0 && vol > 0 ? mass / vol : null;

  return (
    <div className="tool">
      <div className="tool__row">
        <Field label={t('calc.mass')} value={m} onChange={setM} unit="г" />
        <Field label={t('calc.volume')} value={v} onChange={setV} unit="см³" />
      </div>
      <div className="tool__out">
        {rho ? (
          <>
            <div className="tool__big">ρ = {nf(rho, 3)} <small>г/см³</small></div>
            <ul className="tool__steps">
              <li>ρ = m / V = {nf(mass, 3)} / {nf(vol, 3)} = {nf(rho, 3)} г/см³</li>
              <li>m = ρ · V, V = m / ρ</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function GasCalc() {
  const { t } = useLang();
  const [f, setF] = useState('CO2');
  const [m, setM] = useState('44');
  const M = molarMassOf(f);
  const mass = parseFloat(m);
  const n = M && mass > 0 ? mass / M : null;

  return (
    <div className="tool">
      <div className="tool__row">
        <Field label={t('calc.formula')} value={f} onChange={setF} type="text" />
        <Field label={t('calc.mass')} value={m} onChange={setM} unit="г" />
      </div>
      <div className="tool__out">
        {n ? (
          <>
            <div className="tool__big">V = {nf(n * 22.414, 3)} <small>л (н.у.)</small></div>
            <ul className="tool__steps">
              <li>M = {nf(M!, 3)} г/моль; n = {nf(n, 4)} моль</li>
              <li>V = n · 22,414 л/моль = {nf(n * 22.414, 3)} л</li>
              <li>При 25 °C (24,45 л/моль): {nf(n * 24.45, 3)} л</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function PHCalc() {
  const { t } = useLang();
  const [mode, setMode] = useState<'conc' | 'ph'>('conc');
  const [val, setVal] = useState('0.01');
  const v = parseFloat(val);
  const ph = mode === 'conc' ? (v > 0 ? -Math.log10(v) : null) : v;
  const h = ph != null ? Math.pow(10, -ph) : null;

  return (
    <div className="tool">
      <div className="tabs tabs--sm">
        <button type="button" className={mode === 'conc' ? 'tab tab--on' : 'tab'} onClick={() => setMode('conc')}>c(H⁺) → pH</button>
        <button type="button" className={mode === 'ph' ? 'tab tab--on' : 'tab'} onClick={() => setMode('ph')}>pH → c(H⁺)</button>
      </div>
      <Field label={mode === 'conc' ? 'c(H⁺)' : 'pH'} value={val} onChange={setVal} unit={mode === 'conc' ? 'моль/л' : ''} />
      <div className="tool__out">
        {ph != null && h != null ? (
          <>
            <div className="tool__big">pH = {nf(ph, 2)}</div>
            <ul className="tool__steps">
              <li>c(H⁺) = {h.toExponential(2)} моль/л</li>
              <li>pH + pOH = 14 → pOH = {nf(14 - ph, 2)}</li>
              <li>{ph < 7 ? 'Қышқылдық орта' : ph > 7 ? 'Сілтілік орта' : 'Бейтарап орта'}</li>
            </ul>
            <p className="tool__note">{t('calc.note')}</p>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

export function YieldCalc() {
  const { t } = useLang();
  const [p, setP] = useState('16');
  const [th, setTh] = useState('20');
  const pr = parseFloat(p);
  const tt = parseFloat(th);
  const y = pr >= 0 && tt > 0 ? (pr / tt) * 100 : null;

  return (
    <div className="tool">
      <div className="tool__row">
        <Field label={t('calc.practical')} value={p} onChange={setP} unit="г" />
        <Field label={t('calc.theoretical')} value={th} onChange={setTh} unit="г" />
      </div>
      <div className="tool__out">
        {y != null ? (
          <>
            <div className="tool__big">η = {nf(y, 2)} <small>%</small></div>
            <ul className="tool__steps">
              <li>η = m(практ) / m(теор) · 100 %</li>
              <li>η = {nf(pr, 3)} / {nf(tt, 3)} · 100 % = {nf(y, 2)} %</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

/* ======================= степени окисления ======================= */

const OX_TABLE: { f: string; note: string }[] = [
  { f: 'H2SO4', note: 'H⁺¹, O⁻² → S: 2(+1) + 4(−2) + x = 0 → x = +6' },
  { f: 'KMnO4', note: 'K⁺¹, O⁻² → Mn: +1 + 4(−2) + x = 0 → x = +7' },
  { f: 'K2Cr2O7', note: 'K⁺¹, O⁻² → Cr: 2(+1) + 7(−2) + 2x = 0 → x = +6' },
  { f: 'Na2CO3', note: 'Na⁺¹, O⁻² → C: 2(+1) + 3(−2) + x = 0 → x = +4' },
  { f: 'NH3', note: 'H⁺¹ → N: x + 3(+1) = 0 → x = −3' },
  { f: 'Fe2O3', note: 'O⁻² → Fe: 2x + 3(−2) = 0 → x = +3' },
  { f: 'HNO3', note: 'H⁺¹, O⁻² → N: +1 + 3(−2) + x = 0 → x = +5' },
  { f: 'Ca3(PO4)2', note: 'Ca⁺², O⁻² → P: 3(+2) + 8(−2) + 2x = 0 → x = +5' },
];

export function OxState() {
  const { t, lang } = useLang();
  const [f, setF] = useState('H2SO4');
  const row = OX_TABLE.find((r) => r.f.toLowerCase() === f.replace(/\s/g, '').toLowerCase());
  const parsed = parseFormula(f);

  return (
    <div className="tool">
      <Field label={t('calc.formula')} value={f} onChange={setF} type="text" />
      <div className="tool__out">
        {row ? (
          <>
            <div className="tool__big">{row.f}</div>
            <p className="mono">{row.note}</p>
            <p className="tool__note">{t('calc.oxHelp')}</p>
          </>
        ) : parsed ? (
          <ul className="tool__steps">
            {Object.keys(parsed).map((s) => (
              <li key={s}><b>{s}</b> — {s === 'O' ? '−2 (әдетте)' : s === 'H' ? '+1 (металмен −1)' : 'айнымалы'}</li>
            ))}
          </ul>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
      {!row && <p className="tool__note">{lang === 'en' ? 'Try one of the reference compounds: ' : 'Мысалдар: '}{OX_TABLE.map((r) => r.f).join(', ')}</p>}
    </div>
  );
}

/* ======================= балансировка уравнений ======================= */

type Frac = { n: number; d: number };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
const fr = (n: number, d = 1): Frac => {
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1;
  return { n: n / g, d: d / g };
};
const mul = (a: Frac, b: Frac) => fr(a.n * b.n, a.d * b.d);
const sub = (a: Frac, b: Frac) => fr(a.n * b.d - b.n * a.d, a.d * b.d);
const div = (a: Frac, b: Frac) => fr(a.n * b.d, a.d * b.n);

function rref(m: Frac[][]): Frac[][] {
  const rows = m.length;
  const cols = m[0].length;
  let lead = 0;
  for (let r = 0; r < rows && lead < cols; r++) {
    let i = r;
    while (i < rows && m[i][lead].n === 0) i++;
    if (i === rows) { lead++; r--; continue; }
    [m[i], m[r]] = [m[r], m[i]];
    const piv = m[r][lead];
    m[r] = m[r].map((v) => div(v, piv));
    for (let k = 0; k < rows; k++) {
      if (k === r) continue;
      const f = m[k][lead];
      if (f.n === 0) continue;
      m[k] = m[k].map((v, j) => sub(v, mul(f, m[r][j])));
    }
    lead++;
  }
  return m;
}

export function balanceEquation(input: string): { coefs: number[]; sides: [string[], string[]] } | null {
  const norm = input.replace(/→|=>|->/g, '=').replace(/\s+/g, '');
  if (!norm.includes('=')) return null;
  const [lhs, rhs] = norm.split('=');
  if (!lhs || !rhs) return null;
  const parseSide = (s: string) =>
    s.split('+').filter(Boolean).map((term) => {
      const mm = term.match(/^(\d+)(.*)$/);
      const k = mm ? parseInt(mm[1], 10) : 1;
      const formula = mm ? mm[2] : term;
      const p = parseFormula(formula);
      return p ? { k, p, formula } : null;
    });
  const L = parseSide(lhs);
  const R = parseSide(rhs);
  if (!L.length || !R.length || L.some((x) => !x) || R.some((x) => !x)) return null;

  const species = [
    ...L.map((x) => ({ ...x!, sign: -1 })),
    ...R.map((x) => ({ ...x!, sign: 1 })),
  ];
  const els = Array.from(new Set(species.flatMap((s) => Object.keys(s.p))));
  const n = species.length;

  const A: Frac[][] = els.map((el) =>
    species.map((s) => fr(s.sign * (s.p[el] ?? 0))),
  );
  const M = rref(A.map((row) => [...row]));
  const rank = M.filter((row) => row.some((v) => v.n !== 0)).length;
  const free = n - rank;
  if (free < 1) return null;

  // фиксируем последнюю переменную = 1 и решаем систему
  const fixed = n - 1;
  const aug: Frac[][] = M.slice(0, rank).map((row) => {
    const coef = row[fixed];
    return [...row.slice(0, fixed), fr(-coef.n, coef.d)];
  });
  const sol = rref(aug);
  const xs: Frac[] = new Array(n).fill(fr(0));
  for (let r = 0; r < sol.length; r++) {
    const pivot = sol[r].findIndex((v) => v.n !== 0);
    if (pivot >= 0 && pivot < fixed) xs[pivot] = sol[r][fixed];
  }
  xs[fixed] = fr(1);

  let lcm = 1;
  for (const x of xs) lcm = (lcm * x.d) / gcd(lcm, x.d);
  const ints = xs.map((x) => (x.n * lcm) / x.d);
  if (ints.some((v) => v <= 0)) return null;
  const g = ints.reduce((a, b) => gcd(a, b), ints[0]) || 1;

  return {
    coefs: ints.map((v) => v / g),
    sides: [L.map((x) => x!.formula), R.map((x) => x!.formula)],
  };
}

export function Balancer() {
  const { t } = useLang();
  const [eq, setEq] = useState('Fe + O2 = Fe2O3');
  const res = useMemo(() => balanceEquation(eq), [eq]);

  const pretty = res
    ? (() => {
        const [l, r] = res.sides;
        let i = 0;
        const side = (arr: string[]) =>
          arr.map((f) => `${res.coefs[i++] === 1 ? '' : res.coefs[i - 1]}${f}`).join(' + ');
        return `${side(l)} → ${side(r)}`;
      })()
    : null;

  return (
    <div className="tool">
      <Field label={t('calc.formula')} value={eq} onChange={setEq} type="text" placeholder={t('calc.eqPlaceholder')} />
      <div className="tool__out">
        {pretty ? (
          <>
            <div className="tool__big tool__big--eq">{pretty}</div>
            <p className="tool__ok">{t('calc.balanceOk')}</p>
            <ul className="tool__steps">
              <li>Коэффициенттер жиыны: {res!.coefs.join(' : ')}</li>
              <li>Әр элемент саны екі жақта тең — заряд сақталады.</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.balanceFail')}</p>}
      </div>
      <p className="tool__note">Fe + O2 = Fe2O3 · CH4 + O2 = CO2 + H2O · KClO3 = KCl + O2</p>
    </div>
  );
}

/* ======================= единицы ======================= */

const UNITS: Record<string, Record<string, number>> = {
  mass: { 'г': 1, 'кг': 1000, 'мг': 0.001, 'т': 1e6 },
  volume: { 'л': 1, 'мл': 0.001, 'м³': 1000, 'см³': 0.001 },
  energy: { 'Дж': 1, 'кДж': 1000, 'кал': 4.184, 'ккал': 4184 },
  pressure: { 'кПа': 1, 'атм': 101.325, 'мм рт.ст.': 0.133322, 'бар': 100 },
};

export function Units() {
  const { t } = useLang();
  const [kind, setKind] = useState<keyof typeof UNITS>('mass');
  const [from, setFrom] = useState('г');
  const [to, setTo] = useState('кг');
  const [v, setV] = useState('500');
  const keys = Object.keys(UNITS[kind]);
  const val = parseFloat(v);
  const out = Number.isFinite(val) ? (val * UNITS[kind][from]) / UNITS[kind][to] : null;

  return (
    <div className="tool">
      <div className="tabs tabs--sm">
        {(['mass', 'volume', 'energy', 'pressure'] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={kind === k ? 'tab tab--on' : 'tab'}
            onClick={() => { setKind(k); const ks = Object.keys(UNITS[k]); setFrom(ks[0]); setTo(ks[1]); }}
          >
            {k === 'mass' ? 'Масса' : k === 'volume' ? 'Көлем' : k === 'energy' ? 'Энергия' : 'Қысым'}
          </button>
        ))}
      </div>
      <div className="tool__row">
        <Field label="Мән" value={v} onChange={setV} />
        <label className="field">
          <span>Бастапқы</span>
          <select value={from} onChange={(e) => setFrom(e.target.value)}>
            {keys.map((k) => <option key={k}>{k}</option>)}
          </select>
        </label>
        <label className="field">
          <span>Нәтиже</span>
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {keys.map((k) => <option key={k}>{k}</option>)}
          </select>
        </label>
      </div>
      <div className="tool__out">
        {out != null ? (
          <>
            <div className="tool__big">{nf(out, 6)} <small>{to}</small></div>
            <ul className="tool__steps">
              <li>{nf(val, 6)} {from} × {(UNITS[kind][from] / UNITS[kind][to]).toPrecision(6)} = {nf(out, 6)} {to}</li>
            </ul>
          </>
        ) : <p className="tool__err">{t('calc.invalid')}</p>}
      </div>
    </div>
  );
}

/* ======================= контейнер ======================= */

const TABS = [
  { id: 'molar', label: 'M', el: MolarMass },
  { id: 'amount', label: 'n', el: AmountCalc },
  { id: 'fraction', label: 'ω', el: FractionCalc },
  { id: 'conc', label: 'c', el: ConcCalc },
  { id: 'density', label: 'ρ', el: DensityCalc },
  { id: 'gas', label: 'V', el: GasCalc },
  { id: 'ph', label: 'pH', el: PHCalc },
  { id: 'yield', label: 'η', el: YieldCalc },
  { id: 'ox', label: 'ox', el: OxState },
  { id: 'balance', label: '⇄', el: Balancer },
  { id: 'units', label: '↔', el: Units },
] as const;

export function Calculators() {
  const { t } = useLang();
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('molar');
  const active = TABS.find((x) => x.id === tab)!;
  const Body = active.el;

  return (
    <div className="calc">
      <div className="calc__head">
        <h2>{t('calc.title')}</h2>
        <p>{t('calc.note')}</p>
      </div>
      <div className="calc__tabs">
        {TABS.map((x) => (
          <button
            key={x.id}
            type="button"
            className={tab === x.id ? 'calc__tab calc__tab--on' : 'calc__tab'}
            onClick={() => setTab(x.id)}
            title={t(`calc.${x.id === 'ox' ? 'oxstate' : x.id}`)}
          >
            {x.label}
            <span>{t(`calc.${x.id === 'ox' ? 'oxstate' : x.id}`)}</span>
          </button>
        ))}
      </div>
      <Body />
    </div>
  );
}
