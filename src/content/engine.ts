/**
 * How we find buyers worth calling: the process behind an Account Map (deck slides 4 and 5). Shown in full on
 * /how-it-works/ and summarised in the structured data and llms.txt.
 *
 * SOURCE OF TRUTH: the finalised deck. Only deck facts here: recent buying signals linked to a dated source, a fit
 * and timing score, 3 to 5 verified contacts per account with a suggested topic, the optional monthly refresh with
 * a weekly update, and free replacement of incorrect signals and bounced emails.
 */

export const ENGINE_PATH = '/how-it-works/';
export const ENGINE_NAME = 'How we find buyers worth calling';

export type EngineStepId = 'profile' | 'signals' | 'scoring' | 'contacts' | 'delivery';

/** The five steps, in order. Each id is also the anchor of its row on /how-it-works/. */
export const engineSteps: { id: EngineStepId; title: string; text: string }[] = [
  { id: 'profile', title: 'Your target profile', text: 'Tell us what you sell and who you want to reach.' },
  {
    id: 'signals',
    title: 'Recent buying signals',
    text: 'Such as new funding or job openings, each linked to a dated source.',
  },
  { id: 'scoring', title: 'Fit and timing', text: 'We score every account.' },
  {
    id: 'contacts',
    title: '3 to 5 verified contacts per account',
    text: 'With a suggested topic based on the signal.',
  },
  { id: 'delivery', title: 'Delivered', text: 'With an optional monthly refresh and a weekly update.' },
];

export type SourceIcon = 'funding' | 'hiring';

/** The kinds of buying signal the deck's worked example shows, with the kind of dated source each links to. */
export const signalSources: { icon: SourceIcon; title: string; examples: string }[] = [
  { icon: 'funding', title: 'New funding', examples: 'Company announcements' },
  { icon: 'hiring', title: 'Job openings', examples: 'Company careers pages' },
];

/** What every account is scored on. */
export const scoring = {
  fit: 'How well the account fits your target profile.',
  timing: 'How recent its buying signals are.',
  rule: 'Every signal links to a dated source.',
};

/** The verification promise (deck slides 2 and 4). */
export const verification = {
  title: 'Every signal, source and contact, verified.',
  text: 'Our researchers check each one before it reaches you, and we replace incorrect signals and bounced emails free of charge.',
};

/**
 * Who you get at each account. Kept as a list for the structured data; the deck states the number of verified
 * contacts, not their job titles.
 */
export const buyingRoles = [
  { role: '3 to 5 verified contacts', text: 'Per account, with a suggested topic based on the signal.' },
];

/** What arrives, and the replacement promise. */
export const delivery = {
  refresh: 'Optional monthly refresh: 25 to 50 new accounts each month and a weekly update.',
  message: 'Each account includes a suggested topic based on its signal.',
  guarantee: 'We replace incorrect signals and bounced emails free of charge.',
};
