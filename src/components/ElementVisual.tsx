import { useState } from 'react';
import type { ElementData } from '../data/types';
import photos from '../data/elementPhotos.json';
import { COLOR_TEXT } from '../data/appearance';
import { formOf, tintOf } from '../lib/format';
import { useLang } from '../i18n';

type PhotoEntry = { img: string; thumb: string; page: string; credit: string };
const PHOTOS = photos as Record<string, PhotoEntry>;

export function photoOf(sym: string): PhotoEntry | undefined {
  return PHOTOS[sym];
}

/**
 * Компактная фотография реального образца для ячейки периодической таблицы.
 * Используется уменьшенная версия снимка Wikimedia Commons, поэтому
 * вся таблица из 118 ячеек остаётся лёгкой и грузится лениво.
 */
export function ElementThumb({ el, height = 22 }: { el: ElementData; height?: number }) {
  const photo = photoOf(el.sym);
  // 0 — компактный размер, 1 — исходный снимок, 2 — процедурная иллюстрация
  const [stage, setStage] = useState(0);
  const tint = tintOf(el);
  const c = COLOR_TEXT[tint] ?? COLOR_TEXT.silver;
  const orig = photo?.thumb ?? '';
  const widthMatch = orig.match(/\/(\d+)px-/);
  const origWidth = widthMatch ? Number(widthMatch[1]) : 0;
  const targetWidth = Math.min(origWidth || 320, 320);
  const compact = orig ? orig.replace(/\/(\d+)px-/, `/${targetWidth}px-`) : '';
  const src = stage === 0 ? compact : orig;
  const showImg = Boolean(photo) && stage < 2 && Boolean(src);

  return (
    <span
      className="pt-cell__photo"
      style={{ height, background: `linear-gradient(150deg, ${c.hex}, ${c.hex2})` }}
      aria-hidden="true"
    >
      {showImg && (
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setStage((s) => s + 1)}
        />
      )}
    </span>
  );
}

const rand = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * Процедурная научная иллюстрация образца: форма и оттенок берутся
 * из реального описания внешнего вида элемента.
 */
export function ElementGlyph({ el, size = 200, detailed = false }: { el: ElementData; size?: number; detailed?: boolean }) {
  const tint = tintOf(el);
  const c = COLOR_TEXT[tint] ?? COLOR_TEXT.silver;
  const form = formOf(el);
  const seed = el.z * 7.13;
  const id = `g${el.z}`;
  const gas = form === 'gas' || form === 'gas-colored';
  const liquid = form === 'liquid' || form === 'liquid-metal';

  const blobs = Array.from({ length: detailed ? 9 : 6 }, (_, i) => {
    const a = rand(seed + i) * Math.PI * 2;
    const r = 0.16 + rand(seed + i * 3.7) * 0.34;
    return {
      cx: 50 + Math.cos(a) * r * 100,
      cy: 52 + Math.sin(a) * r * 78,
      r: 9 + rand(seed + i * 5.1) * 16,
      o: 0.25 + rand(seed + i * 2.3) * 0.5,
    };
  });

  return (
    <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={`${el.sym} illustration`} style={{ display: 'block' }}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="34%" cy="26%" r="88%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="58%" stopColor={c.hex} stopOpacity="0.55" />
          <stop offset="100%" stopColor={c.hex2} stopOpacity="0.42" />
        </radialGradient>
        <linearGradient id={`${id}-body`} x1="16%" y1="6%" x2="84%" y2="96%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="34%" stopColor={c.hex} />
          <stop offset="72%" stopColor={c.hex2} />
          <stop offset="100%" stopColor={c.hex2} stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`${id}-spec`} cx="30%" cy="22%" r="52%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.4" />
        </filter>
      </defs>

      <rect width="100" height="100" rx="18" fill={`url(#${id}-bg)`} />

      {/* ореол свечения для газов и радиоактивных образцов */}
      {(gas || form === 'radioactive') && (
        <circle cx="50" cy="50" r="34" fill={c.hex} opacity="0.4" filter={`url(#${id}-soft)`} />
      )}

      {gas &&
        blobs.map((b, i) => (
          <circle key={i} cx={b.cx} cy={b.cy} r={b.r * 0.7} fill={c.hex} opacity={b.o * 0.7} filter={`url(#${id}-soft)`} />
        ))}

      {liquid && (
        <>
          <ellipse cx="50" cy="70" rx="30" ry="9" fill={c.hex2} opacity="0.28" />
          <path d="M22 58c8-6 18 4 28-1s18-7 28 0v16c0 8-13 13-28 13s-28-5-28-13z" fill={`url(#${id}-body)`} />
          <ellipse cx="50" cy="58" rx="28" ry="7" fill={c.hex} opacity="0.9" />
          <ellipse cx="42" cy="56" rx="12" ry="3.4" fill="#fff" opacity="0.6" />
        </>
      )}

      {(form === 'metal' || form === 'metal-dull') && (
        <>
          <ellipse cx="50" cy="82" rx="30" ry="7" fill={c.hex2} opacity="0.24" filter={`url(#${id}-soft)`} />
          <path d="M24 62l12-22 28-6 12 20-10 22-30 4z" fill={`url(#${id}-body)`} />
          <path d="M36 40l28-6 12 20-28 6z" fill="#fff" opacity="0.4" />
          <path d="M24 62l12-22 28-6-2 26z" fill="#fff" opacity="0.18" />
          <path d="M36 40l10 22 20 10-24 8z" fill={c.hex2} opacity="0.24" />
        </>
      )}

      {form === 'powder' && (
        <>
          <ellipse cx="50" cy="76" rx="32" ry="9" fill={c.hex2} opacity="0.2" />
          <path d="M18 74c6-14 20-24 32-24s26 10 32 24z" fill={`url(#${id}-body)`} />
          {Array.from({ length: 26 }, (_, i) => (
            <circle
              key={i}
              cx={24 + rand(seed + i * 1.7) * 52}
              cy={54 + rand(seed + i * 2.9) * 20}
              r={0.9 + rand(seed + i) * 1.8}
              fill={i % 3 === 0 ? '#fff' : c.hex2}
              opacity="0.85"
            />
          ))}
        </>
      )}

      {(form === 'crystal' || form === 'solid-brittle' || form === 'amorphous') && (
        <>
          <ellipse cx="50" cy="82" rx="28" ry="6" fill={c.hex2} opacity="0.22" filter={`url(#${id}-soft)`} />
          <path d="M50 20l22 18-8 34-14 10-14-10-8-34z" fill={`url(#${id}-body)`} />
          <path d="M50 20l22 18-22 12z" fill="#fff" opacity="0.55" />
          <path d="M50 20l-22 18 22 12z" fill="#fff" opacity="0.24" />
          <path d="M28 38l8 34 14 10V50z" fill={c.hex2} opacity="0.3" />
          <path d="M72 38l-8 34-14 10V50z" fill={c.hex2} opacity="0.16" />
        </>
      )}

      {(form === 'radioactive' || form === 'synthetic') && (
        <>
          <circle cx="50" cy="50" r="17" fill={`url(#${id}-body)`} opacity="0.95" />
          <circle cx="50" cy="50" r="24" fill="none" stroke={c.hex2} strokeWidth="0.8" strokeDasharray="3 4" opacity="0.7" />
          <circle cx="50" cy="50" r="31" fill="none" stroke={c.hex2} strokeWidth="0.5" strokeDasharray="1 6" opacity="0.5" />
          <circle cx="50" cy="50" r="4" fill="#fff" opacity="0.8" />
        </>
      )}

      <ellipse cx="38" cy="34" rx="20" ry="12" fill={`url(#${id}-spec)`} opacity="0.75" />
    </svg>
  );
}

