import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { ELEMENTS } from '../data/elements';
import { LANGS, useLang } from '../i18n';

const NAV = [
  { to: '/', key: 'nav.home' },
  { to: '/sections', key: 'nav.sections' },
  { to: '/tools', key: 'nav.tools' },
  { to: '/s/lab', key: 'nav.lab' },
  { to: '/banner', key: 'nav.banner' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { t, L, lang, setLang } = useLang();
  const nav = useNavigate();
  const loc = useLocation();
  const [q, setQ] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setOpen(false);
  }, [loc.pathname]);

  const needle = q.trim().toLowerCase();
  const hits = needle
    ? ELEMENTS.filter((el) =>
        `${el.z} ${el.sym} ${el.name.ru} ${el.name.kk} ${el.name.en}`.toLowerCase().includes(needle),
      ).slice(0, 7)
    : [];

  return (
    <div className="shell">
      <a className="skip" href="#main">{t('nav.menu')} →</a>
      <header className="topbar">
        <Link to="/" className="brand" aria-label="CHEMVERSE">
          <span className="brand__mark" aria-hidden="true">
            <i /><i /><i />
          </span>
          <span className="brand__text">
            <b>CHEMVERSE</b>
            <small>{t('brand.slogan')}</small>
          </span>
        </Link>

        <nav className={`topnav ${open ? 'is-open' : ''}`} aria-label={t('nav.menu')}>
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({ isActive }) => (isActive ? 'is-active' : '')}>
              {t(n.key)}
            </NavLink>
          ))}
        </nav>

        <div className="topbar__right">
          <div className="searchbox">
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('nav.search')}
              aria-label={t('nav.search')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && hits[0]) {
                  nav(`/e/${hits[0].sym}`);
                  setQ('');
                }
              }}
            />
            {hits.length > 0 && (
              <ul className="searchbox__hits">
                {hits.map((el) => (
                  <li key={el.sym}>
                    <Link to={`/e/${el.sym}`} onClick={() => setQ('')}>
                      <b>{el.sym}</b>
                      <span>{L(el.name)}</span>
                      <em>№{el.z}</em>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="langs" role="group" aria-label="Language">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                className={lang === l.id ? 'is-on' : ''}
                onClick={() => setLang(l.id)}
                title={l.full}
                aria-pressed={lang === l.id}
              >
                {l.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="burger"
            aria-label={t('nav.menu')}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <main id="main">{children}</main>

      <footer className="footer">
        <div className="footer__grid">
          <div>
            <div className="brand brand--footer">
              <span className="brand__mark" aria-hidden="true"><i /><i /><i /></span>
              <span className="brand__text"><b>CHEMVERSE</b><small>{t('brand.tag')}</small></span>
            </div>
            <p>{t('footer.aboutText')}</p>
          </div>
          <div>
            <h5>{t('footer.nav')}</h5>
            <Link to="/sections">{t('nav.sections')}</Link>
            <Link to="/tools">{t('nav.tools')}</Link>
            <Link to="/s/lab">{t('nav.lab')}</Link>
            <Link to="/banner">{t('nav.banner')}</Link>
          </div>
          <div>
            <h5>{t('footer.data')}</h5>
            <a href="https://pubchem.ncbi.nlm.nih.gov/periodic-table/" target="_blank" rel="noreferrer">PubChem · NIH</a>
            <a href="https://iupac.org/what-we-do/periodic-table-of-elements/" target="_blank" rel="noreferrer">IUPAC</a>
            <a href="https://www.nist.gov/pml/periodic-table-elements" target="_blank" rel="noreferrer">NIST</a>
            <a href="https://www.rsc.org/periodic-table" target="_blank" rel="noreferrer">Royal Society of Chemistry</a>
          </div>
        </div>
        <div className="footer__bottom">
          <span>{t('footer.built')}</span>
          <span>{t('footer.rights')}</span>
        </div>
      </footer>
    </div>
  );
}
