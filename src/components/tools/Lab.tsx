import { useMemo, useState } from 'react';
import { useLang } from '../../i18n';
import { molarMassOf } from './Tools';
import { precipitateColor, precipitateFormula, solubility } from '../../data/solubility';

type Species = {
  id: string;
  name: { ru: string; kk: string; en: string };
  formula: string;
  cation: string;
  anion: string;
  /** 0 — кислота, 1 — основание, 2 — соль */
  kind: 0 | 1 | 2;
  ph: number;
  color: string;
};

const SPECIES: Species[] = [
  { id: 'hcl', name: { ru: 'Соляная кислота', kk: 'Тұз қышқылы', en: 'Hydrochloric acid' }, formula: 'HCl', cation: 'H⁺', anion: 'Cl⁻', kind: 0, ph: 1, color: '#eef6ff' },
  { id: 'h2so4', name: { ru: 'Серная кислота', kk: 'Күкірт қышқылы', en: 'Sulfuric acid' }, formula: 'H₂SO₄', cation: 'H⁺', anion: 'SO₄²⁻', kind: 0, ph: 1, color: '#f0f7ff' },
  { id: 'ch3cooh', name: { ru: 'Уксусная кислота', kk: 'Сірке қышқылы', en: 'Acetic acid' }, formula: 'CH₃COOH', cation: 'H⁺', anion: 'CH₃COO⁻', kind: 0, ph: 3, color: '#f7fbff' },
  { id: 'naoh', name: { ru: 'Гидроксид натрия', kk: 'Натрий гидроксиді', en: 'Sodium hydroxide' }, formula: 'NaOH', cation: 'Na⁺', anion: 'OH⁻', kind: 1, ph: 13, color: '#f2fbf8' },
  { id: 'koh', name: { ru: 'Гидроксид калия', kk: 'Калий гидроксиді', en: 'Potassium hydroxide' }, formula: 'KOH', cation: 'K⁺', anion: 'OH⁻', kind: 1, ph: 13, color: '#f2fbf8' },
  { id: 'nh3', name: { ru: 'Раствор аммиака', kk: 'Аммиак ерітіндісі', en: 'Ammonia solution' }, formula: 'NH₃·H₂O', cation: 'NH₄⁺', anion: 'OH⁻', kind: 1, ph: 11, color: '#f6fbfa' },
  { id: 'nacl', name: { ru: 'Хлорид натрия', kk: 'Натрий хлориді', en: 'Sodium chloride' }, formula: 'NaCl', cation: 'Na⁺', anion: 'Cl⁻', kind: 2, ph: 7, color: '#f8fbff' },
  { id: 'agno3', name: { ru: 'Нитрат серебра', kk: 'Күміс нитраты', en: 'Silver nitrate' }, formula: 'AgNO₃', cation: 'Ag⁺', anion: 'NO₃⁻', kind: 2, ph: 6, color: '#fbfbff' },
  { id: 'bacl2', name: { ru: 'Хлорид бария', kk: 'Барий хлориді', en: 'Barium chloride' }, formula: 'BaCl₂', cation: 'Ba²⁺', anion: 'Cl⁻', kind: 2, ph: 7, color: '#f8fbff' },
  { id: 'cuso4', name: { ru: 'Сульфат меди(II)', kk: 'Мыс(II) сульфаты', en: 'Copper(II) sulfate' }, formula: 'CuSO₄', cation: 'Cu²⁺', anion: 'SO₄²⁻', kind: 2, ph: 4, color: '#cfe8fb' },
  { id: 'fecl3', name: { ru: 'Хлорид железа(III)', kk: 'Темір(III) хлориді', en: 'Iron(III) chloride' }, formula: 'FeCl₃', cation: 'Fe³⁺', anion: 'Cl⁻', kind: 2, ph: 2, color: '#f6e3c8' },
  { id: 'na2co3', name: { ru: 'Карбонат натрия', kk: 'Натрий карбонаты', en: 'Sodium carbonate' }, formula: 'Na₂CO₃', cation: 'Na⁺', anion: 'CO₃²⁻', kind: 2, ph: 11, color: '#f7fbff' },
  { id: 'ki', name: { ru: 'Иодид калия', kk: 'Калий иодиді', en: 'Potassium iodide' }, formula: 'KI', cation: 'K⁺', anion: 'I⁻', kind: 2, ph: 7, color: '#fbfaf2' },
  { id: 'pbno3', name: { ru: 'Нитрат свинца(II)', kk: 'Қорғасын(II) нитраты', en: 'Lead(II) nitrate' }, formula: 'Pb(NO₃)₂', cation: 'Pb²⁺', anion: 'NO₃⁻', kind: 2, ph: 5, color: '#fafbfb' },
];

