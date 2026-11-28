/**
 * The Account Intelligence Engine: the process every Databery service runs on. Shown in full on /how-it-works/ and
 * summarized on the services pages.
 */

export const ENGINE_PATH = '/how-it-works/';
export const ENGINE_NAME = 'The Account Intelligence Engine';

export type EngineStepId = 'sources' | 'scoring' | 'verification' | 'people' | 'delivery';

/** The five steps, in order, as the summaries show them. */
export const engineSteps: { id: EngineStepId; title: string; text: string }[] = [
  { id: 'sources', title: 'Signal sources', text: 'Public buying signals, from funding to tenders.' },
  { id: 'scoring', title: 'Scoring', text: 'Each account scored on fit and on timing.' },
  { id: 'verification', title: 'Verification', text: "Checked at the source. If it can't be shown, it isn't sent." },
  { id: 'people', title: 'People mapping', text: 'Champion, decision maker and budget owner.' },
  { id: 'delivery', title: 'Delivery', text: 'To your CRM, inbox or a shared sheet, with a first message.' },
];

export type SourceIcon = 'funding' | 'leadership' | 'hiring' | 'expansion' | 'regulatory' | 'tenders' | 'news';

/** Step 1: where signals come from. All public. */
export const signalSources: { icon: SourceIcon; title: string; examples: string }[] = [
  { icon: 'funding', title: 'Funding and grants', examples: 'Funding rounds, investor announcements, government grants' },
  { icon: 'leadership', title: 'Leadership changes', examples: 'New executive hires and appointments' },
  { icon: 'hiring', title: 'Hiring', examples: 'Job posts that show new initiatives, tech changes or team build-outs' },
  { icon: 'expansion', title: 'Expansion', examples: 'New offices, plants, markets or acquisitions' },
  {
    icon: 'regulatory',
    title: 'Regulatory and financial',
    examples: 'Filings, earnings calls, compliance deadlines (for example NIS2 and DORA)',
  },
  { icon: 'tenders', title: 'Tenders', examples: 'Public procurement notices and RFPs' },
  { icon: 'news', title: 'Company news', examples: 'Press releases, local news and partnership announcements' },
];

/** Step 2: the two things every account is scored on. */
export const scoring = {
  fit: "How closely the account matches your ICP.",
  timing: 'How many independent signals point to a buying window, and how recent they are.',
  rule: 'An account with two or more fresh signals outranks one with a single old signal.',
};

/** Step 3. */
export const verification = [
  {
    title: 'Every signal is checked and dated',
    text: 'Each signal is checked against its original source, and dated.',
  },
  { title: 'Every contact is verified', text: 'Contacts are verified before delivery.' },
];

/** Step 4: the people we map at every account, not just one name. */
export const buyingRoles = [
  { role: 'Champion', text: 'Feels the problem every day and will push for a fix.' },
  { role: 'Decision maker', text: 'Makes the final call on what gets bought.' },
  { role: 'Budget owner', text: 'Controls the money the purchase comes from.' },
];

/** Step 5. */
export const delivery = {
  channels: ['Your CRM', 'Your inbox', 'A shared sheet'],
  message: 'Each account includes a first message written from its specific signal.',
  guarantee: 'Wrong signals and bounced emails are replaced free.',
};
