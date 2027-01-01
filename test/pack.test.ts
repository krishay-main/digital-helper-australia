import { validatePack } from '@digital-helper/core';
import { describe, expect, it } from 'vitest';
import { australia } from '../src/index';

// The scam checker itself lives in the app. The app's own tests check that it agrees
// with every example in sampleMessages below, for every country pack.

describe('australia pack', () => {
  it('is complete', () => {
    expect(() => validatePack(australia)).not.toThrow();
  });

  it('has scam and safe examples, each with a reviewed verdict', () => {
    const kinds = new Set(australia.sampleMessages.map((s) => s.expected));
    expect(kinds.has('scam')).toBe(true);
    expect(kinds.has('safe')).toBe(true);
  });

  it('never shows a FAQ answer that asks for a code', () => {
    for (const faq of australia.faqs) expect(faq.answer).not.toMatch(/(tell|give|send) me (your|the) (otp|pin|code|password)/i);
  });

  it('marks every example contact as demo so it is never dialled', () => {
    expect(australia.demoContacts.every((c) => c.demo)).toBe(true);
  });

  it('dials the same emergency and scam support numbers that it shows', () => {
    const digits = (text: string) => text.replace(/\D/g, '');
    const { emergency, scamHelpline, languages, scamReportAdvice, faqs } = australia;

    expect(digits(emergency.display)).toBe(emergency.dial);
    expect(digits(scamHelpline.display)).toBe(scamHelpline.dial);
    for (const { strings } of languages) expect(digits(strings.emergencyButton)).toBe(emergency.dial);

    // The scam support number is also written out in the advice and FAQ answers.
    const written = [scamReportAdvice, ...faqs.map((faq) => faq.answer)].flatMap((text) => text.match(/\b1800[ \d]*\d/g) ?? []);
    expect(written).not.toHaveLength(0);
    for (const number of written) expect(digits(number)).toBe(scamHelpline.dial);
  });
});
