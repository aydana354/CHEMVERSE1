import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ELEMENTS } from '../data/elements';
import type { Category, ElementData } from '../data/types';
import { CAT_COLOR, CAT_ORDER, scaleColor } from '../lib/cats';
import { elementUrl, QR } from '../lib/qr';
import { num, useLang } from '../i18n';
import { ElementThumb } from './ElementVisual';
import { tempStr } from '../lib/format';

type Mode = 'cat' | 'en' | 'dens' | 'ie' | 'melt' | 'crust';

const MODES: Mode[] = ['cat', 'en', 'dens', 'ie', 'melt', 'crust'];

function modeValue(el: ElementData, mode: Mode): number | null {
  switch (mode) {
    case 'en':
      return el.en;
    case 'dens':
      return el.dens;
    case 'ie':
      return el.ie;
    case 'melt':
      return el.melt;
    case 'crust':
      return el.crust === null ? null : Math.log10(el.crust + 0.001);
    default:
      return null;
  }
}

/** Координаты в сетке: периоды 1–7, f-блок отдельными рядами. */
function pos(el: ElementData) {
  if (el.z >= 57 && el.z <= 71) return { row: 10, col: 4 + (el.z - 57) };
  if (el.z >= 89 && el.z <= 103) return { row: 11, col: 4 + (el.z - 89) };
  return { row: el.period + 1, col: el.group + 1 };
}

