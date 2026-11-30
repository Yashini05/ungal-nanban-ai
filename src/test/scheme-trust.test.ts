import { describe, expect, it } from 'vitest';
import { schemes, getScheme } from '@/lib/schemes';
import { verifiedOfficialUrl, checkedDate } from '@/lib/scheme-trust';
import { allowedSchemeIds, contextSchemes } from '@/lib/assistant-context';
describe('official information safeguards', () => {
  it('does not present an unsuccessful source check as a verified link or date', () => {
    const scheme = getScheme('nsap-widow');
    expect(scheme).toBeDefined();
    if (!scheme) throw new Error('Missing scheme');
    expect(verifiedOfficialUrl(scheme.url, scheme.verification)).toBeNull();
    expect(checkedDate(scheme.verification, 'en')).toBeNull();
  });
  it('rejects unrelated websites even when marked verified', () => {
    expect(verifiedOfficialUrl('https://example.com/', { status: 'verified', checkedAt: '2026-11-30', sourceUrl: 'https://example.com/', sourceTitle: { en: '', ta: '' }, note: { en: '', ta: '' } })).toBeNull();
  });
  it('keeps scheme-specific assistant context isolated', () => {
    expect(contextSchemes('farmers', 'kcc').map(s => s.id)).toEqual(['kcc']);
    expect(allowedSchemeIds('farmers', ['kcc','pm-kisan','mudra'], 'kcc')).toEqual(['kcc']);
  });
  it('does not mix a scheme from a different category', () => {
    expect(() => contextSchemes('students','kcc')).toThrow('Scheme/category mismatch');
  });
  it('retains all five categories', () => {
    expect(new Set(schemes.map(s => s.category))).toEqual(new Set(['students','investment','business','singleParent','farmers']));
  });
});
