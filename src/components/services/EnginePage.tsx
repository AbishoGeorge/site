import type { ReactNode } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  Building2,
  Clock3,
  Cog,
  Database,
  FileSearch,
  Landmark,
  Mail,
  MessageSquareText,
  Newspaper,
  RefreshCw,
  ScrollText,
  Sheet,
  ShieldCheck,
  Target,
  UserRoundCheck,
  UserRoundPlus,
  type LucideIcon,
} from 'lucide-react';
import { demoHref } from '../../brand';
import {
  ENGINE_NAME,
  buyingRoles,
  delivery,
  engineSteps,
  scoring,
  signalSources,
  verification,
  type EngineStepId,
  type SourceIcon,
} from '../../content/engine';
import { SERVICES_PATH } from '../../content/services';
import FinalCTA from '../FinalCTA';
import { PageHeader, PrimaryLink, Reveal, SecondaryLink } from './parts';
import { OtherServices } from './ServiceParts';

const sourceIcon: Record<SourceIcon, LucideIcon> = {
  funding: Banknote,
  leadership: UserRoundCheck,
  hiring: UserRoundPlus,
  expansion: Building2,
  regulatory: Landmark,
  tenders: ScrollText,
  news: Newspaper,
};

const stepNumber = (id: EngineStepId) => engineSteps.findIndex((s) => s.id === id) + 1;

