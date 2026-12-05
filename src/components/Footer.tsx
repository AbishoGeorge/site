import { ArrowUp, Linkedin } from 'lucide-react';
import { brand } from '../brand';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-14 sm:px-6 md:flex-row md:items-start md:justify-between lg:px-8">
        <div className="text-white">
          <Logo tone="dark" />
          <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-300">{brand.tagline}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Which companies are ready to buy, and why, for B2B teams worldwide.
          </p>
        </div>
        <div className="text-sm">
          <a href={`mailto:${brand.email}`} className="block transition-colors hover:text-white">
            {brand.email}
          </a>
          <a
            href={brand.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex w-fit items-center gap-2 transition-colors hover:text-white"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white">
              <Linkedin className="h-4 w-4" />
            </span>
            Follow us on LinkedIn
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-xs text-slate-500 sm:px-6 lg:px-8">
          <span>
            © {brand.year} {brand.tm}. All rights reserved.
          </span>
          <a href="#top" className="group flex items-center gap-1.5 transition-colors hover:text-white">
            Back to top
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
