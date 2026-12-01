import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

const cache = new Map<string, string>();

function keyOf(value: string, margin: number, dark: string) {
  return `${value}|${margin}|${dark}`;
}

/** Генерирует PNG data-URL для настоящего, сканируемого QR-кода. */
export async function qrDataUrl(value: string, margin = 2, dark = '#0b1b2b'): Promise<string> {
  const k = keyOf(value, margin, dark);
  const hit = cache.get(k);
  if (hit) return hit;
  const url = await QRCode.toDataURL(value, {
    errorCorrectionLevel: 'M',
    margin,
    width: 512,
    color: { dark, light: '#ffffff' },
  });
  cache.set(k, url);
  return url;
}

/** Базовый адрес сайта: всегда реальный origin текущего развёртывания. */
export function siteOrigin(): string {
  if (typeof window === 'undefined') return '';
  return window.location.origin;
}

export function elementUrl(sym: string): string {
  return `${siteOrigin()}/e/${sym}`;
}

export function sectionUrl(slug: string): string {
  return `${siteOrigin()}/s/${slug}`;
}

type QRProps = {
  value: string;
  size?: number;
  className?: string;
  title?: string;
  dark?: string;
  margin?: number;
  /** Уменьшать ли физическую «тихую зону» — для плотных ячеек таблицы. */
  tight?: boolean;
};

/**
 * QR-код с обязательной белой тихой зоной вокруг матрицы,
 * чтобы сканеры Android/iPhone надёжно находили код.
 */
export function QR({ value, size = 96, className = '', title, dark = '#0b1b2b', margin = 2, tight = false }: QRProps) {
  const [src, setSrc] = useState<string>(() => cache.get(keyOf(value, margin, dark)) || '');

  useEffect(() => {
    let alive = true;
    const cached = cache.get(keyOf(value, margin, dark));
    if (cached) {
      setSrc(cached);
      return;
    }
    qrDataUrl(value, margin, dark)
      .then((url) => {
        if (alive) setSrc(url);
      })
      .catch(() => {
        if (alive) setSrc('');
      });
    return () => {
      alive = false;
    };
  }, [value, margin, dark]);

  const pad = tight ? Math.max(2, Math.round(size * 0.045)) : Math.max(4, Math.round(size * 0.09));

  return (
    <span
      className={`qr ${className}`}
      style={{ padding: pad, borderRadius: Math.round(size * 0.08), background: '#fff', display: 'inline-flex', lineHeight: 0 }}
      title={title || value}
    >
      {src ? (
        <img
          src={src}
          width={size}
          height={size}
          alt={title ? `QR: ${title}` : `QR: ${value}`}
          style={{ width: size, height: size, display: 'block', imageRendering: 'pixelated' }}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <span
          aria-hidden="true"
          style={{
            width: size,
            height: size,
            display: 'block',
            borderRadius: 6,
            background:
              'repeating-conic-gradient(#0b1b2b 0% 25%, #fff 0% 50%) 0 0 / 12px 12px',
            opacity: 0.14,
          }}
        />
      )}
    </span>
  );
}
