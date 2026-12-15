import { checkMessage, validatePack } from '@digital-helper/core';
import { describe, expect, it } from 'vitest';
import { australia } from '../src/index';

describe('australia pack', () => {
  it('is complete', () => {
    expect(() => validatePack(australia)).not.toThrow();
  });

  it.each(australia.sampleMessages)('checker agrees with the reviewed verdict for "$id"', (sample) => {
    expect(checkMessage(sample.text, australia).kind).toBe(sample.expected);
  });

  it('never shows a FAQ answer that asks for a code', () => {
    for (const faq of australia.faqs) expect(faq.answer).not.toMatch(/(tell|give|send) me (your|the) (otp|pin|code|password)/i);
  });

  it('marks every example contact as demo so it is never dialled', () => {
    expect(australia.demoContacts.every((c) => c.demo)).toBe(true);
  });
});
