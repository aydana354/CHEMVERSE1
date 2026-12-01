import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ELEMENTS } from '../data/elements';
import { REACTIONS } from '../data/reactions';
import { MINERALS } from '../data/minerals';
import { CONNECTIONS } from '../data/connections';
import {
  USES, MINERALS as MIN_LEX, BIO_ROLES, TOX_LEVELS, CRYSTALS, MAGNETIC,
} from '../data/lexicon';
import { Atom3D, ShellDiagram, OrbitalDiagram } from '../components/Atom3D';
import { ElementPhoto, ElementGlyph, photoOf } from '../components/ElementVisual';
import { QR, elementUrl } from '../lib/qr';
import { tempStr, crustStr, fmt, valElectrons, appearanceOf, tintOf } from '../lib/format';
import { useLang } from '../i18n';

/* ---------- детерминированный «перемешиватель» для теста ---------- */
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function pickSome<T>(arr: T[], n: number, rnd: () => number, exclude?: T): T[] {
  const pool = arr.filter((x) => x !== exclude);
  const out: T[] = [];
  while (out.length < n && pool.length) {
    const i = Math.floor(rnd() * pool.length);
    out.push(pool.splice(i, 1)[0]);
  }
  return out;
}

export function ElementPage() {
  const { sym } = useParams();
  const { t, L, lang } = useLang();
  const el = ELEMENTS.find((e) => e.sym.toLowerCase() === (sym ?? '').toLowerCase());
  if (!el) return <Navigate to="/" replace />;

  const idx = ELEMENTS.findIndex((e) => e.sym === el.sym);
  const prev = ELEMENTS[idx - 1];
  const next = ELEMENTS[idx + 1];
  const photo = photoOf(el.sym);
  const tint = tintOf(el);

  const rx = useMemo(() => REACTIONS.filter((r) => r.elements.includes(el.sym)).slice(0, 8), [el.sym]);
  const conns = useMemo(
    () => CONNECTIONS.filter((c) => c.a === el.sym || c.b === el.sym),
    [el.sym],
  );
  const minIds = el.min.map((id) => MIN_LEX[id]).filter(Boolean);
  const catMinerals = MINERALS.filter((m) => m.elements.includes(el.sym));

  const max = useMemo(() => {
    const vals = (k: 'dens' | 'melt' | 'boil' | 'ie' | 'en') =>
      Math.max(...ELEMENTS.map((e) => e[k] ?? 0));
    return { dens: vals('dens'), melt: vals('melt'), boil: vals('boil'), ie: vals('ie'), en: vals('en') };
  }, []);

  const quiz = useMemo(() => buildQuiz(el.z, el.sym, t, L, lang), [el.z, el.sym, lang, t, L]);

  return (
    <article className="passport">
      <nav className="crumbs">
        <Link to="/">{t('nav.home')}</Link>
        <span>/</span>
        <a href="/#periodic">{t('nav.table')}</a>
        <span>/</span>
        <b>{el.sym}</b>
      </nav>

      {/* ---------- 1. Идентификация + фото + QR ---------- */}
      <header className="pass-head" style={{ ['--el-tint' as string]: tint }}>
        <div className="pass-id">
          <div className="pass-id__no">
            <span>{el.z}</span>
            <small>{t('el.z')}</small>
          </div>
          <div className="pass-id__sym">{el.sym}</div>
          <div className="pass-id__meta">
            <h1>{L(el.name)}</h1>
            <p>
              {el.mass} а.е.м. · {t(`cat.${el.cat}`)} · {t(`state.${el.state}`)}
            </p>
            <div className="pass-chips">
              <span className="chip chip--static">{t('el.group')} {el.group || '—'}</span>
              <span className="chip chip--static">{t('el.period')} {el.period}</span>
              <span className="chip chip--static">{el.block}-{t('el.block').toLowerCase()}</span>
              {el.radio && <span className="chip chip--warn">☢ {t('el.radio')}</span>}
            </div>
          </div>
        </div>

        <div className="pass-media">
          <ElementPhoto el={el} height={280} />
          <div className="pass-qr">
            <QR value={elementUrl(el.sym)} size={132} title={`QR · ${el.sym}`} />
            <div>
              <b>{t('el.qrPassport')}</b>
              <small>{t('el.scanMe')}</small>
              <code>{elementUrl(el.sym).replace(/^https?:\/\//, '')}</code>
            </div>
          </div>
        </div>
      </header>

      <dl className="quickfacts">
        <div><dt>{t('el.en')}</dt><dd>{el.en ?? '—'}</dd></div>
        <div><dt>{t('el.dens')}</dt><dd>{el.dens ? `${fmt(el.dens, 2, lang)} г/см³` : '—'}</dd></div>
        <div><dt>{t('el.melt')}</dt><dd>{tempStr(el.melt, lang)}</dd></div>
        <div><dt>{t('el.boil')}</dt><dd>{tempStr(el.boil, lang)}</dd></div>
        <div><dt>{t('el.crust')}</dt><dd>{crustStr(el.crust, lang)}</dd></div>
        <div><dt>{t('el.year')}</dt><dd>{el.year ?? t('el.ancient')}</dd></div>
      </dl>

      {el.z >= 104 && (
        <p className="note note--warn">
          <b>{t('el.superheavy')}.</b> {t('el.limited')}
        </p>
      )}

      {/* ---------- 2. Атом ---------- */}
      <section className="panel" id="atom">
        <header className="panel__head">
          <span className="kicker">01 · {t('el.atom3d')}</span>
          <h2>{t('el.atom3d')}</h2>
          <p>{t('el.atom3dNote')}</p>
        </header>

        <div className="atom-grid">
          <div className="atom-canvas">
            <Atom3D el={el} />
          </div>
          <div className="atom-facts">
            <ul className="kv">
              <li><span>{t('el.protons')}</span><b>{el.z}</b></li>
              <li><span>{t('el.neutrons')}</span><b>{Math.max(0, Math.round(el.mass) - el.z)}</b></li>
              <li><span>{t('el.electrons')}</span><b>{el.z}</b></li>
              <li><span>{t('el.cfg')}</span><b className="mono">{el.cfg}</b></li>
              <li><span>{t('el.shells')}</span><b className="mono">{el.sh.join(' · ')}</b></li>
              <li><span>{t('el.valence')}</span><b>{valElectrons(el)}</b></li>
              <li><span>{t('el.iso')}</span><b>{el.iso}</b></li>
              <li><span>{t('el.ions')}</span><b>{el.ions}</b></li>
              <li><span>{t('el.ox')}</span><b>{el.ox.join(', ')}</b></li>
            </ul>
            <div className="diagrams">
              <ShellDiagram el={el} size={250} />
              <OrbitalDiagram el={el} />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 3. Физические свойства ---------- */}
      <section className="panel" id="props">
        <header className="panel__head">
          <span className="kicker">02 · {t('el.passport')}</span>
          <h2>{t('el.passport')}: {t('el.dens')}, {t('el.melt')}, {t('el.boil')}</h2>
        </header>

        <div className="bars">
          <Bar label={t('el.dens')} value={el.dens} max={max.dens} unit="г/см³" lang={lang} log />
          <Bar label={t('el.melt')} value={el.melt} max={max.melt} unit="K" lang={lang} />
          <Bar label={t('el.boil')} value={el.boil} max={max.boil} unit="K" lang={lang} />
          <Bar label={t('el.ie')} value={el.ie} max={max.ie} unit="кДж/моль" lang={lang} />
          <Bar label={t('el.en')} value={el.en} max={max.en} unit="" lang={lang} />
        </div>

        <div className="prop-grid">
          <div className="prop"><span>{t('el.appearance')}</span><p>{appearanceOf(el, lang)}</p></div>
          <div className="prop"><span>{t('el.crystal')}</span><p>{el.crystal ? L(CRYSTALS[el.crystal]) || '—' : '—'}</p></div>
          <div className="prop"><span>{t('el.mag')}</span><p>{el.mag ? L(MAGNETIC[el.mag]) || '—' : '—'}</p></div>
          <div className="prop"><span>{t('el.hardness')}</span><p>{el.hardness ?? '—'}</p></div>
          <div className="prop"><span>{t('el.state')} (25 °C)</span><p>{t(`state.${el.state}`)}</p></div>
          <div className="prop"><span>{t('el.radio')}</span><p>{el.radio ? t('yes') : t('no')}</p></div>
        </div>
      </section>

      {/* ---------- 4. История ---------- */}
      <section className="panel" id="history">
        <header className="panel__head">
          <span className="kicker">03 · {t('el.year')}</span>
          <h2>{t('el.year')} · {t('el.by')}</h2>
        </header>
        <div className="history">
          <div className="history__year">
            <b>{el.year ?? '∞'}</b>
            <small>{el.year ? t('el.year') : t('el.ancient')}</small>
          </div>
          <div>
            <p><b>{t('el.by')}:</b> {el.by}</p>
            <p>{L(el.facts[0])}</p>
          </div>
        </div>
      </section>

      {/* ---------- 5. Химические свойства и реакции ---------- */}
      <section className="panel" id="chemistry">
        <header className="panel__head">
          <span className="kicker">04 · {t('el.reactions')}</span>
          <h2>{t('el.reactions')}</h2>
          <p>{t('el.ox')}: {el.ox.join(', ')} · {t('el.en')}: {el.en ?? '—'}</p>
        </header>

        {rx.length === 0 && <p className="note">{t('el.limited')}</p>}
        <div className="rx-grid">
          {rx.map((r) => (
            <article key={r.id} className="rx-card">
              <div className="rx-card__top">
                <span className="rx-type">{L(r.type)}</span>
                <span className="rx-eq">{r.equation}</span>
              </div>
              <h4>{L(r.title)}</h4>
              <p className="rx-cond"><b>{t('lab.result')}:</b> {L(r.conditions)}</p>
              <p>{L(r.observation)}</p>
              <details>
                <summary>{t('el.more')}</summary>
                <p>{L(r.explanation)}</p>
                {r.ionic && <p className="mono">{r.ionic}</p>}
                {r.netIonic && <p className="mono">{r.netIonic}</p>}
                {r.redox && (
                  <p className="mono">e⁻: {r.redox.balance} · {r.redox.oxidizer} / {r.redox.reducer}</p>
                )}
              </details>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- 6. Природа и минералы ---------- */}
      <section className="panel" id="nature">
        <header className="panel__head">
          <span className="kicker">05 · {t('el.minerals')}</span>
          <h2>{t('el.minerals')}</h2>
          <p>{t('el.crust')}: <b>{crustStr(el.crust, lang)}</b></p>
        </header>

        <div className="min-list">
          {minIds.map((m, i) => (
            <div key={`lex-${i}`} className="min-item">
              <b>{L(m.name)}</b>
              <code>{m.formula}</code>
              {m.note && <p>{L(m.note)}</p>}
            </div>
          ))}
          {catMinerals.map((m) => (
            <div key={m.id} className="min-item">
              <b>{L(m.name)}</b>
              <code>{m.formula}</code>
              <p>{L(m.system)} · {t('el.hardness')} {m.hardness} · {m.density} г/см³</p>
              <p>{L(m.use)}</p>
            </div>
          ))}
          {minIds.length === 0 && catMinerals.length === 0 && (
            <p className="note">{t('el.limited')}</p>
          )}
        </div>
      </section>

      {/* ---------- 7. Применение ---------- */}
      <section className="panel" id="uses">
        <header className="panel__head">
          <span className="kicker">06 · {t('el.uses')}</span>
          <h2>{t('el.uses')}</h2>
        </header>
        <div className="use-grid">
          {el.uses.map((u) => (
            <div key={u} className="use">
              <h4>{L(USES[u]?.name ?? USES[u]) || u}</h4>
              {USES[u]?.note && <p>{L(USES[u].note)}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- 8. Человек и экология ---------- */}
      <section className="panel" id="bio">
        <header className="panel__head">
          <span className="kicker">07 · {t('el.bio')}</span>
          <h2>{t('el.bio')}</h2>
        </header>
        <div className="bio-grid">
          <div className="prop"><span>{t('el.bio')}</span><p>{L(BIO_ROLES[el.bio]) || '—'}</p></div>
          <div className="prop"><span>{t('el.radio')}</span><p>{L(TOX_LEVELS[el.tox]) || '—'}</p></div>
        </div>
      </section>

      {/* ---------- 9. Связи ---------- */}
      <section className="panel" id="connections">
        <header className="panel__head">
          <span className="kicker">08 · {t('el.connections')}</span>
          <h2>{t('el.connections')}</h2>
        </header>
        <div className="conn-list">
          {conns.map((c) => {
            const other = c.a === el.sym ? c.b : c.a;
            const oe = ELEMENTS.find((e) => e.sym === other);
            return (
              <div key={c.id} className="conn-row">
                <span className="conn-row__pair">
                  <b>{c.a}</b><i>↔</i><b>{c.b}</b>
                </span>
                <div>
                  <code>{c.compound}</code>
                  <p>{L(c.note)}</p>
                </div>
                {oe && <Link className="link-arrow" to={`/e/${oe.sym}`}>{oe.sym} →</Link>}
              </div>
            );
          })}
          {conns.length === 0 && <p className="note">{t('el.limited')}</p>}
        </div>
      </section>

      {/* ---------- 10. Факты + тест ---------- */}
      <section className="panel" id="facts">
        <header className="panel__head">
          <span className="kicker">09 · {t('el.facts')}</span>
          <h2>{t('el.facts')}</h2>
        </header>
        <ul className="fact-list">
          {el.facts.map((f, i) => (
            <li key={i}><span>{String(i + 1).padStart(2, '0')}</span>{L(f)}</li>
          ))}
          <li><span>0{el.facts.length + 1}</span>{t('el.crust')}: {crustStr(el.crust, lang)}.</li>
          <li><span>0{el.facts.length + 2}</span>{t('el.cfg')}: {el.cfg}.</li>
          <li><span>0{el.facts.length + 3}</span>{t('el.ox')}: {el.ox.join(', ')}; {t('el.ions')}: {el.ions}.</li>
        </ul>

        <Quiz items={quiz} />
      </section>

      {/* ---------- 11. Медиа и источники ---------- */}
      <section className="panel" id="media">
        <header className="panel__head">
          <span className="kicker">10 · {t('el.video')}</span>
          <h2>{t('el.video')}</h2>
          <p>{t('el.videoNote')}</p>
        </header>
        <div className="media-links">
          <a className="media-link" target="_blank" rel="noopener noreferrer"
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent('periodic videos ' + el.name.en)}`}>
            <b>▶ Periodic Videos</b>
            <span>{el.name.en}</span>
          </a>
          <a className="media-link" target="_blank" rel="noopener noreferrer"
            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(el.name.en + ' element chemistry')}`}>
            <b>▶ YouTube</b>
            <span>{el.name.en} · chemistry</span>
          </a>
          {photo && (
            <a className="media-link" target="_blank" rel="noopener noreferrer" href={photo.page}>
              <b>◈ Wikimedia</b>
              <span>{photo.credit}</span>
            </a>
          )}
        </div>

        <h3 className="sub-h">{t('el.sources')}</h3>
        <ul className="src-list">
          <li><a href={`https://pubchem.ncbi.nlm.nih.gov/element/${el.z}`} target="_blank" rel="noopener noreferrer">PubChem · {el.sym}</a></li>
          <li><a href={`https://en.wikipedia.org/wiki/${encodeURIComponent(el.name.en)}`} target="_blank" rel="noopener noreferrer">Wikipedia · {el.name.en}</a></li>
          <li><a href={`https://www.rsc.org/periodic-table/element/${el.z}/${el.name.en.toLowerCase()}`} target="_blank" rel="noopener noreferrer">Royal Society of Chemistry · {el.sym}</a></li>
          <li><a href="https://www.nist.gov/pml/periodic-table-elements" target="_blank" rel="noopener noreferrer">NIST · Atomic data</a></li>
        </ul>
        <p className="note">{t('el.sourcesNote')}</p>
      </section>

      {/* ---------- 12. Соседи ---------- */}
      <nav className="pass-nav">
        {prev ? (
          <Link to={`/e/${prev.sym}`} className="pass-nav__item">
            <small>← {t('el.back')}</small>
            <b>{prev.sym} · {L(prev.name)}</b>
          </Link>
        ) : <span />}
        {next ? (
          <Link to={`/e/${next.sym}`} className="pass-nav__item pass-nav__item--r">
            <small>{t('el.neighbours')} →</small>
            <b>{next.sym} · {L(next.name)}</b>
          </Link>
        ) : <span />}
      </nav>

      <div className="pass-cta">
        <ElementGlyph el={el} size={64} />
        <p>{t('el.passport')} · {el.sym}</p>
        <a className="btn btn--ghost" href="/#periodic">{t('nav.table')} →</a>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */

function Bar({
  label, value, max, unit, lang, log = false,
}: { label: string; value: number | null; max: number; unit: string; lang: 'kk' | 'ru' | 'en'; log?: boolean }) {
  const pct = value == null ? 0 : Math.max(2, Math.min(100, (log ? Math.sqrt(value) / Math.sqrt(max) : value / max) * 100));
  return (
    <div className="bar">
      <div className="bar__head">
        <span>{label}</span>
        <b>{value == null ? '—' : `${fmt(value, value < 10 ? 3 : 2, lang)} ${unit}`}</b>
      </div>
      <div className="bar__track"><i style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

type QuizItem = { q: string; opts: string[]; correct: number; why: string };

function buildQuiz(
  z: number,
  sym: string,
  t: (k: string) => string,
  L: (v: { kk: string; ru: string; en: string } | undefined | null) => string,
  lang: 'kk' | 'ru' | 'en',
): QuizItem[] {
  const el = ELEMENTS.find((e) => e.z === z)!;
  const rnd = seeded(z * 977 + 13);
  const items: QuizItem[] = [];

  const syms = pickSome(ELEMENTS.map((e) => e.sym), 3, rnd, sym);
  const symOpts = [sym, ...syms].sort(() => rnd() - 0.5);
  items.push({
    q: `${t('el.z')} ${z} — ${t('el.passport')}?`,
    opts: symOpts,
    correct: symOpts.indexOf(sym),
    why: `${sym} · ${L(el.name)}`,
  });

  const nums = pickSome(ELEMENTS.map((e) => e.z), 3, rnd, z);
  const numOpts = [z, ...nums].sort(() => rnd() - 0.5).map(String);
  items.push({
    q: `${sym} — ${t('el.z')}?`,
    opts: numOpts,
    correct: numOpts.indexOf(String(z)),
    why: `${sym} = ${z}`,
  });

  const names = pickSome(ELEMENTS.map((e) => L(e.name)), 3, rnd, L(el.name));
  const nameOpts = [L(el.name), ...names].sort(() => rnd() - 0.5);
  items.push({
    q: `${sym} — ${t('el.cat')}?`,
    opts: nameOpts,
    correct: nameOpts.indexOf(L(el.name)),
    why: L(el.name),
  });

  const perOpts = [1, 2, 3, 4, 5, 6, 7].filter((p) => p !== el.period);
  const perPick = pickSome(perOpts, 3, rnd);
  const perAll = [el.period, ...perPick].sort(() => rnd() - 0.5).map(String);
  items.push({
    q: `${sym} — ${t('el.period')}?`,
    opts: perAll,
    correct: perAll.indexOf(String(el.period)),
    why: `${t('el.period')} ${el.period}`,
  });

  const catOpts = ['alkali', 'alkaline', 'transition', 'post', 'metalloid', 'nonmetal', 'halogen', 'noble', 'lanthanide', 'actinide']
    .filter((c) => c !== el.cat);
  const catPick = pickSome(catOpts, 3, rnd);
  const catAll = [el.cat, ...catPick].sort(() => rnd() - 0.5).map((c) => t(`cat.${c}`));
  items.push({
    q: `${sym} — ${t('el.cat')}?`,
    opts: catAll,
    correct: catAll.indexOf(t(`cat.${el.cat}`)),
    why: t(`cat.${el.cat}`),
  });

  const stAll = ['solid', 'liquid', 'gas'].sort(() => rnd() - 0.5).map((s) => t(`state.${s}`));
  items.push({
    q: `${sym} (25 °C) — ${t('el.state')}?`,
    opts: stAll,
    correct: stAll.indexOf(t(`state.${el.state}`)),
    why: t(`state.${el.state}`),
  });

  const yearOpts = [el.year ?? 0, 1800, 1850, 1900, 1950].filter((y) => y !== (el.year ?? 0));
  const yPick = pickSome(yearOpts, 3, rnd);
  const yAll = [el.year ?? 0, ...yPick].sort(() => rnd() - 0.5)
    .map((y) => (y === 0 ? t('el.ancient') : String(y)));
  items.push({
    q: `${sym} — ${t('el.year')}?`,
    opts: yAll,
    correct: yAll.indexOf(el.year == null ? t('el.ancient') : String(el.year)),
    why: el.year ? String(el.year) : t('el.ancient'),
  });

  const oxOpts = ['+1', '+2', '+3', '+4', '+5', '+6', '+7'].filter((o) => !el.ox.includes(o));
  const oPick = pickSome(oxOpts, 3, rnd);
  const oAll = [el.ox[0], ...oPick].sort(() => rnd() - 0.5);
  items.push({
    q: `${sym} — ${t('el.ox')}?`,
    opts: oAll,
    correct: oAll.indexOf(el.ox[0]),
    why: el.ox.join(', '),
  });

  void lang;
  return items;
}

function Quiz({ items }: { items: QuizItem[] }) {
  const { t } = useLang();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const done = Object.keys(answers).length;
  const right = items.reduce((n, it, i) => (answers[i] === it.correct ? n + 1 : n), 0);

  return (
    <div className="quiz">
      <div className="quiz__head">
        <h3>{t('el.quiz')}</h3>
        <span className="quiz__score">{right} / {items.length} · {t('el.quizScore')}</span>
      </div>
      {items.map((it, i) => (
        <div key={i} className="quiz__q">
          <p><b>{i + 1}.</b> {it.q}</p>
          <div className="quiz__opts">
            {it.opts.map((o, j) => {
              const chosen = answers[i] === j;
              const isRight = j === it.correct;
              const cls = chosen ? (isRight ? 'opt opt--ok' : 'opt opt--bad') : 'opt';
              return (
                <button
                  key={j}
                  className={cls}
                  type="button"
                  onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                >
                  {o}
                </button>
              );
            })}
          </div>
          {answers[i] !== undefined && (
            <p className={`quiz__why ${answers[i] === it.correct ? 'ok' : 'bad'}`}>
              {answers[i] === it.correct ? t('game.correct') : t('game.wrong')} — {it.why}
            </p>
          )}
        </div>
      ))}
      {done === items.length && (
        <p className="quiz__total">{t('game.score')}: {right} / {items.length}</p>
      )}
    </div>
  );
}
