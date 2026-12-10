import type { ReactNode } from 'react';
import {
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  Banknote,
  BarChart3,
  Building2,
  CalendarCheck,
  FileText,
  Flame,
  Landmark,
  Link2,
  Mail,
  MessageSquareText,
  Swords,
  Target,
  UserRoundCheck,
  UserRoundPlus,
  Users,
} from 'lucide-react';
import type { ServiceId } from '../../content/services';

/**
 * One example of what each service delivers, shown beside its "What you get" list. The companies and people are
 * invented and described by what they do; each visual says it's an example.
 */
export function ServiceVisual({ id }: { id: ServiceId }) {
  switch (id) {
    case 'ready-to-buy-program':
      return <ProgramMonth />;
    case 'account-intelligence':
      return <SampleAccount />;
    case 'signal-watch':
      return <WeeklyDigest />;
    case 'icp-trigger-discovery':
      return <IcpFindings />;
    case 'market-entry-research':
      return <MarketReport />;
  }
}

function Frame({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-[28px] bg-white shadow-[0_30px_80px_-45px_rgba(49,46,129,0.55)] ring-1 ring-slate-200">
      <figcaption className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-5 py-3">
        <span className="font-semibold text-slate-900">{title}</span>
        <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-500 ring-1 ring-slate-200">
          {label}
        </span>
      </figcaption>
      <div className="p-5">{children}</div>
    </figure>
  );
}

/** Numbered tag matching the numbered "What you get for each account" list. */
function Marker({ n }: { n: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-900 text-[10px] font-bold text-white"
    >
      {n}
    </span>
  );
}

const contacts = [
  { initials: 'RK', title: 'Head of Finance Ops', role: 'Champion' },
  { initials: 'DM', title: 'Chief Financial Officer', role: 'Decision maker' },
  { initials: 'JL', title: 'VP Finance', role: 'Budget owner' },
];

