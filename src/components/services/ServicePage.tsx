import { ArrowRight, Check, Clock3, Inbox, Layers, UsersRound, type LucideIcon } from 'lucide-react';
import { bookServiceHref } from '../../brand';
import {
  SERVICES_PATH,
  flagship,
  nameInSentence,
  serviceById,
  servicePath,
  type ServiceFormat,
  type ServiceId,
  type ServiceLine,
} from '../../content/services';
import { TOP_ACCOUNTS_HASH } from '../accounts/AccountsFlow';
import { accentStyle } from '../usecases/industryStyle';
import { ServiceVisual } from './ServiceVisuals';
import { serviceTile } from './serviceIcon';
import {
  CheckList,
  EngineStrip,
  OtherServices,
  PageHeader,
  Pill,
  PrimaryLink,
  Reveal,
  Section,
  SectionHeading,
  SecondaryLink,
  StepList,
} from './parts';
import { serviceIcon } from './serviceIcon';

/** Services that find accounts, where the free top-accounts preview is a natural next step. */
const previewable: ServiceId[] = ['ready-to-buy-program', 'account-intelligence', 'signal-watch'];

/** One service's own page, at /services/<id>/: what it is, what you get, how it works, then where to go next. */
export default function ServicePage({ id }: { id: ServiceId }) {
  const service = serviceById(id);
  const a = accentStyle[service.accent];
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { href: SERVICES_PATH, label: 'Services' }, { label: service.shortName }]}
        kicker={service.kicker}
        icon={serviceIcon[service.icon]}
        tile={serviceTile(service)}
        title={service.name}
        lead={service.headline}
        actions={
          <>
            <PrimaryLink href={bookServiceHref(id)} external>
              Book a call
            </PrimaryLink>
            {previewable.includes(id) ? (
              <SecondaryLink href={`#${TOP_ACCOUNTS_HASH}`}>See my top accounts</SecondaryLink>
            ) : (
              <SecondaryLink href={`${SERVICES_PATH}#compare`}>Compare services</SecondaryLink>
            )}
          </>
        }
        aside={<AtAGlance service={service} />}
      >
        <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">{service.summary}</p>
      </PageHeader>

      <Section id="what-you-get">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <Reveal>
            <SectionHeading eyebrow="What you get" title={service.includesTitle ?? 'What you get'} />
            <div className="mt-8">
              {id === 'account-intelligence' ? (
                <NumberedList items={service.includes} />
              ) : (
                <CheckList items={service.includes} accent={a.text} soft={a.soft} />
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:sticky lg:top-28">
            <ServiceVisual id={id} />
          </Reveal>
        </div>
      </Section>

      {service.formats && <Formats service={service} />}
      {service.phases && <Phases />}
      {service.plans && <Plans />}

      {service.steps.length > 0 && (
        <Section id="how-it-works" className="bg-slate-50/70">
          <SectionHeading eyebrow="How it works" title={`How ${service.shortName} works`} />
          <div className="mt-10">
            <StepList steps={service.steps} tile={a.tile} />
          </div>
        </Section>
      )}

      <EngineStrip />
      <OtherServices current={id} />
      <ServiceCTA service={service} />
    </>
  );
}

function AtAGlance({ service }: { service: ServiceLine }) {
  const rows: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: UsersRound, label: "Who it's for", value: service.whoFor },
    { icon: Clock3, label: 'Timeline', value: service.timeline },
    { icon: Layers, label: 'Format', value: service.format },
    { icon: Inbox, label: 'Delivered as', value: service.delivery },
  ];
  return (
    <div className="rounded-[28px] bg-white/90 p-6 shadow-[0_30px_80px_-50px_rgba(49,46,129,0.6)] ring-1 ring-white backdrop-blur sm:p-7">
      <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">At a glance</h2>
      <dl className="mt-3 divide-y divide-slate-100">
        {rows.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3.5 py-3.5 last:pb-0">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <div>
              <dt className="text-xs font-medium text-slate-500">{label}</dt>
              <dd className="mt-0.5 font-semibold leading-snug text-slate-900">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </div>
  );
}

/** The per-account list, numbered to match the markers on the example account. */
function NumberedList({ items }: { items: string[] }) {
  return (
    <ol className="divide-y divide-slate-200/80 overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
      {items.map((item, i) => (
        <li key={item} className="flex items-start gap-4 p-5 sm:px-6">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
            {i + 1}
          </span>
          <span className="text-[17px] leading-relaxed text-slate-800">{item}</span>
        </li>
      ))}
    </ol>
  );
}

