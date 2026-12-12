import { ArrowRight, Layers } from 'lucide-react';
import { demoHref } from '../../brand';
import { services } from '../../content/services';
import FinalCTA from '../FinalCTA';
import Services from '../Services';
import { pathToService } from './links';
import { PageHeader, PrimaryLink, SecondaryLink } from './parts';
import { serviceStyle } from './serviceStyle';

/** /services/: every service line on one page, grouped as on the home page, each linking to its own page. */
export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Services' }]}
        kicker="Services"
        icon={Layers}
        title="Find the right buyers. Earn their attention."
        lead="Four focused services with clear scopes, and a custom option when you need something different. Use one, or combine them under one plan."
        actions={
          <>
            <PrimaryLink href={demoHref} external>
              Book a discovery call
            </PrimaryLink>
            <SecondaryLink href="#services">See all services</SecondaryLink>
          </>
        }
        aside={<ServiceIndex />}
      />
      <Services bare />
      <div className="h-16 sm:h-24" />
      <FinalCTA />
    </>
  );
}

/** Every service in a short list beside the page title, for jumping straight to one. */
function ServiceIndex() {
  return (
    <nav
      aria-label="Services"
      className="rounded-[28px] bg-white/90 p-3 shadow-[0_30px_80px_-50px_rgba(49,46,129,0.6)] ring-1 ring-white backdrop-blur"
    >
      <ul>
        {services.map((s) => {
          const st = serviceStyle[s.id];
          const Icon = st.icon;
          return (
            <li key={s.id}>
              <a
                href={pathToService(s.id)}
                className="group flex items-center gap-3.5 rounded-2xl p-3 transition-colors hover:bg-indigo-50/70"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${st.tile}`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-slate-900">{s.name}</span>
                  <span className="block truncate text-sm text-slate-500">{s.group}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-slate-700" />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
