import type { ReactNode } from 'react';
import { CalendarClock, CalendarDays, Check, Clock, MapPin, Mail, type LucideIcon } from 'lucide-react';
import { brand } from '../../brand';
import { images } from '../../content/images';
import { applyHref, hiringSteps, openRole, people, teamAbout } from '../../content/careers';
import { Button, TextLink } from '../ui/Button';
import Chip from '../ui/Chip';
import Container from '../ui/Container';
import PaperArt from '../ui/PaperArt';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Steps from '../ui/Steps';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** "2026-12-12" to "12 December 2026", without Intl, so the server and the browser always agree. */
function formatDate(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/**
 * /careers/: an ink hero with the glass berry, the team (deck About sentence and three trait cards), the one open
 * role and how hiring works. Every section is static HTML that reads fine without JS; reveals only fade in.
 * Surfaces: ink hero, sand team, paper role, sand hiring, then the ink footer.
 */
export default function CareersPage() {
  return (
    <>
      <Hero />
      <Team />
      <OpenRole />
      <Hiring />
    </>
  );
}

/* Hero */

function Hero() {
  const berry = images.glassBerry;
  return (
    <section aria-labelledby="careers-title" className="relative isolate overflow-hidden bg-ink-950 text-white">
      <Container className="relative">
        {/* Desktop only: the glass berry sits inside the page column on the right. Its near-black background melts
            into ink through the gradients on every side, so the photo never shows an edge. */}
        <div aria-hidden="true" className="absolute inset-y-0 right-5 -z-10 hidden w-[58%] md:right-8 lg:block">
          <img
            src={berry.src}
            width={berry.width}
            height={berry.height}
            alt=""
            decoding="async"
            className="h-full w-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0B1030_6%,rgba(11,16,48,0)_50%,rgba(11,16,48,0)_88%,#0B1030_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,#0B1030_0%,rgba(11,16,48,0)_25%)]" />
        </div>
        <div className="flex min-h-[460px] max-w-[36rem] flex-col justify-center pb-16 pt-12 md:min-h-[520px] lg:pb-24 lg:pt-20">
          <h1 id="careers-title" className="font-display text-display text-white [text-wrap:balance]">
            Do work that <span className="text-berry-300">matters.</span>
          </h1>
          <p className="hero-in hero-in-lead mt-5 max-w-[46ch] text-lead text-mist">
            Join a small team of researchers and writers in Bengaluru, and bring the thing you do best.
          </p>
          <div className="hero-in hero-in-actions mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="#open-role" tone="dark">
              See the open role
            </Button>
            <Button href={applyHref} variant="secondary-dark" arrow={false}>
              Apply now
            </Button>
          </div>
          <ul className="hero-in hero-in-chips mt-8 flex flex-wrap gap-2" aria-label="Role at a glance">
            <li>
              <Chip tone="dark">{openRole.location}</Chip>
            </li>
            <li>
              <Chip tone="dark">{openRole.type}</Chip>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* Team */

function Team() {
  return (
    <Section id="our-people" surface="sand" labelledBy="team-title">
      <div className="grid gap-y-8 lg:grid-cols-12 lg:items-center lg:gap-x-12">
        <div className="lg:col-span-6">
          <SectionHeading id="team-title" title="A small team that" emphasis="checks its work." className="mb-6 lg:mb-6 [&>div]:lg:col-span-12" />
          <Reveal>
            {teamAbout.map((t) => (
              <p key={t} className="mb-3 max-w-[60ch] text-body text-ink-soft last:mb-0">
                {t}
              </p>
            ))}
          </Reveal>
        </div>
        <Reveal className="lg:col-span-6">
          <Photo image={images.scene09EditorialReview} aspect="3/2" sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw" />
        </Reveal>
      </div>
      <ul className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6 lg:mt-14">
        {people.map((p, i) => (
          <Reveal as="li" key={p.title} index={i}>
            <div className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 lg:p-7">
              <PaperArt image={p.image} size={88} surface="bare" className="-ml-2 -mt-2" />
              <h3 className="mt-4 font-display text-h3 text-ink">{p.title}</h3>
              <p className="mt-2 text-body text-ink-soft">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/* Open role */

function OpenRole() {
  // `shown`: the label is printed too (two dates side by side would be ambiguous without it).
  const facts: { icon: LucideIcon; label: string; value: string; shown?: boolean }[] = [
    { icon: MapPin, label: 'Location', value: openRole.location },
    { icon: Clock, label: 'Type', value: openRole.type },
    { icon: CalendarDays, label: 'Posted', value: formatDate(openRole.posted), shown: true },
    { icon: CalendarClock, label: 'Open until', value: formatDate(openRole.closes), shown: true },
  ];
  return (
    <Section id="open-role" surface="paper" labelledBy="role-title">
      <SectionHeading
        id="role-title"
        title="One role,"
        emphasis="open now."
        support="We do not hire to fill a box. If you are very good at what you do, this is your invitation."
      />
      <Reveal>
        <article
          aria-labelledby="role-name"
          className="overflow-hidden rounded-3xl border border-line bg-white"
        >
          <header className="grid gap-6 border-b border-line p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8 lg:p-10">
            <div className="lg:col-span-8">
              <p className="text-label text-berry-700">{openRole.kind}</p>
              <h3 id="role-name" className="mt-2 font-display text-[1.75rem] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[2rem]">
                {openRole.title}
              </h3>
              <p className="mt-3 max-w-[60ch] text-body text-ink-soft">{openRole.summary}</p>
              <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-small text-ink-soft">
                {facts.map(({ icon: Icon, label, value, shown }) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <Icon aria-hidden="true" className="h-4 w-4 text-berry-700" strokeWidth={1.75} />
                    <dt className={shown ? '' : 'sr-only'}>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <Button href={applyHref}>Apply now</Button>
              <span className="text-small text-ink-muted">or write to {brand.email}</span>
            </div>
          </header>

          <div className="grid gap-x-10 gap-y-8 p-6 sm:p-8 md:grid-cols-2 lg:p-10">
            <RoleBlock title="About the role">
              {openRole.about.map((t) => (
                <p key={t} className="mb-3 text-body text-ink-soft last:mb-0">
                  {t}
                </p>
              ))}
            </RoleBlock>
            <RoleBlock title="What you might do">
              <CheckList items={openRole.mightDo} />
            </RoleBlock>
            <RoleBlock title="What we look for">
              <CheckList items={openRole.lookFor} />
            </RoleBlock>
            <RoleBlock title="What we offer">
              <CheckList items={openRole.offer} />
            </RoleBlock>
          </div>

          <div className="m-3 rounded-2xl bg-berry-50 p-6 sm:m-4 sm:p-7 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div>
              <h4 className="font-display text-h3 text-ink">How to apply</h4>
              <p className="mt-2 text-body text-ink-soft">
                Email{' '}
                <a href={applyHref} className="break-all font-semibold text-berry-700 underline-offset-4 hover:underline">
                  {brand.email}
                </a>{' '}
                with:
              </p>
              <ol className="mt-3 space-y-1.5 text-body text-ink-soft">
                {openRole.apply.map((a, i) => (
                  <li key={a} className="flex gap-3">
                    <span aria-hidden="true" className="w-4 shrink-0 font-display font-extrabold text-berry-700">
                      {i + 1}
                    </span>
                    {a}
                  </li>
                ))}
              </ol>
            </div>
            <div className="mt-6 shrink-0 lg:mt-0">
              <Button href={applyHref} arrow={false} className="gap-2.5">
                <Mail aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={2} />
                Apply now
              </Button>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  );
}

function RoleBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h4 className="font-display text-h3 text-ink">{title}</h4>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((it) => (
        <li key={it} className="flex gap-3 text-body text-ink-soft">
          <Check aria-hidden="true" className="mt-[5px] h-4 w-4 shrink-0 text-verify" strokeWidth={2.25} />
          <span>{it}</span>
        </li>
      ))}
    </ul>
  );
}

/* Hiring */

function Hiring() {
  return (
    <Section surface="sand" labelledBy="hiring-title">
      <SectionHeading
        id="hiring-title"
        title="From hello"
        emphasis="to offer."
        support="Simple, personal and honest."
      />
      <Steps items={hiringSteps} layout="columns" />
      <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-14">
        <Button href={applyHref}>Apply now</Button>
        <TextLink href="#open-role">Back to the role</TextLink>
      </Reveal>
    </Section>
  );
}