type Props = {
  el: ElementData;
  height?: number;
  className?: string;
  caption?: boolean;
  zoomable?: boolean;
};

/**
 * Фотография реального образца (Wikimedia Commons) с процедурным
 * фолбэком, если снимка нет или он недоступен.
 */
export function ElementPhoto({ el, height = 220, className = '', caption = true, zoomable = true }: Props) {
  const { t, lang } = useLang();
  const photo = photoOf(el.sym);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(false);
  const usePhoto = Boolean(photo) && !failed;

  return (
    <figure className={`el-photo ${className}`} style={{ margin: 0 }}>
      <div
        className="el-photo-frame"
        style={{ height, borderRadius: 18, overflow: 'hidden', position: 'relative', background: 'linear-gradient(160deg,#fff,#eef5ff)' }}
      >
        {usePhoto ? (
          <img
            src={photo!.thumb}
            alt={`${el.name[lang]} — ${t('el.photo')}`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <div style={{ display: 'grid', placeItems: 'center', height: '100%' }}>
            <ElementGlyph el={el} size={height} detailed />
          </div>
        )}

        {usePhoto && zoomable && (
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setZoom(true)}
            style={{ position: 'absolute', right: 10, bottom: 10, background: 'rgba(255,255,255,0.92)' }}
          >
            ⤢ {t('el.openPhoto')}
          </button>
        )}
      </div>

      {caption && (
        <figcaption className="tiny" style={{ marginTop: 8, letterSpacing: '0.06em', textTransform: 'none', fontWeight: 600 }}>
          {usePhoto ? (
            <>
              {t('el.photoCredit')} ·{' '}
              <a href={photo!.page} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--turquoise-deep)' }}>
                {el.name[lang]} ↗
              </a>
            </>
          ) : (
            <>{t('el.illustration')}</>
          )}
        </figcaption>
      )}

      {zoom && usePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoom(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 90, background: 'rgba(9,18,34,0.82)',
            display: 'grid', placeItems: 'center', padding: 24, cursor: 'zoom-out',
          }}
        >
          <img src={photo!.img} alt={el.name[lang]} style={{ maxWidth: '92vw', maxHeight: '88vh', borderRadius: 18, background: '#fff' }} />
        </div>
      )}
    </figure>
  );
}
