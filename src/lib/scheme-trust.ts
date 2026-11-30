import type { Lang } from './i18n';
export type Localized = Record<Lang, string>;
export type Deadline = { kind: 'unavailable' | 'rules-based' | 'seasonal' | 'scheme-specific' | 'fixed' | 'ongoing'; text: Localized };
export type Verification = { status: 'verified' | 'unavailable'; checkedAt: string | null; sourceUrl: string | null; sourceTitle: Localized; note: Localized };
export function verifiedOfficialUrl(url: string, verification: Verification): string | null {
  if (verification.status !== 'verified' || !verification.checkedAt || verification.sourceUrl !== url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password) return null;
    return parsed.hostname.endsWith('.gov.in') || parsed.hostname.endsWith('.nic.in') ? url : null;
  } catch { return null; }
}
export function checkedDate(verification: Verification, lang: Lang): string | null {
  if (verification.status !== 'verified' || !verification.checkedAt || !verification.sourceUrl) return null;
  return new Intl.DateTimeFormat(lang === 'ta' ? 'ta-IN' : 'en-IN', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(verification.checkedAt));
}