export function PeriodicTable({ compact = false }: { compact?: boolean }) {
  const { t, L, lang } = useLang();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Category | null>(null);
  const [period, setPeriod] = useState(0);
  const [block, setBlock] = useState('');
  const [state, setState] = useState('');
  const [mode, setMode] = useState<Mode>('cat');
  const [compare, setCompare] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [study, setStudy] = useState(false);
  const [hover, setHover] = useState<{ g: number; p: number } | null>(null);

  const range = useMemo(() => {
    const vals = ELEMENTS.map((e) => modeValue(e, mode)).filter((v): v is number => v !== null && Number.isFinite(v));
    return { min: Math.min(...vals), max: Math.max(...vals) };
  }, [mode]);

  const needle = q.trim().toLowerCase();

  const matches = (el: ElementData) => {
    if (cat && el.cat !== cat) return false;
    if (period && el.period !== period) return false;
    if (block && el.block !== block) return false;
    if (state && el.state !== state) return false;
    if (needle) {
      const hay = `${el.z} ${el.sym} ${L(el.name)} ${el.name.ru} ${el.name.en} ${el.name.kk}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  };

  const found = ELEMENTS.filter(matches).length;

  const togglePick = (sym: string) => {
    setPicked((prev) => (prev.includes(sym) ? prev.filter((s) => s !== sym) : prev.length >= 3 ? [...prev.slice(1), sym] : [...prev, sym]));
  };

  const reset = () => {
    setQ('');
    setCat(null);
    setPeriod(0);
    setBlock('');
    setState('');
    setPicked([]);
  };

  const random = () => {
    const el = ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)];
    nav(`/e/${el.sym}`);
  };

  const compareRows: { key: string; get: (el: ElementData) => string }[] = [
    { key: 'el.z', get: (el) => String(el.z) },
    { key: 'el.mass', get: (el) => num(el.mass, 4, lang) },
    { key: 'el.cat', get: (el) => t(`cat.${el.cat}`) },
    { key: 'el.group', get: (el) => (el.group ? String(el.group) : '—') },
    { key: 'el.period', get: (el) => String(el.period) },
    { key: 'el.state', get: (el) => t(`state.${el.state}`) },
    { key: 'el.en', get: (el) => (el.en === null ? '—' : num(el.en, 2, lang)) },
    { key: 'el.dens', get: (el) => (el.dens === null ? '—' : `${num(el.dens, 3, lang)} г/см³`) },
    { key: 'el.melt', get: (el) => tempStr(el.melt, lang) },
    { key: 'el.boil', get: (el) => tempStr(el.boil, lang) },
    { key: 'el.ox', get: (el) => el.ox.join(', ') },
  ];

  return (
    <div className={`pt ${compact ? 'pt--compact' : ''}`}>
      <div className="pt-toolbar">
        <label className="pt-search">
          <span aria-hidden="true">⌕</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t('table.search')}
            aria-label={t('table.search')}
          />
        </label>
        <div className="pt-toolbar__row">
          <button type="button" className="btn btn--ghost btn--sm" onClick={random}>⚛ {t('table.random')}</button>
          <button
            type="button"
            className={`btn btn--ghost btn--sm ${compare ? 'is-on' : ''}`}
            onClick={() => setCompare((v) => !v)}
            aria-pressed={compare}
          >
            ⇄ {t('table.compare')}
          </button>
          <button
            type="button"
            className={`btn btn--ghost btn--sm ${study ? 'is-on' : ''}`}
            onClick={() => setStudy((v) => !v)}
            aria-pressed={study}
          >
            ◐ {t('table.study')}
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={reset}>↺ {t('table.reset')}</button>
        </div>
      </div>

      <div className="pt-filters">
        <div className="pt-modes" role="group" aria-label={t('table.mode')}>
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              className={`chip ${mode === m ? 'is-on' : ''}`}
              onClick={() => setMode(m)}
            >
              {t(`mode.${m}`)}
            </button>
          ))}
        </div>
        <div className="pt-selects">
          <select value={period} onChange={(e) => setPeriod(Number(e.target.value))} aria-label={t('table.period')}>
            <option value={0}>{t('table.period')}: {t('table.all')}</option>
            {[1, 2, 3, 4, 5, 6, 7].map((p) => (
              <option key={p} value={p}>{t('table.period')} {p}</option>
            ))}
          </select>
          <select value={block} onChange={(e) => setBlock(e.target.value)} aria-label={t('table.block')}>
            <option value="">{t('table.block')}: {t('table.all')}</option>
            {['s', 'p', 'd', 'f'].map((b) => (
              <option key={b} value={b}>{b}-{t('table.block')}</option>
            ))}
          </select>
          <select value={state} onChange={(e) => setState(e.target.value)} aria-label={t('table.state')}>
            <option value="">{t('table.state')}: {t('table.all')}</option>
            {['solid', 'liquid', 'gas', 'unknown'].map((s) => (
              <option key={s} value={s}>{t(`state.${s}`)}</option>
            ))}
          </select>
          <span className="pt-found">{t('table.found')}: <b>{found}</b> / 118</span>
        </div>
      </div>

      <div className="pt-legend">
        {CAT_ORDER.map((c) => (
          <button
            key={c}
            type="button"
            className={`pt-legend__item ${cat === c ? 'is-on' : ''}`}
            onClick={() => setCat(cat === c ? null : c)}
            style={{ background: CAT_COLOR[c].bg, borderColor: CAT_COLOR[c].edge, color: CAT_COLOR[c].ink }}
          >
            {t(`cat.${c}`)}
          </button>
        ))}
      </div>

      {compare && <p className="pt-hint">{t('table.compareHint')}</p>}
      {study && <p className="pt-hint">{t('table.studyHint')}</p>}

      <div className="pt-scroll">
        <div className="pt-grid" role="table" aria-label={t('table.title')}>
          <span className="pt-corner" style={{ gridColumn: 1, gridRow: 1 }} />
          {Array.from({ length: 18 }, (_, i) => (
            <span key={`g${i}`} className="pt-gnum" style={{ gridColumn: i + 2, gridRow: 1 }}>
              {i + 1}
            </span>
          ))}
          {[1, 2, 3, 4, 5, 6, 7].map((p) => (
            <span key={`p${p}`} className="pt-pnum" style={{ gridColumn: 1, gridRow: p + 1 }}>
              {p}
            </span>
          ))}
          <span className="pt-series-note" style={{ gridColumn: 2, gridRow: 10 }}>57–71</span>
          <span className="pt-series-note" style={{ gridColumn: 2, gridRow: 11 }}>89–103</span>

          {ELEMENTS.map((el) => {
            const { row, col } = pos(el);
            const on = matches(el);
            const v = modeValue(el, mode);
            const tNorm = v === null ? 0 : (v - range.min) / (range.max - range.min || 1);
            const bg = mode === 'cat' ? CAT_COLOR[el.cat].bg : scaleColor(tNorm);
            const isPicked = picked.includes(el.sym);
            const dim =
              (hover && !on) ||
              (hover && on && hover.g && el.group !== hover.g && hover.p && el.period !== hover.p);
            return (
              <Link
                key={el.sym}
                to={`/e/${el.sym}`}
                className={`pt-cell ${on ? '' : 'is-dim'} ${isPicked ? 'is-picked' : ''} ${dim ? 'is-faded' : ''}`}
                style={{
                  gridColumn: col,
                  gridRow: row,
                  background: bg,
                  borderColor: CAT_COLOR[el.cat].edge,
                  color: CAT_COLOR[el.cat].ink,
                }}
                title={`${el.name.ru} · ${el.sym} · ${el.z}`}
                onMouseEnter={() => setHover({ g: el.group, p: el.period })}
                onMouseLeave={() => setHover(null)}
                onClick={(e) => {
                  if (compare) {
                    e.preventDefault();
                    togglePick(el.sym);
                  }
                }}
              >
                <span className="pt-cell__top">
                  <b className="pt-cell__z">{el.z}</b>
                  <i className={`pt-cell__dot pt-cell__dot--${el.state}`} aria-hidden="true" />
                </span>
                {!study && <ElementThumb el={el} height={compact ? 16 : 22} />}
                <span className="pt-cell__sym">{el.sym}</span>
                {!study && <span className="pt-cell__name">{L(el.name)}</span>}
                {!study && <span className="pt-cell__mass">{num(el.mass, 3, lang)}</span>}
                {!study && !compact && (
                  <QR value={elementUrl(el.sym)} size={34} margin={1} className="pt-cell__qr" title={`${el.sym} QR`} />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      <p className="pt-qr-note">{t('table.qrNote')}</p>

      {compare && picked.length > 0 && (
        <div className="pt-compare">
          <div className="pt-compare__head">
            <h4>{t('table.compare')}</h4>
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setPicked([])}>✕</button>
          </div>
          <div className="pt-compare__scroll">
            <table>
              <thead>
                <tr>
                  <th />
                  {picked.map((s) => {
                    const el = ELEMENTS.find((x) => x.sym === s);
                    return el ? <th key={s}><Link to={`/e/${s}`}>{el.sym}</Link></th> : null;
                  })}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((r) => (
                  <tr key={r.key}>
                    <th>{t(r.key)}</th>
                    {picked.map((s) => {
                      const el = ELEMENTS.find((x) => x.sym === s);
                      return el ? <td key={s}>{r.get(el)}</td> : null;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