/** Account Intelligence's two formats, side by side so they're easy to compare. */
function Formats({ service }: { service: ServiceLine }) {
  const formats = service.formats ?? [];
  return (
    <Section id="formats" className="bg-slate-50/70">
      <SectionHeading
        eyebrow="Two formats"
        title="Try it once, or keep it running"
        text="Both formats deliver every account in the same format. The Sprint is a single batch; the Retainer keeps new accounts coming every week."
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {formats.map((f, i) => (
          <Reveal key={f.id} delay={i * 0.08}>
            <FormatCard format={f} service={service} featured={i === 0} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function FormatCard({ format: f, service, featured }: { format: ServiceFormat; service: ServiceLine; featured: boolean }) {
  return (
    <article
      id={f.id}
      className="flex h-full scroll-mt-28 flex-col rounded-[28px] bg-white p-6 ring-1 ring-slate-200 sm:p-8"
    >
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
            featured ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-white'
          }`}
        >
          {f.badge}
        </span>
        <Pill>{f.timeline}</Pill>
        {featured && <Pill tone="bg-emerald-50 text-emerald-700" icon={Check}>Best way to start</Pill>}
      </div>
      <h3 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">{f.name}</h3>
      <p className="mt-3 text-lg leading-relaxed text-slate-700">{f.summary}</p>
      <p className="mt-4 rounded-2xl bg-indigo-50/70 px-4 py-3 text-sm text-indigo-950">
        <span className="font-semibold">Pick this if: </span>
        {f.pickIf}
      </p>

      <h4 className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">Includes</h4>
      <ul className="mt-3 space-y-2.5">
        {f.includes.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-slate-800">
            <Check className="mt-1 h-4 w-4 shrink-0 text-indigo-600" strokeWidth={3} />
            {item}
          </li>
        ))}
      </ul>

      <h4 className="mt-7 text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">How it works</h4>
      <div className="mt-3 flex-1">
        <StepList steps={f.steps} compact />
      </div>

      <div className="mt-7">
        <PrimaryLink href={bookServiceHref(service.id)} external>
          Start with the {f.badge === 'Monthly' ? 'Retainer' : 'Sprint'}
        </PrimaryLink>
      </div>
    </article>
  );
}

/** The program's four phases, left to right, each linked to the service it's built from. */
function Phases() {
  const phases = flagship.phases ?? [];
  return (
    <Section id="how-it-works" className="bg-slate-50/70">
      <SectionHeading
        eyebrow="How it works"
        title="Four phases, one program"
        text="The program brings our services together in order: first who to sell to, then the first accounts, then a steady weekly rhythm that gets sharper every month."
      />
      <ol className="relative mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <span
          aria-hidden="true"
          className="absolute left-[12%] right-[12%] top-[2.1rem] hidden h-px bg-gradient-to-r from-indigo-200 via-violet-200 to-orange-200 lg:block"
        />
        {phases.map((p, i) => {
          return (
            <li key={p.name} className="relative flex flex-col rounded-3xl bg-white p-6 ring-1 ring-slate-200">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-violet-500 to-orange-400 font-display text-lg font-bold text-white shadow-lg shadow-indigo-900/10">
                {i + 1}
              </span>
              <span className="mt-5 w-fit rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
                {p.when}
              </span>
              <h3 className="mt-2 text-xl font-bold text-slate-900">{p.name}</h3>
              <p className="mt-1.5 flex-1 leading-relaxed text-slate-600">{p.text}</p>
              {p.builtOn && (
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <span className="text-xs font-medium text-slate-500">Built on</span>
                  <ul className="mt-1 space-y-1">
                    {p.builtOn.map((b) => (
                      <li key={b.label}>
                        <a
                          href={`${servicePath(b.service)}${b.format ? `#${b.format}` : ''}`}
                          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                        >
                          {b.label}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

/** Launch and Scale as two cards with the numbers up front. */
function Plans() {
  const plans = flagship.plans ?? [];
  return (
    <Section id="options">
      <SectionHeading
        eyebrow="Program options"
        title="Choose how far to go"
        text="Both options include every phase of the program. They differ in length and volume."
      />
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <article
              className={`relative overflow-hidden rounded-[28px] p-7 sm:p-9 ${
                i === 1 ? 'bg-[#0c0a24] text-white' : 'bg-white ring-1 ring-slate-200'
              }`}
            >
              {i === 1 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgba(139,92,246,0.45),transparent)]"
                />
              )}
              <div className="relative">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-3xl font-bold">{p.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-sm font-semibold ${
                      i === 1 ? 'bg-white/10 text-violet-200' : 'bg-violet-50 text-violet-700'
                    }`}
                  >
                    {p.term}
                  </span>
                </div>
                <dl className="mt-8 grid grid-cols-2 gap-4">
                  {/* The number reads first, so it is shown above its label. */}
                  <div className="flex flex-col-reverse">
                    <dt className={`mt-1 text-sm ${i === 1 ? 'text-slate-300' : 'text-slate-600'}`}>
                      new accounts per month
                    </dt>
                    <dd className="font-display text-5xl font-bold tracking-tight">{p.newAccounts}</dd>
                  </div>
                  <div className="flex flex-col-reverse">
                    <dt className={`mt-1 text-sm ${i === 1 ? 'text-slate-300' : 'text-slate-600'}`}>
                      named accounts watched
                    </dt>
                    <dd className="font-display text-5xl font-bold tracking-tight">
                      <span className={`text-lg font-semibold ${i === 1 ? 'text-slate-400' : 'text-slate-500'}`}>up to </span>
                      {p.watched}
                    </dd>
                  </div>
                </dl>
                <div className="mt-8">
                  <PrimaryLink href={bookServiceHref(flagship.id)} external light={i === 1}>
                    Talk to us about {p.name}
                  </PrimaryLink>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ServiceCTA({ service }: { service: ServiceLine }) {
  return (
    <section className="px-2 py-10 sm:px-4 sm:py-14">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-indigo-600 px-6 py-16 text-center sm:py-20">
        <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.35)_1px,transparent_1px)] [background-size:22px_22px]" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Ready to talk about {nameInSentence(service)}?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-indigo-100">
            Tell us what you sell and who you sell to. We'll show you what it would look like for your market.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryLink href={bookServiceHref(service.id)} external light>
              Book a call
            </PrimaryLink>
            <SecondaryLink href={SERVICES_PATH} light>
              See all services
            </SecondaryLink>
          </div>
        </div>
      </div>
    </section>
  );
}
