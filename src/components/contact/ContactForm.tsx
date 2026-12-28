import { useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { brand } from '../../brand';
import { teamSizes } from '../../content/contact';
import { retiredServiceIds, serviceById, serviceGroups, services, type ServiceId } from '../../content/services';
import FloatField, { FloatTextArea } from '../overlay/FloatField';
import Honeypot from '../overlay/Honeypot';
import { HONEYPOT_FIELD, submitLead } from '../overlay/lead';
import { toDomain } from './domain';

// Personal email providers: with one of these we can't tell the company from the email, so we ask for the website.
const PERSONAL_MAIL =
  /^(gmail|googlemail|yahoo|ymail|outlook|hotmail|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|mail|yandex|zoho|zohomail|rediffmail)\./;

// The same rule as the Worker's EMAIL check (worker/index.ts): the domain must end in 2 or more characters after a
// dot, so an address like a@b.c is caught here rather than after a round trip.
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

const cardClass = 'rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-45px_rgba(18,22,51,.35)] sm:p-8';

/**
 * The contact form: name and work email are required, everything else is optional, including which services the
 * visitor is interested in (grouped under the deck's three group names). /contact/?service=<id> opens it with that
 * service already ticked. Submits to the Worker at /api/contact (worker/index.ts), which checks the service names
 * and team size against the same lists.
 */
export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [interests, setInterests] = useState<ServiceId[]>([]);
  const [team, setTeam] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const [websiteError, setWebsiteError] = useState('');
  const [trap, setTrap] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  // Guards against a second submit before React has re-rendered with the disabled button.
  const sending = useRef(false);

  // A service page's "Book a call" arrives with ?service=<id>. Read after the first render, so the prerendered page
  // and the browser agree on that render.
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('service');
    const service = id ? serviceById(retiredServiceIds[id] ?? id) : undefined;
    if (service) setInterests([service.id]);
  }, []);

  // The company comes from the work email. Only a personal address needs the website asked for separately.
  const emailDomain = toDomain(email.split('@')[1] ?? '');
  const personal = !!emailDomain && PERSONAL_MAIL.test(emailDomain);

  const toggle = (id: ServiceId) =>
    setInterests((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  // Names in the order the services are listed, whatever order they were picked in.
  const interestNames = services.filter((s) => interests.includes(s.id)).map((s) => s.name);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending.current) return;
    if (!e.currentTarget.reportValidity()) return;
    if (!emailDomain || !EMAIL.test(email.trim())) {
      setEmailError('Enter your work email, like name@yourcompany.com');
      return;
    }
    const domain = personal ? toDomain(website) : emailDomain;
    if (!domain) {
      setWebsiteError('Enter a website like yourcompany.com');
      return;
    }
    sending.current = true;
    setStatus('sending');
    const result = await submitLead('contact', {
      name: name.trim(),
      email: email.trim(),
      website: domain,
      interest: interestNames.join(', '),
      teamSize: team,
      message: message.trim(),
      [HONEYPOT_FIELD]: trap,
    });
    sending.current = false;
    setErrorText(result.status === 'error' ? (result.message ?? '') : '');
    setStatus(result.status);
  };

  if (status === 'sent') {
    return (
      <div className={cardClass} role="status">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-berry-50 text-verify">
          <Check aria-hidden="true" className="h-6 w-6" strokeWidth={2.25} />
        </span>
        <h2 className="mt-6 font-display text-h2 text-ink">Thanks, {name.trim().split(' ')[0]}.</h2>
        <p className="mt-3 text-lead text-ink-soft">
          We&apos;ll email {email.trim()} to book your free 30-minute call.
        </p>
        {interestNames.length > 0 && (
          <div className="mt-6 rounded-2xl bg-paper-sand p-4">
            <p className="text-small font-semibold text-ink-soft">You&apos;re interested in</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {interestNames.map((n) => (
                <li
                  key={n}
                  className="inline-flex h-8 items-center rounded-full border border-line bg-white px-3 text-[13px] font-medium text-ink"
                >
                  {n}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} aria-busy={status === 'sending'} aria-labelledby="contact-form-title" className={`relative ${cardClass}`}>
      <h2 id="contact-form-title" className="font-display text-[1.5rem] font-extrabold tracking-[-0.02em] text-ink">
        Tell us about your team
      </h2>
      <p className="mt-1 text-small text-ink-muted">Fields marked * are required.</p>

      <Honeypot value={trap} onChange={setTrap} />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <FloatField
          id="contact-name"
          label="Full name *"
          value={name}
          onChange={setName}
          autoComplete="name"
          maxLength={100}
          required
        />
        <FloatField
          id="contact-email"
          label="Work email *"
          type="email"
          value={email}
          onChange={(v) => {
            setEmail(v);
            if (emailError) setEmailError('');
          }}
          autoComplete="email"
          maxLength={254}
          placeholder="name@yourcompany.com"
          error={emailError}
          required
        />
      </div>
      {personal && (
        <div className="hero-in mt-4">
          <FloatField
            id="contact-website"
            label="Company website *"
            hint="We can't tell your company from a personal email address."
            value={website}
            onChange={(v) => {
              setWebsite(v);
              if (websiteError) setWebsiteError('');
            }}
            inputMode="url"
            autoComplete="url"
            maxLength={253}
            placeholder="yourcompany.com"
            error={websiteError}
            required
          />
        </div>
      )}

      <fieldset className="mt-7">
        <legend className="text-small font-semibold text-ink">
          Which services interest you? <span className="font-normal text-ink-muted">(optional)</span>
        </legend>
        <p className="mt-0.5 text-small text-ink-muted">Pick any that apply, or leave it blank and we&apos;ll help you choose.</p>
        <div className="mt-4 space-y-5">
          {serviceGroups.map((g) => (
            <div key={g.group}>
              <p className="text-label text-berry-700" id={`group-${g.ids[0]}`}>
                {g.group}
              </p>
              <div role="group" aria-labelledby={`group-${g.ids[0]}`} className="mt-2 grid gap-2 sm:grid-cols-2">
                {g.ids.map((id) => {
                  const s = services.find((x) => x.id === id)!;
                  const on = interests.includes(id);
                  return (
                    <label
                      key={id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-[border-color,background-color,box-shadow] duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry-500 has-[:focus-visible]:ring-offset-2 ${
                        on ? 'border-berry-700 bg-berry-50' : 'border-line bg-white hover:border-line-strong'
                      }`}
                    >
                      <input
                        type="checkbox"
                        name="interest"
                        value={s.name}
                        checked={on}
                        onChange={() => toggle(id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors duration-150 ${
                          on ? 'border-berry-700 bg-berry-700 text-white' : 'border-line-strong bg-white text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-[15px] font-semibold leading-snug text-ink">{s.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-small font-semibold text-ink">
          Team size <span className="font-normal text-ink-muted">(optional)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {teamSizes.map((t) => {
            const on = team === t;
            return (
              <label
                key={t}
                className={`inline-flex h-10 cursor-pointer items-center rounded-full border px-4 text-sm font-medium transition-[border-color,background-color] duration-150 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry-500 has-[:focus-visible]:ring-offset-2 ${
                  on ? 'border-berry-700 bg-berry-700 text-white' : 'border-line bg-white text-ink-soft hover:border-line-strong'
                }`}
              >
                <input
                  type="radio"
                  name="teamSize"
                  value={t}
                  checked={on}
                  onChange={() => setTeam(t)}
                  // A second click on the picked size clears it, as the field is optional.
                  onClick={() => on && setTeam('')}
                  className="sr-only"
                />
                {t}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-7">
        <FloatTextArea
          id="contact-message"
          label="What do you sell, and who do you want to reach? (optional)"
          value={message}
          onChange={setMessage}
          placeholder="A line or two is plenty."
          maxLength={2000}
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-marigold-400 px-6 text-[15px] font-semibold text-ink shadow-[0_8px_20px_-10px_rgba(245,165,36,.6)] transition-[transform,background-color,box-shadow] duration-150 ease-brand hover:-translate-y-px hover:bg-marigold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:translate-y-0 disabled:opacity-70"
      >
        {status === 'sending' ? (
          <>
            <Loader2 aria-hidden="true" className="h-[18px] w-[18px] animate-spin" />
            Sending
          </>
        ) : (
          <>
            Book a free 30-minute call
            <ArrowRight
              aria-hidden="true"
              className="h-[18px] w-[18px] transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </>
        )}
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-small text-red-700">
          {errorText || "That didn't go through. Please try again."} If it keeps happening, email {brand.email}.
        </p>
      )}
      <p className="mt-3 text-center text-small text-ink-muted [text-wrap:balance]">
        No commitment. We only use your details to reply to you.
      </p>
    </form>
  );
}
