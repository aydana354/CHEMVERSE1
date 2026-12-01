import { useEffect, useMemo, useState } from 'react';
import { ELEMENTS } from '../data/elements';
import { SECTIONS, QR_SECTIONS } from '../data/sections';
import type { ElementData } from '../data/types';
import { QR, elementUrl, qrDataUrl, sectionUrl, siteOrigin } from '../lib/qr';
import { useLang } from '../i18n';

const LANTH = ELEMENTS.filter((e) => e.cat === 'lanthanide');
const ACT = ELEMENTS.filter((e) => e.cat === 'actinide');

type Cell = { el: ElementData; row: number; col: number };

function layout(): Cell[] {
  const out: Cell[] = [];
  for (const el of ELEMENTS) {
    if (el.cat === 'lanthanide') {
      out.push({ el, row: 9, col: el.z - 57 + 3 });
    } else if (el.cat === 'actinide') {
      out.push({ el, row: 10, col: el.z - 89 + 3 });
    } else if (el.group > 0) {
      out.push({ el, row: el.period, col: el.group });
    }
  }
  return out;
}

const TOPICS = QR_SECTIONS.map((slug) => SECTIONS.find((s) => s.slug === slug)!).filter(Boolean);

export function BannerPage() {
  const { t, L, lang } = useLang();
  const cells = useMemo(layout, []);
  const left = TOPICS.slice(0, 7);
  const right = TOPICS.slice(7);
  const [busy, setBusy] = useState(false);
  const [origin, setOrigin] = useState('');

  useEffect(() => { setOrigin(siteOrigin()); }, []);

  const title = {
    kk: 'ХИМИЯЛЫҚ ЭЛЕМЕНТТЕРДІҢ ИНТЕРАКТИВТІ КЕСТЕСІ',
    ru: 'ИНТЕРАКТИВНАЯ ТАБЛИЦА ХИМИЧЕСКИХ ЭЛЕМЕНТОВ',
    en: 'INTERACTIVE PERIODIC TABLE OF CHEMICAL ELEMENTS',
  }[lang];

  const downloadSvg = async () => {
    setBusy(true);
    try {
      const base = siteOrigin();
      const qrCache = new Map<string, string>();
      for (const el of ELEMENTS) {
        qrCache.set(el.sym, await qrDataUrl(`${base}/e/${el.sym}`, 1, '#0b1b2b'));
      }
      const topicQr = new Map<string, string>();
      for (const s of TOPICS) {
        topicQr.set(s.slug, await qrDataUrl(`${base}/s/${s.slug}`, 1, '#0b1b2b'));
      }

      const W = 841;
      const H = 1189;
      const tableX = 118;
      const tableY = 210;
      const cell = 33.4;
      const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

      let body = '';
      body += `<rect width="${W}" height="${H}" fill="#fbfdff"/>`;
      body += `<text x="${W / 2}" y="58" text-anchor="middle" font-family="Manrope, Arial" font-size="15" letter-spacing="6" fill="#0d7c92">CHEMVERSE</text>`;
      body += `<text x="${W / 2}" y="84" text-anchor="middle" font-family="Unbounded, Arial" font-size="23" fill="#101828">${esc(title)}</text>`;
      body += `<text x="${W / 2}" y="104" text-anchor="middle" font-family="Manrope, Arial" font-size="10" fill="#6b7794">FROM THE SMALLEST ATOM TO THE INFINITE UNIVERSE</text>`;
      body += `<text x="${W / 2}" y="122" text-anchor="middle" font-family="Manrope, Arial" font-size="8" fill="#6b7794">${esc(base)}</text>`;

      for (const { el, row, col } of cells) {
        const x = tableX + (col - 1) * cell;
        const y = tableY + (row - 1) * cell;
        body += `<rect x="${x + 0.4}" y="${y + 0.4}" width="${cell - 0.8}" height="${cell - 0.8}" rx="1.6" fill="#ffffff" stroke="#c6d2e2" stroke-width="0.35"/>`;
        body += `<text x="${x + 1.8}" y="${y + 4.6}" font-family="Manrope, Arial" font-size="4.2" fill="#6b7794">${el.z}</text>`;
        body += `<text x="${x + 1.8}" y="${y + 11.4}" font-family="Unbounded, Arial" font-size="8.4" fill="#101828">${el.sym}</text>`;
        body += `<text x="${x + 1.8}" y="${y + 15.2}" font-family="Manrope, Arial" font-size="3.6" fill="#35405c">${esc(L(el.name).slice(0, 14))}</text>`;
        body += `<text x="${x + 1.8}" y="${y + 18.4}" font-family="Manrope, Arial" font-size="3.4" fill="#6b7794">${el.mass}</text>`;
        body += `<image x="${x + 4.2}" y="${y + 19.2}" width="24" height="24" href="${qrCache.get(el.sym)}"/>`;
      }

      // подписи рядов лантаноидов/актиноидов
      body += `<text x="${tableX - 2}" y="${tableY + 8 * cell + 4}" text-anchor="end" font-family="Manrope, Arial" font-size="4" fill="#6b7794">La–Lu</text>`;
      body += `<text x="${tableX - 2}" y="${tableY + 9 * cell + 4}" text-anchor="end" font-family="Manrope, Arial" font-size="4" fill="#6b7794">Ac–Lr</text>`;

      const blockW = 108;
      const blockH = 128;
      const drawTopic = (slug: string, idx: number, side: 'l' | 'r') => {
        const s = SECTIONS.find((x) => x.slug === slug)!;
        const x = side === 'l' ? 8 : W - blockW - 8;
        const y = 210 + idx * (blockH + 6);
        let out = '';
        out += `<rect x="${x}" y="${y}" width="${blockW}" height="${blockH}" rx="3" fill="#ffffff" stroke="#c6d2e2" stroke-width="0.4"/>`;
        out += `<rect x="${x}" y="${y}" width="${blockW}" height="3" rx="1.5" fill="${s.accent}"/>`;
        out += `<text x="${x + 4}" y="${y + 13}" font-family="Unbounded, Arial" font-size="5.4" fill="#101828">${esc(L(s.title).slice(0, 26))}</text>`;
        out += `<text x="${x + 4}" y="${y + 19}" font-family="Manrope, Arial" font-size="3.4" fill="#6b7794">${esc(L(s.tagline).slice(0, 46))}</text>`;
        out += `<circle cx="${x + blockW / 2}" cy="${y + 47}" r="22" fill="${s.accent}18" stroke="${s.accent}" stroke-width="0.5"/>`;
        out += `<text x="${x + blockW / 2}" y="${y + 49}" text-anchor="middle" font-family="Unbounded, Arial" font-size="9" fill="${s.accent}">${esc(s.title.en.slice(0, 2).toUpperCase())}</text>`;
        out += `<image x="${x + (blockW - 42) / 2}" y="${y + 76}" width="42" height="42" href="${topicQr.get(slug)}"/>`;
        out += `<text x="${x + blockW / 2}" y="${y + 124}" text-anchor="middle" font-family="Manrope, Arial" font-size="3.2" fill="#6b7794">${esc(`${base}/s/${slug}`)}</text>`;
        return out;
      };

      left.forEach((s, i) => { body += drawTopic(s.slug, i, 'l'); });
      right.forEach((s, i) => { body += drawTopic(s.slug, i, 'r'); });

      body += `<text x="${W / 2}" y="${H - 16}" text-anchor="middle" font-family="Manrope, Arial" font-size="6" fill="#35405c">IUPAC · PubChem · NIST · RSC — CHEMVERSE, ${new Date().getFullYear()}</text>`;

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="841mm" height="1189mm" viewBox="0 0 ${W} ${H}">${body}</svg>`;
      const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'chemverse-banner-A0.svg';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="banner-page">
      <div className="banner-page__bar">
        <div>
          <h1 className="display-3">{t('banner.title')}</h1>
          <p className="muted">{t('banner.lead')}</p>
        </div>
        <div className="chips">
          <button type="button" className="btn btn--primary" onClick={() => window.print()}>{t('banner.print')}</button>
          <button type="button" className="btn btn--ghost" onClick={downloadSvg} disabled={busy}>
            {busy ? t('loading') : t('banner.svg')}
          </button>
        </div>
      </div>

      <p className="note">{t('banner.note')} {origin && <span className="mono">{origin}</span>}</p>

      <div className="banner" id="chemverse-banner">
        <header className="banner__head">
          <p className="banner__brand">CHEMVERSE</p>
          <h2 className="banner__title">{title}</h2>
          <p className="banner__slogan">FROM THE SMALLEST ATOM TO THE INFINITE UNIVERSE</p>
          <p className="banner__url mono">{origin || 'chemverse'}</p>
        </header>

        <div className="banner__body">
          <aside className="banner__side">
            {left.map((s) => <TopicBlock key={s.slug} slug={s.slug} />)}
          </aside>

          <div className="banner__table">
            <div className="banner__grid">
              {cells.map(({ el, row, col }) => (
                <div
                  key={el.sym}
                  className="bcell"
                  style={{ gridRow: row, gridColumn: col }}
                >
                  <span className="bcell__z">{el.z}</span>
                  <span className="bcell__sym">{el.sym}</span>
                  <span className="bcell__name">{L(el.name)}</span>
                  <span className="bcell__mass">{el.mass}</span>
                  <span className="bcell__qr">
                    <QR value={elementUrl(el.sym)} size={78} tight title={`${el.sym} · ${L(el.name)}`} />
                  </span>
                </div>
              ))}
              <div className="banner__rowlbl" style={{ gridRow: 9, gridColumn: 1 }}>La–Lu</div>
              <div className="banner__rowlbl" style={{ gridRow: 10, gridColumn: 1 }}>Ac–Lr</div>
            </div>
            <p className="banner__legend">
              {LANTH.length} лантаноидов · {ACT.length} актиноидов · 118 элементов · {t('banner.scan')}
            </p>
          </div>

          <aside className="banner__side">
            {right.map((s) => <TopicBlock key={s.slug} slug={s.slug} />)}
          </aside>
        </div>

        <footer className="banner__foot">
          <span>IUPAC · PubChem · NIST · RSC</span>
          <span className="mono">{origin}/e/Fe</span>
          <span>CHEMVERSE — NOT JUST A PERIODIC TABLE</span>
        </footer>
      </div>
    </div>
  );
}

function TopicBlock({ slug }: { slug: string }) {
  const { L, t } = useLang();
  const s = SECTIONS.find((x) => x.slug === slug)!;
  return (
    <div className="bblock" style={{ ['--accent' as string]: s.accent }}>
      <h3>{L(s.title)}</h3>
      <p>{L(s.tagline)}</p>
      <div className="bblock__art" aria-hidden="true">
        <span /><span /><span />
      </div>
      <QR value={sectionUrl(slug)} size={132} title={L(s.title)} />
      <span className="bblock__scan">{t('banner.scan')}</span>
    </div>
  );
}