const GAS_FORMERS = ['CO₃²⁻', 'HCO₃⁻'];

type Result = {
  precip: { formula: string; color: string; mass: number } | null;
  gas: { formula: string; volume: number } | null;
  ph: number;
  heat: 'exo' | 'endo' | 'none';
  eq: string[];
  note: { ru: string; kk: string; en: string };
};

export function VirtualLab() {
  const { t, L, lang } = useLang();
  const [a, setA] = useState('hcl');
  const [b, setB] = useState('naoh');
  const [va, setVa] = useState('20');
  const [vb, setVb] = useState('20');
  const [ca, setCa] = useState('0.1');
  const [cb, setCb] = useState('0.1');
  const [log, setLog] = useState<string[]>([]);
  const [mode, setMode] = useState<'mix' | 'electro' | 'thermal'>('mix');

  const sa = SPECIES.find((s) => s.id === a)!;
  const sb = SPECIES.find((s) => s.id === b)!;
  const nA = (parseFloat(va) / 1000) * parseFloat(ca);
  const nB = (parseFloat(vb) / 1000) * parseFloat(cb);

  const result = useMemo<Result | null>(() => {
    if (!(nA > 0) || !(nB > 0)) return null;
    const eq: string[] = [];
    const totalV = (parseFloat(va) + parseFloat(vb)) / 1000;

    // 1. Кислота + основание
    if (sa.kind === 0 && sb.kind === 1) {
      const acid = sa.cation === 'H⁺' ? sa : sb;
      const base = sa.kind === 1 ? sa : sb;
      const nAcid = acid === sa ? nA : nB;
      const nBase = base === sa ? nA : nB;
      const diff = nAcid - nBase;
      const ph = Math.abs(diff) < 1e-9 ? 7 : diff > 0 ? -Math.log10(diff / totalV) : 14 + Math.log10(-diff / totalV);
      eq.push(`${acid.formula} + ${base.formula} → ${base.cation}${acid.anion === 'Cl⁻' ? 'Cl' : acid.anion === 'SO₄²⁻' ? '₂SO₄' : 'CH₃COO'} + H₂O`);
      return {
        precip: null, gas: null, ph, heat: 'exo', eq,
        note: {
          ru: 'Реакция нейтрализации: H⁺ + OH⁻ → H₂O. Теплота выделяется (~57,3 кДж/моль).',
          kk: 'Бейтараптану реакциясы: H⁺ + OH⁻ → H₂O. Жылу бөлінеді (~57,3 кДж/моль).',
          en: 'Neutralisation: H⁺ + OH⁻ → H₂O, releasing about 57.3 kJ/mol.',
        },
      };
    }

    // 2. Осадок
    const cation = sa.kind === 2 ? sa.cation : sb.kind === 2 ? sb.cation : sa.cation;
    const anion = sa.anion !== 'Cl⁻' && sa.anion !== 'NO₃⁻' && sa.anion !== 'SO₄²⁻'
      ? sa.anion
      : sb.anion !== 'Cl⁻' && sb.anion !== 'NO₃⁻' && sb.anion !== 'SO₄²⁻'
        ? sb.anion
        : sb.anion;

    const sol = solubility(cation, anion);
    if (sol === 'i' || sol === 'sl') {
      const formula = precipitateFormula(cation, anion);
      const M = molarMassOf(formula) ?? 100;
      const mass = Math.min(nA, nB) * M;
      eq.push(`${sa.formula} + ${sb.formula} → ${formula}↓ + ...`);
      return {
        precip: { formula, color: precipitateColor(cation, anion), mass },
        gas: null,
        ph: (sa.ph + sb.ph) / 2,
        heat: 'none',
        eq,
        note: {
          ru: 'Ионный обмен: образуется нерастворимое соединение, оно выпадает в осадок.',
          kk: 'Ион алмасу: ерімейтін қосылыс түзіліп, тұнбаға түседі.',
          en: 'Ion exchange: an insoluble compound forms and precipitates.',
        },
      };
    }

    // 3. Газ
    const carbonate = sa.anion === 'CO₃²⁻' ? sa : sb.anion === 'CO₃²⁻' ? sb : null;
    const acid = sa.kind === 0 ? sa : sb.kind === 0 ? sb : null;
    if (carbonate && acid && GAS_FORMERS.includes(carbonate.anion)) {
      const nGas = Math.min(nA, nB);
      eq.push(`${carbonate.formula} + 2${acid.formula} → CO₂↑ + H₂O + ...`);
      return {
        precip: null,
        gas: { formula: 'CO₂', volume: nGas * 22.414 },
        ph: 5,
        heat: 'none',
        eq,
        note: {
          ru: 'Выделение газа: угольная кислота неустойчива и распадается на CO₂ и H₂O.',
          kk: 'Газ бөлінуі: көмір қышқылы тұрақсыз, CO₂ мен H₂O-ға ыдырайды.',
          en: 'Gas evolution: carbonic acid is unstable and decomposes into CO₂ and H₂O.',
        },
      };
    }

    return {
      precip: null, gas: null, ph: (sa.ph + sb.ph) / 2, heat: 'none', eq,
      note: {
        ru: 'Видимых признаков реакции нет: все возможные ионы остаются в растворе.',
        kk: 'Реакцияның көрінетін белгісі жоқ: барлық иондар ерітіндіде қалады.',
        en: 'No visible reaction: all possible ions stay in solution.',
      },
    };
  }, [sa, sb, nA, nB, va, vb]);

  const addLog = () => {
    if (!result) return;
    const line = `${sa.formula} + ${sb.formula} → pH ${result.ph.toFixed(2)}${
      result.precip ? ` · ${result.precip.formula}↓ ${result.precip.mass.toFixed(2)} г` : ''
    }${result.gas ? ` · ${result.gas.formula}↑ ${result.gas.volume.toFixed(2)} л` : ''}`;
    setLog((l) => [line, ...l].slice(0, 8));
  };

  return (
    <div className="lab">
      <div className="tabs">
        <button type="button" className={mode === 'mix' ? 'tab tab--on' : 'tab'} onClick={() => setMode('mix')}>
          {t('lab.mix')}
        </button>
        <button type="button" className={mode === 'electro' ? 'tab tab--on' : 'tab'} onClick={() => setMode('electro')}>
          {t('lab.electro')}
        </button>
        <button type="button" className={mode === 'thermal' ? 'tab tab--on' : 'tab'} onClick={() => setMode('thermal')}>
          {t('lab.thermal')}
        </button>
      </div>

      {mode === 'mix' && (
        <>
          <div className="lab__bench">
            <div className="lab__vessel">
              <div className="lab__glass" style={{ background: `linear-gradient(180deg, #ffffffcc, ${sa.color})` }}>
                <span className="lab__level" style={{ height: `${Math.min(90, parseFloat(va))}%` }} />
                <div className="lab__label">{sa.formula}</div>
              </div>
              <label className="field">
                <span>{t('lab.acid')}</span>
                <select value={a} onChange={(e) => setA(e.target.value)}>
                  {SPECIES.map((s) => <option key={s.id} value={s.id}>{L(s.name)} · {s.formula}</option>)}
                </select>
              </label>
              <div className="tool__row">
                <label className="field"><span>V (мл)</span><input type="number" value={va} onChange={(e) => setVa(e.target.value)} /></label>
                <label className="field"><span>c (моль/л)</span><input type="number" step="0.01" value={ca} onChange={(e) => setCa(e.target.value)} /></label>
              </div>
            </div>

            <div className="lab__plus">+</div>

            <div className="lab__vessel">
              <div className="lab__glass" style={{ background: `linear-gradient(180deg, #ffffffcc, ${sb.color})` }}>
                <span className="lab__level" style={{ height: `${Math.min(90, parseFloat(vb))}%` }} />
                <div className="lab__label">{sb.formula}</div>
              </div>
              <label className="field">
                <span>{t('lab.base')}</span>
                <select value={b} onChange={(e) => setB(e.target.value)}>
                  {SPECIES.map((s) => <option key={s.id} value={s.id}>{L(s.name)} · {s.formula}</option>)}
                </select>
              </label>
              <div className="tool__row">
                <label className="field"><span>V (мл)</span><input type="number" value={vb} onChange={(e) => setVb(e.target.value)} /></label>
                <label className="field"><span>c (моль/л)</span><input type="number" step="0.01" value={cb} onChange={(e) => setCb(e.target.value)} /></label>
              </div>
            </div>
          </div>

          <div className="lab__result">
            <div className="lab__beaker" style={{ background: result?.precip ? result.precip.color : '#eef6ff' }}>
              <span className="lab__ph">pH {result ? result.ph.toFixed(2) : '—'}</span>
              {result?.precip && <i className="lab__sediment" style={{ background: result.precip.color }} />}
              {result?.gas && <span className="lab__bubbles">◦ ◦ ◦</span>}
            </div>
            <div className="lab__read">
              {result ? (
                <>
                  <p className="mono">{result.eq[0] ?? '—'}</p>
                  <p>{L(result.note)}</p>
                  {result.precip && (
                    <p><b>{t('lab.precip')}:</b> {result.precip.formula} · {result.precip.mass.toFixed(2)} г</p>
                  )}
                  {result.gas && (
                    <p><b>CO₂:</b> {result.gas.volume.toFixed(2)} л (н.у.)</p>
                  )}
                  {!result.precip && !result.gas && <p className="note">{t('lab.noPrecip')}</p>}
                  <button type="button" className="btn btn--primary" onClick={addLog}>{t('lab.add')}</button>
                </>
              ) : <p className="note">{t('lab.simNote')}</p>}
            </div>
          </div>

          <p className="note">{t('lab.simNote')}</p>

          {log.length > 0 && (
            <div className="lab__log">
              <h4>{t('lab.log')}</h4>
              <ol>{log.map((l, i) => <li key={i} className="mono">{l}</li>)}</ol>
            </div>
          )}
        </>
      )}

      {mode === 'electro' && <Electro />}
      {mode === 'thermal' && <Thermal />}

      <p className="note">{t('lab.simNote')}</p>
      {lang === 'en' && <p className="note">Simulation only: no real chemicals, no laboratory instructions.</p>}
    </div>
  );
}

