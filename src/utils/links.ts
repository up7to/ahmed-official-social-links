import type { Language, SocialLinkItem } from '../data/socialLinks';

/**
 * Validates that an external link uses an explicit http/https protocol and valid URL structure.
 */
export function isSafeExternalUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Filters social links so only enabled entries with valid external URLs are rendered.
 */
export function getEnabledLinks(links: SocialLinkItem[]): SocialLinkItem[] {
  return links.filter((item) => item.enabled && isSafeExternalUrl(item.url));
}

/**
 * Extracts a concise host name for display metadata (strips www. prefix).
 */
export function formatDisplayHost(rawUrl: string): string {
  if (!isSafeExternalUrl(rawUrl)) return '';
  const parsed = new URL(rawUrl.trim());
  return parsed.hostname.replace(/^www\./i, '');
}

/**
 * Maps a language code to its document layout direction.
 */
export function getDirection(lang: Language): 'ltr' | 'rtl' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

/**
 * Toggles between English and Arabic.
 */
export function getNextLanguage(lang: Language): Language {
  return lang === 'en' ? 'ar' : 'en';
}

/**
 * Validates a saved language preference read from localStorage.
 */
export function parseStoredLanguage(value: string | null, fallback: Language): Language {
  if (value === 'en' || value === 'ar') return value;
  return fallback;
}

/**
 * Resolves the canonical URL to copy, share, and encode into QR codes.
 */
export function resolveCanonicalUrl(
  override: string | undefined,
  origin?: string,
  pathname?: string
): string {
  const cleanOverride = override?.trim();
  if (cleanOverride && isSafeExternalUrl(cleanOverride)) {
    return cleanOverride;
  }
  if (origin && pathname) {
    return `${origin}${pathname}`;
  }
  if (typeof window !== 'undefined') {
    return `${window.location.origin}${window.location.pathname}`;
  }
  return '';
}

/**
 * Builds the Web Share API payload in the active language.
 */
export function buildSharePayload(
  lang: Language,
  name: string,
  bio: string,
  url: string
): ShareData {
  const title =
    lang === 'ar' ? `${name} – الروابط الرسمية` : `${name} – Official Social Links`;
  return {
    title,
    text: bio,
    url,
  };
}

/**
 * Copies text using the modern Clipboard API with a safe textarea fallback.
 */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy execCommand copy fallback (e.g. restricted iframe contexts).
    }
  }
  if (typeof document === 'undefined') return false;
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  textarea.style.pointerEvents = 'none';
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand('copy');
  } catch {
    success = false;
  }
  document.body.removeChild(textarea);
  return success;
}
