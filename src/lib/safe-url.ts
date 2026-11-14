import { asset } from './paths.ts';

export function isLocalImage(src: string | null | undefined): src is string {
  if (!src) return false;
  if (!src.startsWith('/') || src.startsWith('//')) return false;
  if (src.includes('\\') || src.includes('..')) return false;
  return /^\/[A-Za-z0-9/_\-.]+$/.test(src);
}

export function isEmail(value: string | null | undefined): value is string {
  if (!value) return false;
  return /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);
}

export function isHttpsUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

export function publishedImage(
  src: string | null | undefined,
  alt: string | null | undefined,
): { src: string; alt: string } | null {
  if (!isLocalImage(src)) return null;
  const text = alt?.trim() ?? '';
  if (text.length < 3) return null;
  return { src: asset(src), alt: text };
}
