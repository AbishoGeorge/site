import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

/** The page's one action: a dark pill with a white arrow disc that leads to the contact section. */
export function TalkButton({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <a
      href="#contact"
      className={`group inline-flex items-center justify-between gap-4 rounded-full bg-slate-900 py-1.5 pl-6 pr-1.5 font-semibold text-white shadow-[0_12px_30px_-10px_rgba(49,46,129,0.55)] transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${className}`}
    >
      {children}
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="h-5 w-5" />
      </span>
    </a>
  );
}

/** A section's h2, in the site's display type. */
export function SectionTitle({ id, children, className = '' }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} className={`text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl ${className}`}>
      {children}
    </h2>
  );
}
