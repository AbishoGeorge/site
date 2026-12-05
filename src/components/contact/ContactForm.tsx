import { useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { brand } from '../../brand';
import FloatField, { FloatTextArea } from './FloatField';
import Honeypot from './Honeypot';
import { HONEYPOT_FIELD, sendContact } from './lead';
import { toDomain } from './domain';

// Personal email providers: with one of these we can't tell the company from the email, so we ask for the website.
const PERSONAL_MAIL =
  /^(gmail|googlemail|yahoo|ymail|outlook|hotmail|live|msn|icloud|me|mac|aol|proton|protonmail|pm|gmx|mail|yandex|zoho|zohomail|rediffmail)\./;

/**
 * Name and work email are required; what you sell is optional. The company website comes from the work email, and
 * is asked for only when someone uses a personal address.
 */
export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const [websiteError, setWebsiteError] = useState('');
  const [trap, setTrap] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorText, setErrorText] = useState('');
  // Guards against a second submit before React has re-rendered with the disabled button.
  const sending = useRef(false);

  const emailDomain = toDomain(email.split('@')[1] ?? '');
  const personal = !!emailDomain && PERSONAL_MAIL.test(emailDomain);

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
    const result = await sendContact({
      name: name.trim(),
      email: email.trim(),
      website: domain,
      message: message.trim(),
      [HONEYPOT_FIELD]: trap,
    });
    sending.current = false;
    setErrorText(result.status === 'error' ? (result.message ?? '') : '');
    setStatus(result.status);
  };

  if (status === 'sent') {
    return (
      <div role="status" className="rounded-[28px] bg-white p-8 shadow-[0_30px_80px_-40px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <Check className="h-7 w-7" />
        </span>
        <h3 className="mt-6 text-3xl font-bold tracking-tight text-slate-900">Thanks, {name.trim().split(' ')[0]}</h3>
        <p className="mt-3 text-lg text-slate-600">We'll email {email.trim()} to set up a short call.</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      aria-busy={status === 'sending'}
      aria-label="Contact form"
      className="relative rounded-[28px] bg-white p-5 shadow-[0_30px_80px_-40px_rgba(49,46,129,0.5)] ring-1 ring-slate-200 sm:p-8"
    >
      <Honeypot value={trap} onChange={setTrap} />
      <div className="grid gap-2.5 sm:grid-cols-2">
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

      <div className="mt-2.5">
        <FloatTextArea
          id="contact-message"
          label="What do you sell? (optional)"
          value={message}
          onChange={setMessage}
          placeholder="What you sell and who you sell to"
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="group mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5 disabled:opacity-70"
      >
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {status === 'sending' ? 'Sending…' : 'Send'}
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