function SampleAccount() {
  return (
    <Frame title="One account, as it arrives" label="Example">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="font-display text-lg font-bold text-slate-900">Payments company</div>
          <div className="text-sm text-slate-500">London · 220 staff</div>
        </div>
        <div className="flex items-center gap-2">
          <Marker n={5} />
          <div className="text-right">
            <div className="font-display text-xl font-bold leading-none text-slate-900">
              4<span className="text-sm text-slate-400">/5</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500">relevance</div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-start gap-3 rounded-2xl bg-orange-50/70 p-3.5">
        <Marker n={1} />
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-orange-700">
            <Banknote className="h-3.5 w-3.5" />
            Funding
          </div>
          <div className="mt-0.5 text-sm font-semibold text-slate-900">Raised a Series B to expand into Germany</div>
          <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <Link2 className="h-3 w-3" />
            Press release · 6 days ago
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-3 rounded-2xl bg-indigo-50/70 p-3.5">
        <Marker n={2} />
        <div>
          <div className="text-xs font-semibold text-indigo-700">Why now</div>
          <p className="mt-0.5 text-sm leading-relaxed text-slate-700">
            New money and a new country: they're hiring a finance team in Berlin this quarter.
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <Marker n={3} />
        <ul className="min-w-0 flex-1 space-y-2">
          {contacts.map((c) => (
            <li key={c.role} className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-[10px] font-bold text-white">
                {c.initials}
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-slate-800">{c.title}</span>
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-600" aria-label="Verified" />
              <span className="hidden shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-indigo-700 ring-1 ring-indigo-100 min-[420px]:inline">
                {c.role}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex items-start gap-3">
        <Marker n={4} />
        <div className="min-w-0 flex-1 rounded-2xl p-3.5 ring-1 ring-slate-200">
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <Mail className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-medium text-slate-700">Setting up finance in Germany</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            Congrats on the Series B. Opening a German entity usually means a second ledger, local payroll and…
          </p>
        </div>
      </div>
    </Frame>
  );
}

const month = [
  { week: 'Week 1', mon: 'New in-window accounts', thu: 'Which named accounts moved' },
  { week: 'Week 2', mon: 'New in-window accounts', thu: 'Which named accounts moved' },
  { week: 'Week 3', mon: 'New in-window accounts', thu: 'Which named accounts moved' },
  { week: 'Week 4', mon: 'New in-window accounts', thu: 'Which named accounts moved' },
];

function ProgramMonth() {
  return (
    <Frame title="A month on the program" label="From month 2">
      <div className="grid grid-cols-[auto_1fr_1fr] gap-2 text-sm">
        <span />
        <span className="px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Monday</span>
        <span className="px-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Thursday</span>
        {month.map((w) => (
          <div key={w.week} className="contents">
            <span className="flex items-center pr-1 text-xs font-semibold text-slate-500">{w.week}</span>
            <span className="flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-2.5 text-indigo-900">
              <UserRoundPlus className="h-4 w-4 shrink-0 text-indigo-600" />
              <span className="leading-tight">{w.mon}</span>
            </span>
            <span className="flex items-center gap-2 rounded-xl bg-orange-50 px-3 py-2.5 text-orange-900">
              <Flame className="h-4 w-4 shrink-0 text-orange-600" />
              <span className="leading-tight">{w.thu}</span>
            </span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-emerald-50 px-3 py-3 text-sm text-emerald-900">
        <CalendarCheck className="h-4 w-4 shrink-0 text-emerald-600" />
        <span>
          <span className="font-semibold">Monthly tune:</span> 30 minutes on what converted, then triggers and scoring are
          adjusted.
        </span>
      </div>
    </Frame>
  );
}

const moved = [
  {
    account: 'Logistics group · Rotterdam',
    icon: UserRoundCheck,
    change: 'New CIO appointed',
    contact: 'CIO',
    angle: 'First-100-days review of IT vendors',
  },
  {
    account: 'Retail bank · Dublin',
    icon: Landmark,
    change: 'DORA program in annual report',
    contact: 'Head of Third-Party Risk',
    angle: 'Supplier risk before the next audit',
  },
  {
    account: 'Manufacturer · Pune',
    icon: Building2,
    change: 'New plant announced',
    contact: 'VP Operations',
    angle: 'Systems for the new site',
  },
];

const heat = [
  { label: 'Retail bank · Dublin', score: 92, trend: 'up' },
  { label: 'Logistics group · Rotterdam', score: 86, trend: 'up' },
  { label: 'Insurer · Manchester', score: 71, trend: 'down' },
  { label: 'Manufacturer · Pune', score: 64, trend: 'up' },
];

function WeeklyDigest() {
  return (
    <Frame title="Thursday digest: 3 of 120 accounts moved" label="Example">
      <ul className="space-y-2.5">
        {moved.map((m) => (
          <li key={m.account} className="rounded-2xl bg-slate-50 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-sm font-semibold text-slate-900">{m.account}</span>
              <span className="shrink-0 rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-semibold text-orange-700">
                Moved
              </span>
            </div>
            <div className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-700">
              <m.icon className="h-3.5 w-3.5 shrink-0 text-orange-600" />
              {m.change}
            </div>
            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs text-slate-500">
              <span>
                Contact: <span className="font-medium text-slate-700">{m.contact}</span>
              </span>
              <span>
                Angle: <span className="font-medium text-slate-700">{m.angle}</span>
              </span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-4 rounded-2xl p-3.5 ring-1 ring-slate-200">
        <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
          <Flame className="h-3.5 w-3.5 text-orange-500" />
          Monthly heat ranking
        </div>
        <ol className="mt-3 space-y-2">
          {heat.map((h, i) => (
            <li key={h.label} className="flex items-center gap-2.5 text-xs">
              <span className="w-3 font-bold text-slate-400">{i + 1}</span>
              <span className="w-40 shrink-0 truncate text-slate-700 sm:w-48">{h.label}</span>
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <span
                  className="block h-full rounded-full bg-gradient-to-r from-amber-400 to-rose-500"
                  style={{ width: `${h.score}%` }}
                />
              </span>
              {h.trend === 'up' ? (
                <ArrowUp className="h-3.5 w-3.5 text-emerald-600" aria-label="Rising" />
              ) : (
                <ArrowDown className="h-3.5 w-3.5 text-slate-400" aria-label="Cooling" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}

const profile = [
  { label: 'Industry', value: 'Fintech and payments' },
  { label: 'Size', value: '200 to 1,000 staff' },
  { label: 'Region', value: 'UK and Ireland' },
  { label: 'Tech stack', value: 'Salesforce, NetSuite' },
  { label: 'Buying roles', value: 'CFO, Head of Finance Ops' },
];

const triggers = [
  { label: 'New CFO or finance leader', weight: 94 },
  { label: 'Series B or later funding', weight: 81 },
  { label: 'Finance team hiring', weight: 70 },
  { label: 'New entity abroad', weight: 58 },
  { label: 'ERP or billing change', weight: 46 },
];

function IcpFindings() {
  return (
    <Frame title="Findings, from your past wins" label="Example">
      <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <Target className="h-3.5 w-3.5 text-emerald-600" />
        Your ICP
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-2">
        {profile.map((p) => (
          <div key={p.label} className="rounded-xl bg-emerald-50/70 px-3 py-2 last:col-span-2">
            <dt className="text-[11px] font-medium text-emerald-700">{p.label}</dt>
            <dd className="text-sm font-semibold text-slate-900">{p.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <BarChart3 className="h-3.5 w-3.5 text-emerald-600" />
        Ranked buying triggers
      </div>
      <ol className="mt-3 space-y-2.5">
        {triggers.map((t, i) => (
          <li key={t.label} className="text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-800">
                <span className="mr-2 font-bold text-slate-400">{i + 1}</span>
                {t.label}
              </span>
            </div>
            <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-slate-100">
              <span
                className="block h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-600"
                style={{ width: `${t.weight}%` }}
              />
            </span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

const chapters = [
  { icon: BarChart3, title: 'Market size and structure' },
  { icon: Swords, title: 'Competitor landscape' },
  { icon: FileText, title: 'Local triggers and regulations' },
  { icon: Users, title: 'First 50 target accounts, with contacts' },
  { icon: MessageSquareText, title: 'Recommended entry approach' },
];

function MarketReport() {
  return (
    <Frame title="Market entry report" label="Example">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 p-5 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:14px_14px]"
        />
        <div className="relative">
          <div className="text-xs font-semibold uppercase tracking-wider text-sky-100">Entering</div>
          <div className="font-display text-2xl font-bold">Germany</div>
          <div className="mt-1 text-sm text-sky-100">For a UK software company selling to mid-market finance teams</div>
        </div>
      </div>
      <ol className="mt-4 space-y-2">
        {chapters.map((c, i) => (
          <li key={c.title} className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-2.5 text-sm">
            <span className="w-5 font-display font-bold text-sky-600">{i + 1}</span>
            <c.icon className="h-4 w-4 shrink-0 text-slate-500" />
            <span className="text-slate-800">{c.title}</span>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-center text-xs text-slate-500">Presented on a call at the end of week 3 or 4.</p>
    </Frame>
  );
}