function Electro() {
  const { t, L } = useLang();
  const [salt, setSalt] = useState<'nacl' | 'cuso4'>('cuso4');
  const data = salt === 'cuso4'
    ? {
        eq: '2CuSO₄ + 2H₂O →(электролиз) 2Cu + O₂↑ + 2H₂SO₄',
        cathode: { ru: 'Катод (−): Cu²⁺ + 2e⁻ → Cu⁰ (медное покрытие)', kk: 'Катод (−): Cu²⁺ + 2e⁻ → Cu⁰ (мыс қаптамасы)', en: 'Cathode (−): Cu²⁺ + 2e⁻ → Cu⁰ (copper plating)' },
        anode: { ru: 'Анод (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺', kk: 'Анод (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺', en: 'Anode (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺' },
        note: { ru: 'Медь восстанавливается на катоде, на аноде выделяется кислород; раствор подкисляется.', kk: 'Мыс катодта тотықсызданады, анодта оттегі бөлінеді; ерітінді қышқылданады.', en: 'Copper is reduced at the cathode, oxygen evolves at the anode and the solution becomes acidic.' },
      }
    : {
        eq: '2NaCl + 2H₂O →(электролиз) 2NaOH + H₂↑ + Cl₂↑',
        cathode: { ru: 'Катод (−): 2H₂O + 2e⁻ → H₂↑ + 2OH⁻', kk: 'Катод (−): 2H₂O + 2e⁻ → H₂↑ + 2OH⁻', en: 'Cathode (−): 2H₂O + 2e⁻ → H₂↑ + 2OH⁻' },
        anode: { ru: 'Анод (+): 2Cl⁻ − 2e⁻ → Cl₂↑', kk: 'Анод (+): 2Cl⁻ − 2e⁻ → Cl₂↑', en: 'Anode (+): 2Cl⁻ − 2e⁻ → Cl₂↑' },
        note: { ru: 'Промышленный электролиз раствора: водород и хлор, в растворе остаётся щёлочь.', kk: 'Ерітіндінің өнеркәсіптік электролизі: сутек пен хлор, ерітіндіде сілті қалады.', en: 'Industrial brine electrolysis: hydrogen and chlorine, leaving alkali in solution.' },
      };

  return (
    <div className="electro">
      <div className="tabs tabs--sm">
        <button type="button" className={salt === 'cuso4' ? 'tab tab--on' : 'tab'} onClick={() => setSalt('cuso4')}>CuSO₄</button>
        <button type="button" className={salt === 'nacl' ? 'tab tab--on' : 'tab'} onClick={() => setSalt('nacl')}>NaCl</button>
      </div>
      <div className="electro__cell">
        <div className="electro__beaker">
          <span className="electro__electrode electro__electrode--c" />
          <span className="electro__electrode electro__electrode--a" />
          <span className="electro__ions">{salt === 'cuso4' ? 'Cu²⁺  SO₄²⁻' : 'Na⁺  Cl⁻'}</span>
        </div>
        <div>
          <p className="mono">{data.eq}</p>
          <p>{L(data.cathode)}</p>
          <p>{L(data.anode)}</p>
          <p className="note">{L(data.note)}</p>
          <p className="note">{t('lab.simNote')}</p>
        </div>
      </div>
    </div>
  );
}

