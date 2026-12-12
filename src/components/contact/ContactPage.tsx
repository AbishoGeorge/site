import { ArrowRight, Linkedin, Mail, MessageSquare } from 'lucide-react';
import { brand } from '../../brand';
import { contactFaqs, nextSteps } from '../../content/contact';
import { faqs } from '../../content/faqs';
import { SERVICES_PATH } from '../../content/services';
import { MoreLink, PageHeader, Section, SectionHeading } from '../services/parts';
import ContactForm from './ContactForm';

/** /contact/: what happens next and other ways to reach us on the left, the form on the right. */
export default function ContactPage() {
  const questions = contactFaqs.map((q) => faqs.find((f) => f.q === q)!);
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Contact' }]}
        kicker="Contact"
        icon={MessageSquare}
        title="Let's find your next customers."
        lead="Tell us what you sell and who you sell to. We'll set up a short call and show you the accounts in your market that are ready to buy."
        aside={<ContactForm />}
        wideAside
        below={<NextSteps />}
      />

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="Good to know" title="Before you get in touch" />
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <MoreLink href={SERVICES_PATH}>Compare services</MoreLink>
            <MoreLink href="/#faq">All questions</MoreLink>
          </div>
        </div>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {questions.map((f) => (
            <li key={f.q} className="rounded-3xl bg-slate-50 p-6 ring-1 ring-slate-200">
              <h3 className="text-lg font-bold text-slate-900">{f.q}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{f.a}</p>
            </li>
          ))}
        </ul>
        <a
          href={`mailto:${brand.email}`}
          className="group mt-8 inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900"
        >
          Something else? Email {brand.email}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </Section>
    </>
  );
}

/** What happens after sending, and other ways to reach us. Under the intro on wide screens, under the form on phones. */
function NextSteps() {
  return (
    <>
      <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">What happens next</h2>
      <ol className="mt-4 space-y-3">
        {nextSteps.map((s, i) => (
          <li key={s.title} className="flex items-start gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 font-display text-sm font-bold text-white shadow-lg shadow-indigo-600/20">
              {i + 1}
            </span>
            <div className="pt-1">
              <div className="font-semibold text-slate-900">{s.title}</div>
              <div className="text-slate-600">{s.text}</div>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Or reach us directly</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        <li>
          <a
            href={`mailto:${brand.email}`}
            className="group flex items-center gap-3.5 rounded-2xl bg-white/80 p-4 ring-1 ring-white transition-colors hover:bg-white"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Mail className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-slate-500">Email</span>
              <span className="block truncate font-semibold text-slate-900">{brand.email}</span>
            </span>
          </a>
        </li>
        <li>
          <a
            href={brand.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3.5 rounded-2xl bg-white/80 p-4 ring-1 ring-white transition-colors hover:bg-white"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0a66c2]/10 text-[#0a66c2]">
              <Linkedin className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium text-slate-500">LinkedIn</span>
              <span className="block font-semibold text-slate-900">Follow {brand.tm}</span>
            </span>
          </a>
        </li>
      </ul>
    </>
  );
}
