import { ArrowUpRight, Briefcase, Check, Clock, MapPin, Sparkles } from 'lucide-react';
import { brand } from '../../brand';
import { openRole, people, principles } from '../../content/careers';
import { PageHeader, Reveal, Section, SectionHeading } from '../services/parts';

const applyHref = `mailto:${brand.email}?subject=${encodeURIComponent(`Application: ${openRole.title}`)}`;

/** /careers/: who works at Databery, how we work, and the one open role. */
export default function CareersPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Careers' }]}
        kicker="Careers"
        icon={Briefcase}
        title="Do work that matters, with people who are very good at it."
        lead={`${brand.tm} is a small team of passionate people who care about getting it right. We are looking for creative minds who want their work to change results for real clients.`}
        actions={
          <>
            <a
              href="#open-role"
              className="group inline-flex items-center justify-between gap-4 rounded-full bg-slate-900 py-1.5 pl-6 pr-1.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5"
            >
              See the open role
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </>
        }
        aside={<RoleSummary />}
      />

      <Section id="our-people">
        <SectionHeading
          eyebrow="Our people"
          title="The people behind Databery"
          text="Different skills, one thing in common: each of us is very good at what we do, and cares about doing it properly. These are the people you would work alongside."
        />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-3xl bg-slate-200 ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-3">
          {people.map((p, i) => (
            <li key={p.title} className="bg-white">
              <Reveal delay={(i % 3) * 0.06} className="h-full p-7 sm:p-8">
                <span className="font-mono text-xs font-semibold tracking-wider text-indigo-600">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <section className="px-2 sm:px-4">
        <div className="mx-auto max-w-[1600px] rounded-[28px] bg-slate-950 px-5 py-16 sm:px-10 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <SectionHeading
              light
              eyebrow="How we work"
              title="Passion, held to a high standard"
              text="We take our clients’ goals personally. That shows up in a few simple principles."
            />
            <ul className="grid gap-4 sm:grid-cols-2">
              {principles.map((p, i) => (
                <li key={p.title}>
                  <Reveal delay={i * 0.06} className="h-full rounded-2xl bg-white/[0.04] p-6 ring-1 ring-white/10">
                    <h3 className="font-semibold text-white">{p.title}</h3>
                    <p className="mt-2 leading-relaxed text-slate-400">{p.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Section id="open-role">
        <SectionHeading eyebrow="Open role" title="Join us" />
        <Reveal className="mt-10">
          <article className="overflow-hidden rounded-[28px] bg-white ring-1 ring-slate-200 shadow-[0_40px_80px_-60px_rgba(15,23,42,0.5)]">
            <header className="flex flex-col gap-6 border-b border-slate-200 bg-slate-50/70 p-7 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700 ring-1 ring-indigo-100">
                  <Sparkles className="h-3.5 w-3.5" />
                  {openRole.kind}
                </span>
                <h3 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{openRole.title}</h3>
                <RoleMeta className="mt-4" />
              </div>
              <ApplyButton />
            </header>

            <div className="grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
              <div>
                <p className="text-lg leading-relaxed text-slate-800">{openRole.summary}</p>
                {openRole.about.map((t) => (
                  <p key={t} className="mt-4 leading-relaxed text-slate-600">
                    {t}
                  </p>
                ))}
                <RoleList title="What you might do" items={openRole.mightDo} />
                <RoleList title="What we look for" items={openRole.lookFor} />
              </div>
              <aside className="space-y-6">
                <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                  <h4 className="font-semibold text-slate-900">What you get</h4>
                  <ul className="mt-4 space-y-3">
                    {openRole.offer.map((o) => (
                      <li key={o} className="flex gap-3 text-slate-700">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-indigo-600" strokeWidth={3} />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl bg-slate-900 p-6 text-white">
                  <h4 className="font-semibold">How to apply</h4>
                  <p className="mt-2 text-sm text-slate-300">
                    Email{' '}
                    <a href={applyHref} className="font-medium text-white underline-offset-2 hover:underline">
                      {brand.email}
                    </a>{' '}
                    with:
                  </p>
                  <ol className="mt-4 space-y-3">
                    {openRole.apply.map((a, i) => (
                      <li key={a} className="flex gap-3 text-sm text-slate-200">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold">
                          {i + 1}
                        </span>
                        <span className="pt-0.5">{a}</span>
                      </li>
                    ))}
                  </ol>
                  <ApplyButton light className="mt-6 w-full" />
                </div>
              </aside>
            </div>
          </article>
        </Reveal>
        <p className="mt-6 text-sm text-slate-500">
          Not sure you fit a box? Write to us anyway. Tell us what you do best.
        </p>
      </Section>
    </>
  );
}

function RoleMeta({ className = '' }: { className?: string }) {
  return (
    <dl className={`flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600 ${className}`}>
      <div className="flex items-center gap-1.5">
        <dt className="sr-only">Location</dt>
        <MapPin className="h-4 w-4 text-slate-400" />
        <dd>{openRole.location}</dd>
      </div>
      <div className="flex items-center gap-1.5">
        <dt className="sr-only">Type</dt>
        <Clock className="h-4 w-4 text-slate-400" />
        <dd>{openRole.type}</dd>
      </div>
    </dl>
  );
}

function RoleList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="mt-9">
      <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-500">{title}</h4>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex gap-3 leading-relaxed text-slate-700">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ApplyButton({ light, className = '' }: { light?: boolean; className?: string }) {
  return (
    <a
      href={applyHref}
      className={`group inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors ${
        light ? 'bg-white text-slate-900 hover:bg-slate-100' : 'bg-slate-900 text-white hover:bg-slate-800'
      } ${className}`}
    >
      Apply now
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}

/** Beside the page title: the one open role at a glance. */
function RoleSummary() {
  return (
    <a
      href="#open-role"
      className="group block rounded-[28px] bg-white/90 p-7 shadow-[0_30px_80px_-50px_rgba(49,46,129,0.6)] ring-1 ring-white backdrop-blur transition-shadow hover:shadow-[0_30px_80px_-40px_rgba(49,46,129,0.7)]"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">1 open role</p>
      <h2 className="mt-3 text-2xl font-bold text-slate-900">{openRole.title}</h2>
      <p className="mt-2 leading-relaxed text-slate-600">
        For creative, passionate people who can add value to Databery and to our clients.
      </p>
      <RoleMeta className="mt-5" />
      <span className="mt-6 inline-flex items-center gap-1.5 font-semibold text-indigo-700">
        Read the role
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}
