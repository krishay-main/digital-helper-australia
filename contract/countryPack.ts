/**
 * The contract every country module implements.
 *
 * The app never branches on a country code. It reads everything that differs
 * between countries (words, colours, phone numbers, examples) from a pack.
 * Adding a country means adding a new package that exports one of these.
 */

export type CountryCode = 'IN' | 'AU';

/** Every piece of text the screens show. Each language a pack supports must provide all of them. */
export interface UiStrings {
  appName: string;
  greeting: string;
  greetingSub: string;
  explainTitle: string;
  explainDesc: string;
  call: string;
  reminder: string;
  talk: string;
  footer: string;
  back: string;
  settings: string;
  emergencyButton: string;
  explainResultTitle: string;
}

export interface Language {
  /** BCP 47 tag, for example "en-IN" or "hi-IN". */
  tag: string;
  /** Name shown to the user, written in that language. */
  label: string;
  strings: UiStrings;
}

export interface Theme {
  background: string;
  primary: string;
  primarySoft: string;
  primaryBorder: string;
}

export interface PhoneContact {
  id: string;
  name: string;
  role: string;
  /** E.164 when real. Demo packs use placeholder numbers that cannot be dialled. */
  phone: string;
  initials: string;
  /** Example contacts shipped with the app. The app never dials these. */
  demo?: boolean;
}

export interface HelpNumber {
  id: 'emergency' | 'scam-helpline';
  name: string;
  /** Digits as dialled, for example "112" or "1800595160". */
  dial: string;
  /** Digits as shown, for example "1800 595 160". */
  display: string;
  description: string;
}

export type MessageChannel = 'sms' | 'whatsapp' | 'email';
export type VerdictKind = 'scam' | 'code' | 'safe';

export interface SampleMessage {
  id: string;
  channel: MessageChannel;
  channelLabel: string;
  text: string;
  /** What a human reviewer decided this example is. Tests check the checker agrees. */
  expected: VerdictKind;
}

export interface AssistantFaq {
  id: string;
  question: string;
  answer: string;
}

export interface CountryPack {
  code: CountryCode;
  countryName: string;
  currency: { code: 'INR' | 'AUD'; symbol: string };
  /** First entry is the default language. */
  languages: [Language, ...Language[]];
  languageNote: string;
  theme: Theme;
  logo: 'lotus' | 'wattle';
  emergency: HelpNumber;
  scamHelpline: HelpNumber;
  /** Shown after a scam verdict: who to tell if money or details were lost. */
  scamReportAdvice: string;
  /** Extra scam warning signs specific to this country (matched case-insensitively). */
  scamSignals: { pattern: RegExp; reason: string }[];
  demoContacts: PhoneContact[];
  sampleMessages: SampleMessage[];
  reminderTypes: string[];
  faqs: AssistantFaq[];
  /** Where personal data for users from this country is stored. See the architecture doc. */
  dataRegion: 'ap-south-1' | 'ap-southeast-2';
}

/** Throws if a pack is incomplete, so a broken pack fails at start-up and in tests, not in front of a user. */
export function validatePack(pack: CountryPack): void {
  const problems: string[] = [];
  const keys = Object.keys(pack.languages[0].strings) as (keyof UiStrings)[];
  for (const lang of pack.languages) {
    for (const key of keys) {
      if (!lang.strings[key]?.trim()) problems.push(`${lang.tag}: missing "${key}"`);
    }
  }
  if (!/^\d+$/.test(pack.emergency.dial)) problems.push('emergency.dial must be digits');
  if (!/^\d+$/.test(pack.scamHelpline.dial)) problems.push('scamHelpline.dial must be digits');
  if (pack.sampleMessages.length === 0) problems.push('needs at least one sample message');
  if (pack.reminderTypes.length === 0) problems.push('needs at least one reminder type');
  if (problems.length) {
    throw new Error(`Country pack ${pack.code} is invalid:\n- ${problems.join('\n- ')}`);
  }
}
