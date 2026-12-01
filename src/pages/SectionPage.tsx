import { Link, Navigate, useParams } from 'react-router-dom';
import { SECTIONS, sectionBySlug } from '../data/sections';
import type { Entry } from '../data/types';
import { QR, sectionUrl } from '../lib/qr';
import { useLang } from '../i18n';
import { ReactionExplorer, SolubilityTable, ActivitySeries, MineralMuseum } from '../components/tools/Explorer';
import { VirtualLab } from '../components/tools/Lab';

function Glyph({ kind, accent }: { kind?: Entry['visual']; accent: string }) {
  const common = { stroke: accent, strokeWidth: 1.6, fill: 'none' as const };
  return (
    <svg className="glyph" viewBox="0 0 120 80" aria-hidden="true">
      {kind === 'crystal' && (
        <g {...common}>
          <path d="M60 8 92 30v34L60 72 28 64V30z" fill={`${accent}18`} />
          <path d="M60 8v64M28 30l32 16 32-16M60 46v26" />
        </g>
      )}
      {kind === 'chain' && (
        <g {...common}>
          <path d="M10 44c8-16 16-16 24 0s16 16 24 0 16-16 24 0 16 16 24 0" />
          <circle cx="34" cy="44" r="3" fill={accent} />
          <circle cx="82" cy="44" r="3" fill={accent} />
        </g>
      )}
      {kind === 'cell' && (
        <g {...common}>
          <rect x="22" y="26" width="76" height="34" rx="8" fill={`${accent}18`} />
          <path d="M58 26v34M22 43h36M58 43h40" />
        </g>
      )}
      {kind === 'spectrum' && (
        <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={16 + i * 11} y={64 - (8 + i * 6)} width="6" height={8 + i * 6} fill={accent} opacity={0.25 + i * 0.08} rx="2" />
          ))}
        </g>
      )}
      {kind === 'orbital' && (
        <g {...common}>
          <ellipse cx="60" cy="42" rx="38" ry="14" />
          <ellipse cx="60" cy="42" rx="38" ry="14" transform="rotate(60 60 42)" />
          <ellipse cx="60" cy="42" rx="38" ry="14" transform="rotate(-60 60 42)" />
          <circle cx="60" cy="42" r="5" fill={accent} />
        </g>
      )}
      {(!kind || kind === 'molecule') && (
        <g {...common}>
          <circle cx="60" cy="40" r="9" fill={`${accent}55`} />
          <circle cx="30" cy="56" r="6" />
          <circle cx="90" cy="56" r="6" />
          <circle cx="60" cy="14" r="6" />
          <path d="M60 31 60 20M53 46 36 53M67 46 84 53" />
        </g>
      )}
    </svg>
  );
}

export function SectionPage() {
  const { slug = '' } = useParams();
  const { t, L } = useLang();
  const s = sectionBySlug(slug);

  if (!s) return <Navigate to="/sections" replace />;

  return (
    <div className="sec" style={{ ['--accent' as string]: s.accent }}>
      <header className="sec__head">
        <div>
          <Link to="/sections" className="eyebrow">← {t('sec.allSections')}</Link>
          <h1 className="display-2">{L(s.title)}</h1>
          <p className="lead">{L(s.tagline)}</p>
          <p className="muted">{L(s.intro)}</p>
        </div>
        <div className="sec__qr">
          <QR value={sectionUrl(s.slug)} size={148} title={L(s.title)} />
          <span className="tiny">{t('sec.qr')}</span>
        </div>
      </header>

      {slug === 'reactions' && <ReactionExplorer />}
      {slug === 'lab' && <VirtualLab />}
      {slug === 'solubility' && <SolubilityTable />}
      {slug === 'electrochemistry' && <ActivitySeries />}
      {slug === 'minerals' && <MineralMuseum />}

      {s.groups.map((g, gi) => (
        <section className="sec__group" key={gi}>
          <h2 className="display-3">{L(g.title)}</h2>
          {g.note && <p className="muted">{L(g.note)}</p>}
          <div className="sec__grid">
            {g.entries.map((en) => (
              <article className="card" key={en.id}>
                <Glyph kind={en.visual} accent={s.accent} />
                <h3>{L(en.title)}</h3>
                {en.subtitle && <p className="tiny">{L(en.subtitle)}</p>}
                {en.formula && <p className="mono card__formula">{en.formula}</p>}
                <p>{L(en.body)}</p>
                {en.equation && <p className="mono card__eq">{en.equation}</p>}
                {en.points && (
                  <dl className="kv">
                    {en.points.map((p, i) => (
                      <div key={i}>
                        <dt>{L(p.label)}</dt>
                        <dd>{typeof p.value === 'string' ? p.value : L(p.value)}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {en.tags && (
                  <div className="chips">
                    {en.tags.map((tg) => <span key={tg} className="chip chip--tag">{tg}</span>)}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}

      {s.notes && (
        <section className="sec__notes">
          <h3>{t('el.sourcesNote')}</h3>
          <ul>{s.notes.map((n, i) => <li key={i}>{L(n)}</li>)}</ul>
        </section>
      )}

      <nav className="sec__nav">
        {SECTIONS.filter((x) => x.slug !== s.slug).slice(0, 8).map((x) => (
          <Link key={x.slug} to={`/s/${x.slug}`} className="chip">{L(x.title)}</Link>
        ))}
      </nav>
    </div>
  );
}
