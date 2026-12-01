import { Link } from 'react-router-dom';
import { SECTIONS } from '../data/sections';
import { QR, sectionUrl } from '../lib/qr';
import { useLang } from '../i18n';

export function SectionsPage() {
  const { t, L } = useLang();
  return (
    <div className="sections-page">
      <header className="section-head">
        <p className="eyebrow">CHEMVERSE</p>
        <h1 className="display-2">{t('sec.title')}</h1>
        <p className="lead">{t('sec.lead')}</p>
      </header>

      <div className="sections-page__grid">
        {SECTIONS.map((s) => (
          <article className="sec-card" key={s.slug} style={{ ['--accent' as string]: s.accent }}>
            <div className="sec-card__body">
              <h2><Link to={`/s/${s.slug}`}>{L(s.title)}</Link></h2>
              <p className="tiny">{L(s.tagline)}</p>
              <p className="muted">{L(s.intro).slice(0, 150)}…</p>
              <div className="chips">
                <span className="chip chip--tag">{s.groups.reduce((n, g) => n + g.entries.length, 0)} {t('sec.entries')}</span>
                <Link to={`/s/${s.slug}`} className="chip chip--link">{t('sec.open')} →</Link>
              </div>
            </div>
            <div className="sec-card__qr">
              <QR value={sectionUrl(s.slug)} size={104} title={L(s.title)} />
              <span className="tiny">{t('sec.qr')}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
