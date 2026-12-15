import type { Post } from '../blog';

const post: Post = {
  slug: 'first-message-from-a-buying-signal',
  title: 'How to write a first message from a buying signal (with examples)',
  seoTitle: 'Writing a first message from a buying signal',
  excerpt:
    'Name the signal and its source, link it to a likely priority and ask one question. A short method, with four illustrative examples.',
  category: 'Account intelligence',
  date: '2026-12-13',
  updated: '2026-12-13',
  author: 'The Databery™ team',
  service: 'account-map',
  tldr: [
    'Say what you saw and where you saw it, so the buyer can check it.',
    'Connect the signal to one likely priority and ask one relevant question.',
    'Keep it short and drop fake personalisation; the signal is the personalisation.',
  ],
  related: ['what-are-buying-signals', 'how-many-accounts-small-outbound-team', 'b2b-trigger-events'],
  sections: [
    {
      paragraphs: [
        'A good first message from a buying signal names the event you saw and where you saw it, links it to a priority the company probably has, and asks one relevant question. It is short, honest about why you are writing, and free of fake personalisation. The signal gives you a reason to write. The message should not waste it.',
      ],
    },
    {
      heading: 'What is a buying signal, and why write from one?',
      paragraphs: [
        'A [buying signal](/glossary/#buying-signal) is a public event that suggests a company’s priorities, budget or team are changing in a way that makes your product more relevant. Common examples are job openings, a funding round, a new leader or a new site. For a fuller introduction, see our guide on [what buying signals are](/blog/what-are-buying-signals/).',
        'Writing from a signal is the core of [signal-based selling](/glossary/#signal-based-selling): choosing who to contact, and what to say, based on recent and verifiable events rather than a static list. The signal answers the question every buyer silently asks of a cold message: why me, and why now?',
      ],
    },
    {
      heading: 'What are the five parts of a signal-based first message?',
      paragraphs: ['Most good first messages built from a signal follow the same simple structure.'],
      list: [
        'Name the signal and its source. Say what happened and where you saw it: a careers page, a press release, a LinkedIn post, a news report. A [dated source](/glossary/#dated-source) lets the reader check that you are not guessing.',
        'Connect it to a likely priority. Say, in one sentence, what that event usually means for a team like theirs. Use “often” or “usually”, not “you must be struggling with”. You are making an informed guess, not a diagnosis.',
        'Ask one relevant question. One question the buyer can answer from their own experience, about their plans rather than your product. Several questions make a message feel like a form.',
        'Keep it short. A few sentences that fit on a phone screen without scrolling. Your product can wait for the reply.',
        'Avoid fake personalisation. Do not add details that look personal but say nothing, such as praise for a recent post you did not read.',
      ],
    },
    {
      heading: 'What counts as fake personalisation?',
      paragraphs: [
        'Fake personalisation is any detail added to make a message look researched when it is not relevant to why you are writing. It is easy to spot and it costs trust.',
      ],
      list: [
        '“Loved your recent post!” with no sign of what the post said.',
        'Mentioning the buyer’s college, hometown or hobbies to seem familiar.',
        'Flattery about the company’s “impressive growth” with no specific event behind it.',
        'A merged first name and company name dropped into an otherwise generic template.',
      ],
    },
    {
      heading: 'Illustrative examples from hiring and funding signals',
      paragraphs: [
        'The examples below are illustrative. The companies are fictional and unnamed, and the messages show the method rather than a template to copy word for word.',
        'Illustrative example, signal: job openings. An HR onboarding software company writes to a logistics company in Chennai whose careers page lists 35 openings for warehouse supervisors this quarter. Message: “Hi [name], I saw on your careers page that you are hiring 35 warehouse supervisors across Tamil Nadu this quarter. When teams hire at that pace, onboarding can become the bottleneck, with new supervisors waiting for training and system access. How are you planning to get new joiners productive in their first month?” Our [HR and staffing use case](/use-cases/hr-staffing/) shows a similar, fictional scenario built around a hiring push.',
        'Illustrative example, signal: new funding. A finance software company writes to a consumer brand in Mumbai that announced a funding round in a press release last week, mentioning plans to open two regional offices. Message: “Hi [name], congratulations on the funding round announced last week. Your release mentioned two new regional offices. When finance teams add locations after a round, month-end reporting is often the first process to strain. Is bringing reporting for the new offices into one place on your list for this year?”',
      ],
    },
    {
      heading: 'Illustrative examples from leadership and expansion signals',
      paragraphs: [
        'Illustrative example, signal: a new leader. A cybersecurity vendor writes to a private bank whose new chief information security officer (CISO) announced the role on LinkedIn three weeks ago. Message: “Hi [name], I saw your LinkedIn post about joining as CISO this month. New security leaders often start by reviewing what is already in place before setting priorities. Is the security of third-party suppliers part of that first review, or is it further down the list?” The [cybersecurity use case](/use-cases/cybersecurity/) covers this kind of signal in a fictional banking scenario.',
        'Illustrative example, signal: warehouse expansion. A warehouse management software company in Pune writes to a distributor in Gujarat that a business news report says is opening a new warehouse near Ahmedabad. Message: “Hi [name], I read in [publication] on [date] that you are opening a new warehouse near Ahmedabad later this year. A second site usually raises the question of whether stock, picking and dispatch can be tracked in one system. How are you planning to manage inventory across both sites once it opens?”',
        'Each message names the event and its source, offers one plausible consequence, and asks a question about the buyer’s plans. None of them pitches a product in the first line, and none claims to know more than the source shows.',
      ],
    },
    {
      heading: 'Who should get the message, and how should you follow up?',
      paragraphs: [
        'Send it to someone whose work the signal affects. A hiring push matters to the head of operations or HR. A new warehouse matters to supply chain and operations leaders. Use a [verified contact](/glossary/#verified-contact), meaning an email address or profile that has been checked as current, so the message reaches the person it was written for.',
        'Follow-ups should add something new rather than “just checking in”. Point to a second signal if one has appeared, share a short, relevant observation, or ask a narrower version of the same question. If the signal has gone stale and nothing new has happened, it is usually better to stop and come back when there is a fresh reason. Our article on [how many accounts a small outbound team needs](/blog/how-many-accounts-small-outbound-team/) looks at how much follow-up a small team can realistically handle.',
      ],
    },
    {
      heading: 'Where does Account Map fit?',
      paragraphs: [
        'The hardest part of this method is not the writing. It is finding a recent, relevant signal for each account and confirming that it is real. Databery’s [Account Map](/services/account-map/) delivers 25 to 50 accounts with recent buying signals, each linked to a dated source, with 3 to 5 verified contacts per account and a suggested topic based on the signal.',
        'The suggested topic is a starting point, not a finished message. Your team writes the message, in your own voice, using the method above. You can see [how Account Map research works](/how-it-works/#account-map), from your target profile to delivery.',
      ],
    },
  ],
};

export default post;
