import type { CountryPack, UiStrings } from '@digital-helper/core';

const en: UiStrings = {
  appName: 'Digital Helper',
  greeting: "G'day!",
  greetingSub: 'How can I help you today?',
  explainTitle: 'Explain a Message',
  explainDesc: 'Understand texts, emails and WhatsApp messages',
  call: 'Call Someone',
  reminder: 'Set a Reminder',
  talk: 'Talk to Me',
  footer: 'Technology, made simple for our seniors',
  back: 'Back',
  settings: 'Settings',
  emergencyButton: 'Emergency help: 000',
  explainResultTitle: 'What this message means',
};

export const australia: CountryPack = {
  code: 'AU',
  countryName: 'Australia',
  currency: { code: 'AUD', symbol: '$' },
  languages: [{ tag: 'en-AU', label: 'English (Australia)', strings: en }],
  languageNote: 'More languages, such as Mandarin, Greek, Italian and Vietnamese, can be added later.',
  theme: { background: '#F6F5EF', primary: '#245C4E', primarySoft: '#E2F0EC', primaryBorder: '#2F6F5E' },
  logo: 'wattle',
  emergency: {
    id: 'emergency',
    name: 'Emergency',
    dial: '000',
    display: '000',
    description: 'Police, fire and ambulance',
  },
  scamHelpline: {
    id: 'scam-helpline',
    name: 'IDCARE scam support',
    dial: '1800595160',
    display: '1800 595 160',
    description: 'If you were scammed or shared details',
  },
  scamReportAdvice:
    'Call your bank first. IDCARE can help on 1800 595 160, and you can report the scam at scamwatch.gov.au.',
  scamSignals: [
    { pattern: /\bmygov\b.{0,80}(link|verify|refund|http|\.com)/i, reason: 'myGov never sends a link to sign in or claim a refund.' },
    { pattern: /\b(toll|e-?tag)\b.{0,60}(unpaid|overdue|fine)/i, reason: 'Toll companies do not demand payment through a text link.' },
    { pattern: /\bhi (mum|dad)\b/i, reason: 'The "Hi Mum" or "Hi Dad" message is a very common scam.' },
  ],
  // Phone numbers are from the ranges ACMA reserves for fiction, so they reach nobody.
  demoContacts: [
    { id: 'sarah', name: 'Sarah', role: 'Daughter', phone: '+61 491 570 156', initials: 'SA', demo: true },
    { id: 'james', name: 'James', role: 'Son', phone: '+61 491 570 157', initials: 'JA', demo: true },
    { id: 'gp', name: 'Greenhill Medical', role: 'GP clinic', phone: '+61 2 5550 1234', initials: 'GM', demo: true },
  ],
  sampleMessages: [
    {
      id: 'mygov-refund',
      channel: 'sms',
      channelLabel: 'Text message',
      expected: 'scam',
      text: 'myGov: You are eligible for a tax refund of $512.80. Verify your details today at mygov-refund-au.com',
    },
    {
      id: 'hi-mum',
      channel: 'whatsapp',
      channelLabel: 'WhatsApp',
      expected: 'scam',
      text: "Hi Mum, I dropped my phone so this is my new number. Can you help me pay a bill today? I'll pay you back.",
    },
    {
      id: 'parcel',
      channel: 'sms',
      channelLabel: 'Text message',
      expected: 'scam',
      text: 'Your parcel could not be delivered. Pay the $2.99 redelivery fee within 24 hours: parcel-redeliver.info',
    },
    {
      id: 'gp-appointment',
      channel: 'sms',
      channelLabel: 'Text message',
      expected: 'safe',
      text: 'Reminder: your appointment at Greenhill Medical is on Thu at 10:30am. Reply Y to confirm.',
    },
  ],
  reminderTypes: ['Take medicine', 'GP appointment', 'Call family', 'Pay a bill'],
  faqs: [
    {
      id: 'text-size',
      question: 'How do I make the text bigger?',
      answer:
        "Let's do it together:\n1. Open Settings on your phone.\n2. On iPhone tap Display & Brightness, then Text Size. On Android tap Display, then Font size.\n3. Move the slider to the right.\nTell me if you get stuck.",
    },
    {
      id: 'mygov',
      question: 'What is myGov?',
      answer:
        "myGov is the government's website and app for Medicare, Centrelink and the ATO.\nmyGov will not send you a text or email with a link to sign in.\nAlways open the myGov app, or type my.gov.au yourself.",
    },
    {
      id: 'code-call',
      question: 'Someone on the phone asked for my code',
      answer:
        'Please do not share it. Hang up the call.\nBanks, myGov and the police never ask for your code.\nIf you already shared it, call your bank now. IDCARE can help on 1800 595 160. You can find it in Call Someone.',
    },
    {
      id: 'whatsapp-video',
      question: 'How do I video call on WhatsApp?',
      answer:
        "1. Open WhatsApp (the green icon).\n2. Tap the person's name.\n3. Tap the camera icon at the top.\nTheir phone will ring. Hold your phone in front of your face so they can see you.",
    },
  ],
  dataRegion: 'ap-southeast-2',
};
