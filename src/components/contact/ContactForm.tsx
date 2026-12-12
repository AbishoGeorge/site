import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { brand } from '../../brand';
import { teamSizes } from '../../content/contact';
import { services, type ServiceId } from '../../content/services';
import FloatField, { FloatTextArea } from '../overlay/FloatField';
import Honeypot from '../overlay/Honeypot';
import { HONEYPOT_FIELD, submitLead } from '../overlay/lead';
import { toDomain } from '../accounts/domain';
import { serviceStyle } from '../services/serviceStyle';

// Personal email providers: with one of these we can't tell the company from the email, so we ask for the website.
const PERSONAL_MAIL =
  /^(gmail|googlemail|yahoo|ymail|outlook|hotmail|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|mail|yandex|zoho|zohomail|rediffmail)\./;

const chip = (on: boolean) =>
  `rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-colors ${
    on ? 'bg-slate-900 text-white ring-slate-900' : 'bg-white text-slate-700 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300'
  }`;

/**
 * The contact form: name and work email are required, everything else is optional, including which services the
 * visitor is interested in. /contact/?service=<id> opens it with that service already selected.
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
    const service = services.find((s) => s.id === id);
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
    if (!emailDomain) {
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
      <div className="rounded-[28px] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-7 w-7" />
        </span>
        <h2 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">Thanks, {name.trim().split(' ')[0]}</h2>
        <p className="mt-3 text-lg text-slate-600">We'll email {email.trim()} to pick a time for a call.</p>
        {interestNames.length > 0 && (
          <div className="mt-6 rounded-2xl bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-500">You're interested in</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {interestNames.map((n) => (
                <li key={n} className="rounded-full bg-white px-3 py-1 text-sm font-semibold text-slate-800 ring-1 ring-slate-200">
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
    <form
      onSubmit={submit}
      aria-busy={status === 'sending'}
      className="relative rounded-[28px] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 sm:p-8"
    >
      <h2 className="text-2xl font-bold tracking-tight text-slate-900">Send us a message</h2>
      <p className="mt-1 text-sm text-slate-500">Fields marked * are required.</p>

      <Honeypot value={trap} onChange={setTrap} />
      <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
        <FloatField id="contact-name" label="Full name *" value={name} onChange={setName} autoComplete="name" required />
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
          error={emailError}
          required
        />
      </div>
      <AnimatePresence initial={false}>
        {personal && (
          <motion.div
            key="website"
            // Clipped only while it opens or closes, so the focus ring isn't cut off.
            initial={{ height: 0, opacity: 0, overflow: 'hidden' }}
            animate={{ height: 'auto', opacity: 1, transitionEnd: { overflow: 'visible' } }}
            exit={{ height: 0, opacity: 0, overflow: 'hidden' }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pt-2.5">
              <FloatField
                id="contact-website"
                label="Company website *"
                value={website}
                onChange={(v) => {
                  setWebsite(v);
                  if (websiteError) setWebsiteError('');
                }}
                inputMode="url"
                autoComplete="url"
                placeholder="yourcompany.com"
                error={websiteError}
                required
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <fieldset className="mt-6">
        <legend className="font-semibold text-slate-900">
          Which services interest you? <span className="font-normal text-slate-400">(optional)</span>
        </legend>
        <p className="mt-0.5 text-sm text-slate-500">Pick any that apply, or leave it blank and we'll help you choose.</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {services.map((s) => {
            const on = interests.includes(s.id);
            const st = serviceStyle[s.id];
            const Icon = st.icon;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.id)}
                className={`group flex items-center gap-3 rounded-2xl p-3 text-left ring-1 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                  s.id === 'custom-engagement' ? 'sm:col-span-2' : ''
                } ${on ? 'bg-indigo-50/70 ring-2 ring-indigo-500' : 'bg-white ring-slate-200 hover:bg-slate-50 hover:ring-slate-300'}`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white ${st.tile}`}
                >
                  <Icon className="h-[18px] w-[18px]" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold leading-snug text-slate-900">{s.name}</span>
                  <span className="block text-xs text-slate-500">{s.group}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ring-1 transition-colors ${
                    on ? 'bg-indigo-600 text-white ring-indigo-600' : 'text-transparent ring-slate-300'
                  }`}
                >
                  <Check className="h-3 w-3" strokeWidth={3.5} />
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className="font-semibold text-slate-900">
          Team size <span className="font-normal text-slate-400">(optional)</span>
        </legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {teamSizes.map((t) => (
            <button key={t} type="button" aria-pressed={team === t} onClick={() => setTeam(team === t ? '' : t)} className={chip(team === t)}>
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <FloatTextArea
          id="contact-message"
          label="How can we help? (optional)"
          value={message}
          onChange={setMessage}
          placeholder="What you sell, who you sell to, or any questions"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
      >
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {status === 'sending' ? 'Sending…' : 'Send message'}
        {status !== 'sending' && <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
      </button>
      {status === 'error' && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {errorText || "That didn't go through. Please try again."} If it keeps happening, email {brand.email}.
        </p>
      )}
      <p className="mt-3 text-balance text-center text-xs text-slate-500">
        No commitment. We only use your details to reply to you.
      </p>
    </form>
  );
}
