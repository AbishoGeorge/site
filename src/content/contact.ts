/** The contact page at /contact/. Every "Book a free call" button leads here unless a booking link is set. */
export const CONTACT_PATH = '/contact/';

/** `/contact/?service=<id>` opens the page with that service already selected. */
export const contactPathFor = (serviceId: string) => `${CONTACT_PATH}?service=${serviceId}`;

/**
 * The team sizes a visitor can pick. The Worker (worker/index.ts) imports this list to validate submissions, so
 * the form and the server always accept the same values.
 */
export const teamSizes = ['Just me', '2 to 10', '11 to 50', '51 to 200', 'More than 200'];

/** "Three steps to a plan", beside the form (deck slides 9 and 10). */
export const nextSteps = [
  { title: 'Send the form', text: 'Only your name and work email are required.' },
  { title: 'We reply to book your free 30-minute call', text: 'Tell us your goal, audience and deadline.' },
  {
    title: 'A written scope within 3 working days',
    text: 'If we can help, you get a fixed price, delivery dates and milestones.',
  },
];
