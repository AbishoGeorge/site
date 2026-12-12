/** The contact page at /contact/. Every "Book a demo" and "Book a call" button leads here. */
export const CONTACT_PATH = '/contact/';

/** `/contact/?service=<id>` opens the page with that service already selected. */
export const contactPathFor = (serviceId: string) => `${CONTACT_PATH}?service=${serviceId}`;

export const teamSizes = ['Just me', '2-10', '11-50', '51-200', '200+'];

/** "What happens next", beside the form. */
export const nextSteps = [
  { title: 'Send the form', text: 'It takes about a minute. Only your name and work email are required.' },
  { title: 'We email you', text: 'To pick a time for a 20-minute call that suits you.' },
  {
    title: 'See your market',
    text: 'On the call we walk you through accounts in your market that are ready to buy, and which service fits.',
  },
];

/** The FAQ questions shown under the form, by their exact wording in faqs.ts. */
export const contactFaqs = [
  'Which service should I start with?',
  'What happens if a signal is wrong or an email bounces?',
  'How do accounts reach my team?',
];
