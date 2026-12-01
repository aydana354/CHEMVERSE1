import { Link } from 'react-router-dom';
import { ELEMENTS } from '../data/elements';
import { SECTIONS } from '../data/sections';
import { MINERALS } from '../data/minerals';
import { PeriodicTable } from '../components/PeriodicTable';
import { ElementPhoto, ElementGlyph } from '../components/ElementVisual';
import { QR, sectionUrl } from '../lib/qr';
import { useLang } from '../i18n';

const FEATURED = ['Fe', 'C', 'Au', 'O', 'Si', 'Cu', 'U', 'Na'];

export function Home() {
  const { t, L } = useLang();
  const fe = ELEMENTS.find((e) => e.sym === 'Fe')!;

  return (
    <>
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <span className="orb orb--1" />
          <span className="orb orb--2" />
          <span className="orb orb--3" />
          <span className="hero__grid" />
          <div className="atom-art" aria-hidden="true">
            <i className="atom-art__nucleus" />
            <i className="atom-art__ring atom-art__ring--1"><b /></i>
            <i className="atom-art__ring atom-art__ring--2"><b /></i>
            <i className="atom-art__ring atom-art__ring--3"><b /></i>
          </div>
        </div>

        <div className="hero__inner">
          <span className="hero__badge">{t('hero.badge')}</span>
          <h1 className="hero__title">
            <span>{t('hero.title1')}</span>
            <em>{t('hero.title2')}</em>
          </h1>
          <p className="hero__lead">{t('hero.lead')}</p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="#periodic">{t('hero.cta1')} ↓</a>
            <Link className="btn btn--glass" to="/e/Fe">{t('hero.cta2')} →</Link>
          </div>
          <dl className="hero__stats">
            <div><dt>{t('hero.stat.elements')}</dt><dd>118</dd></div>
            <div><dt>{t('hero.stat.sections')}</dt><dd>{SECTIONS.length}</dd></div>
            <div><dt>{t('hero.stat.qr')}</dt><dd>118 + {SECTIONS.length}</dd></div>
            <div><dt>{t('hero.stat.langs')}</dt><dd>3</dd></div>
          </dl>
        </div>
      </section>

      <section className="band band--tight" id="periodic">
        <header className="sec-head">
          <span className="kicker">01 · {t('nav.table')}</span>
          <h2>{t('table.title')}</h2>
          <p>{t('table.lead')}</p>
        </header>
        <PeriodicTable />
      </section>

      <section className="band">
        <header className="sec-head">
          <span className="kicker">02 · {t('nav.sections')}</span>
          <h2>{t('sec.title')}</h2>
          <p>{t('sec.lead')}</p>
        </header>
        <div className="sec-grid">
          {SECTIONS.map((s) => (
            <article key={s.slug} className="sec-card" style={{ ['--accent' as string]: s.accent }}>
              <div className="sec-card__top">
                <span className="sec-card__dot" />
                <span className="sec-card__count">{s.groups.reduce((n, g) => n + g.entries.length, 0)} {t('sec.entries')}</span>
              </div>
              <h3>{L(s.title)}</h3>
              <p className="sec-card__tag">{L(s.tagline)}</p>
              <p className="sec-card__intro">{L(s.intro)}</p>
              <div className="sec-card__foot">
                <Link className="link-arrow" to={`/s/${s.slug}`}>{t('sec.open')} →</Link>
                <div className="sec-card__qr">
                  <QR value={sectionUrl(s.slug)} size={72} margin={2} title={`${L(s.title)} QR`} />
                  <small>{t('sec.qr')}</small>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band band--split">
        <div className="split__text">
          <span className="kicker">03 · {t('el.passport')}</span>
          <h2>{L(fe.name)} · Fe</h2>
          <p>
            {t('el.passport')}: 26 протонов, 30 нейтронов в изотопе ⁵⁶Fe, конфигурация [Ar]3d⁶4s².
            Железо — ядро гемоглобина и главный металл металлургии: 4,7 % массы земной коры.
          </p>
          <div className="split__chips">
            <span className="chip chip--static">Z = 26</span>
            <span className="chip chip--static">55,845 а.е.м.</span>
            <span className="chip chip--static">1812 K</span>
            <span className="chip chip--static">7,874 г/см³</span>
          </div>
          <Link className="btn btn--primary" to="/e/Fe">{t('el.passport')} →</Link>
        </div>
        <div className="split__visual">
          <ElementPhoto el={fe} height={320} />
        </div>
      </section>

      <section className="band">
        <header className="sec-head">
          <span className="kicker">04 · {t('el.minerals')}</span>
          <h2>{t('el.minerals')}</h2>
          <p>{t('footer.aboutText')}</p>
        </header>
        <div className="min-grid">
          {MINERALS.slice(0, 8).map((m) => (
            <Link key={m.id} to="/s/minerals" className="min-card">
              <div className="min-card__art" style={{ background: `radial-gradient(120% 100% at 30% 10%, #fff, ${m.tint}55)` }}>
                <CrystalGlyph tint={m.tint} />
              </div>
              <div>
                <h4>{L(m.name)}</h4>
                <code>{m.formula}</code>
                <p>{L(m.use)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="band band--cta">
        <div className="cta-card">
          <div>
            <span className="kicker">05 · {t('nav.banner')}</span>
            <h2>{t('banner.title')}</h2>
            <p>{t('banner.lead')}</p>
          </div>
          <div className="cta-card__actions">
            <Link className="btn btn--primary" to="/banner">{t('banner.open')} →</Link>
            <Link className="btn btn--ghost" to="/e/Fe">QR · Fe</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <header className="sec-head">
          <span className="kicker">06 · {t('el.passport')}</span>
          <h2>{t('el.allElements')}</h2>
        </header>
        <div className="quick-elements">
          {FEATURED.map((sym) => {
            const el = ELEMENTS.find((e) => e.sym === sym)!;
            return (
              <Link key={sym} to={`/e/${sym}`} className="quick-el">
                <ElementGlyph el={el} size={92} />
                <div>
                  <b>{el.sym}</b>
                  <span>{L(el.name)}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

export function CrystalGlyph({ tint }: { tint: string }) {
  return (
    <svg viewBox="0 0 120 110" width="100%" height="100%" aria-hidden="true">
      <defs>
        <linearGradient id={`cg-${tint.replace('#', '')}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="0.5" stopColor={tint} stopOpacity="0.85" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <g stroke="rgba(255,255,255,0.9)" strokeWidth="1.2">
        <polygon points="60,8 92,30 84,74 44,92 20,58 30,26" fill={`url(#cg-${tint.replace('#', '')})`} />
        <polygon points="60,8 62,52 30,26" fill="#fff" opacity="0.45" />
        <polygon points="62,52 92,30 84,74" fill={tint} opacity="0.4" />
        <polygon points="62,52 44,92 84,74" fill="#fff" opacity="0.3" />
      </g>
    </svg>
  );
}