function Thermal() {
  const { t, L } = useLang();
  const [r, setR] = useState<'neutral' | 'dissolve' | 'combust'>('neutral');
  const data = {
    neutral: {
      eq: 'HCl + NaOH → NaCl + H₂O, ΔH ≈ −57,3 кДж/моль',
      heat: 'exo' as const,
      note: { ru: 'Нейтрализация всегда экзотермична: связи в воде прочнее, чем в ионах.', kk: 'Бейтараптану әрқашан экзотермиялық: судағы байланыстар иондарға қарағанда берік.', en: 'Neutralisation is always exothermic: bonds in water are stronger than in the ions.' },
    },
    dissolve: {
      eq: 'NH₄NO₃ (тв) + H₂O → NH₄⁺ + NO₃⁻, ΔH ≈ +25 кДж/моль',
      heat: 'endo' as const,
      note: { ru: 'Растворение нитрата аммония поглощает тепло — раствор охлаждается.', kk: 'Аммоний нитратының еруі жылу сіңіреді — ерітінді суиды.', en: 'Dissolving ammonium nitrate absorbs heat, so the solution cools.' },
    },
    combust: {
      eq: 'CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH ≈ −890 кДж/моль',
      heat: 'exo' as const,
      note: { ru: 'Горение метана: сильный экзотермический процесс, основа бытового газа.', kk: 'Метанның жануы: күшті экзотермиялық процесс, тұрмыстық газдың негізі.', en: 'Methane combustion is strongly exothermic and underpins domestic gas.' },
    },
  }[r];

  return (
    <div className="thermal">
      <div className="tabs tabs--sm">
        <button type="button" className={r === 'neutral' ? 'tab tab--on' : 'tab'} onClick={() => setR('neutral')}>HCl + NaOH</button>
        <button type="button" className={r === 'dissolve' ? 'tab tab--on' : 'tab'} onClick={() => setR('dissolve')}>NH₄NO₃</button>
        <button type="button" className={r === 'combust' ? 'tab tab--on' : 'tab'} onClick={() => setR('combust')}>CH₄</button>
      </div>
      <div className="thermal__vis">
        <div className={data.heat === 'exo' ? 'thermo thermo--hot' : 'thermo thermo--cold'}>
          <span>{data.heat === 'exo' ? '▲' : '▼'}</span>
          <b>{data.heat === 'exo' ? t('lab.exo') : t('lab.endo')}</b>
        </div>
        <div>
          <p className="mono">{data.eq}</p>
          <p>{L(data.note)}</p>
          <p className="note">{t('lab.simNote')}</p>
        </div>
      </div>
    </div>
  );
}