/** /how-it-works/: the five steps Account Map and the Market Entry Program run on, one chapter each. */
export default function EnginePage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { label: 'How it works' }]}
        kicker="How it works"
        icon={Cog}
        title={ENGINE_NAME}
        lead="Account Map and the Market Entry Program run on the same five steps. Here's how we find the accounts, decide which are ready, and make sure every one is real before it reaches you."
        actions={
          <>
            <PrimaryLink href={demoHref} external>
              Book a demo
            </PrimaryLink>
            <SecondaryLink href={SERVICES_PATH}>See the services</SecondaryLink>
          </>
        }
        aside={<StepIndex />}
      />

      <div className="mx-auto max-w-7xl divide-y divide-slate-200 px-4 sm:px-6 lg:px-8">
        <Chapter id="sources" title="Signal sources" intro="We look for the public events that come before a purchase. All public sources.">
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {signalSources.map((s) => {
              const Icon = sourceIcon[s.icon];
              return (
                <li key={s.title} className="flex items-start gap-3.5 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{s.title}</h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-slate-600">{s.examples}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </Chapter>

        <Chapter id="scoring" title="Scoring" intro="Each account is scored on two things.">
          <div className="grid gap-3 sm:grid-cols-2">
            <ScoreCard icon={Target} title="Fit" text={scoring.fit} />
            <ScoreCard icon={Clock3} title="Timing" text={scoring.timing} />
          </div>
          <RankExample />
        </Chapter>

        <Chapter id="verification" title="Verification" intro="Nothing reaches you until it has been checked.">
          <div className="grid gap-3 sm:grid-cols-2">
            {verification.map((v, i) => (
              <div key={v.title} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  {i === 0 ? <FileSearch className="h-5 w-5" /> : <BadgeCheck className="h-5 w-5" />}
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
          <blockquote className="mt-3 flex items-center gap-4 rounded-2xl bg-emerald-600 p-5 text-white">
            <ShieldCheck className="h-8 w-8 shrink-0" />
            <p className="font-display text-xl font-bold sm:text-2xl">If a signal can't be shown, it isn't sent.</p>
          </blockquote>
        </Chapter>

        <Chapter
          id="people"
          title="People mapping"
          intro="For each account we identify three people, not just one name, so your message reaches everyone who decides."
        >
          <ol className="grid gap-3 sm:grid-cols-3">
            {buyingRoles.map((r, i) => (
              <li key={r.role} className="relative rounded-2xl bg-white p-5 ring-1 ring-slate-200">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 font-display text-sm font-bold text-white">
                  {['CH', 'DM', 'BO'][i]}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{r.role}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{r.text}</p>
              </li>
            ))}
          </ol>
        </Chapter>

        <Chapter id="delivery" title="Delivery" intro="Accounts arrive where your team already works, ready to act on.">
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
              <h3 className="font-semibold text-slate-900">Sent to</h3>
              <ul className="mt-3 space-y-2">
                {delivery.channels.map((c, i) => {
                  const Icon = [Database, Mail, Sheet][i];
                  return (
                    <li key={c} className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2.5 text-slate-800">
                      <Icon className="h-4 w-4 text-indigo-600" />
                      {c}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <MessageSquareText className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold text-slate-900">A first message for each account</h3>
              <p className="mt-1 leading-relaxed text-slate-600">{delivery.message}</p>
            </div>
            <div className="rounded-2xl bg-slate-900 p-5 text-white">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                <RefreshCw className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-semibold">Replaced free</h3>
              <p className="mt-1 leading-relaxed text-slate-300">{delivery.guarantee}</p>
            </div>
          </div>
        </Chapter>
      </div>

      <OtherServices
        only={['account-map', 'market-entry-program']}
        title="The services built on it"
        text="Account Map and the Market Entry Program both run on these five steps."
      />
      <FinalCTA />
    </>
  );
}

/** The five steps beside the page title, each a link to its chapter. */
function StepIndex() {
  return (
    <nav
      aria-label="The five steps"
      className="rounded-[28px] bg-white/90 p-3 shadow-[0_30px_80px_-50px_rgba(49,46,129,0.6)] ring-1 ring-white backdrop-blur"
    >
      <ol>
        {engineSteps.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} className="group flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-indigo-50/70">
              <span className="font-display text-lg font-bold text-indigo-600">0{i + 1}</span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-slate-900">{s.title}</span>
                <span className="block text-sm text-slate-500">{s.text}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 rotate-90 text-slate-400 transition-transform group-hover:translate-y-0.5 group-hover:text-slate-700" />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** One step: the number and title on the left (they stay in view on wide screens), the detail on the right. */
function Chapter({ id, title, intro, children }: { id: EngineStepId; title: string; intro: string; children: ReactNode }) {
  const n = stepNumber(id);
  return (
    <section id={id} className="scroll-mt-24 py-14 sm:py-20">
      <div className="grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="font-display text-6xl font-bold leading-none text-transparent [-webkit-text-stroke:1.5px_rgb(165,180,252)] sm:text-7xl">
            0{n}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
          <p className="mt-3 text-lg leading-relaxed text-slate-600">{intro}</p>
        </Reveal>
        <Reveal delay={0.08}>{children}</Reveal>
      </div>
    </section>
  );
}

function ScoreCard({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-200">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon className="h-5 w-5" />
      </span>
      <h3 className="mt-4 font-display text-xl font-bold text-slate-900">{title}</h3>
      <p className="mt-1 leading-relaxed text-slate-600">{text}</p>
    </div>
  );
}

/** Two accounts with the same fit: fresh, stacked signals beat one old one. */
function RankExample() {
  const accounts = [
    {
      rank: 1,
      name: 'Software company A',
      signals: [
        { text: 'New VP of Sales', when: '4 days ago' },
        { text: 'Hiring 6 sales reps', when: '9 days ago' },
      ],
      verdict: 'Two fresh signals',
      top: true,
    },
    {
      rank: 2,
      name: 'Software company B',
      signals: [{ text: 'Raised a Series A', when: '5 months ago' }],
      verdict: 'One old signal',
      top: false,
    },
  ];
  return (
    <figure className="mt-3 rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
      <figcaption className="font-semibold text-slate-900">{scoring.rule}</figcaption>
      <ol className="mt-4 space-y-2.5">
        {accounts.map((a) => (
          <li
            key={a.name}
            className={`flex flex-wrap items-center gap-3 rounded-xl bg-white p-3.5 ring-1 ${
              a.top ? 'ring-indigo-200 shadow-sm' : 'opacity-75 ring-slate-200'
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold ${
                a.top ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-600'
              }`}
            >
              #{a.rank}
            </span>
            <span className="font-semibold text-slate-900 sm:w-44">{a.name}</span>
            <span className="flex flex-1 flex-wrap gap-1.5">
              {a.signals.map((s) => (
                <span
                  key={s.text}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    a.top ? 'bg-orange-50 text-orange-700' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {s.text} · {s.when}
                </span>
              ))}
            </span>
            <span className={`text-xs font-semibold ${a.top ? 'text-emerald-700' : 'text-slate-500'}`}>{a.verdict}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-slate-500">Example: both accounts fit the ICP equally well.</p>
    </figure>
  );
}
