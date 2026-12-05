import { motion } from 'framer-motion';
import { Linkedin, Mail } from 'lucide-react';
import { brand } from '../../brand';
import { contact } from '../../content/home';
import { reveal } from '../reveal';
import ContactForm from './ContactForm';

/** Where every "Talk to us" leads: one line, our email and LinkedIn, and the form. */
export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-2 py-10 sm:px-4 sm:py-14">
      <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[color:var(--hero-bg)] px-5 py-16 ring-1 ring-indigo-200/70 sm:px-10 sm:py-24 lg:px-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 -z-10 h-[520px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.8),transparent)]"
        />
        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <motion.div {...reveal()} className="lg:pt-6">
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">{contact.title}</h2>
            <p className="mt-5 max-w-md text-xl leading-snug text-slate-700 sm:text-2xl">{contact.line}</p>

            <ul className="mt-10 grid max-w-md gap-3">
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/70 p-4 ring-1 ring-white transition-colors hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Mail className="h-5 w-5" aria-hidden="true" />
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
                  className="flex items-center gap-3.5 rounded-2xl bg-white/70 p-4 ring-1 ring-white transition-colors hover:bg-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0a66c2]/10 text-[#0a66c2]">
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-medium text-slate-500">LinkedIn</span>
                    <span className="block font-semibold text-slate-900">Follow {brand.tm}</span>
                  </span>
                </a>
              </li>
            </ul>
          </motion.div>

          <motion.div {...reveal(0.1)}>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
