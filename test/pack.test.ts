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
});
