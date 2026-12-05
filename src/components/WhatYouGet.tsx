import { motion } from 'framer-motion';
import { FileCheck2, MessageSquareText, Target, type LucideIcon } from 'lucide-react';
import { whatYouGet } from '../content/home';
import { reveal } from './reveal';
import { SectionTitle } from './ui';

const icon: Record<(typeof whatYouGet)[number]['id'], LucideIcon> = {
  accounts: Target,
  proof: FileCheck2,
  people: MessageSquareText,
};

export default function WhatYouGet() {
  return (
    <section id="what-you-get" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div {...reveal()}>
          <SectionTitle className="text-center">What you get</SectionTitle>
        </motion.div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {whatYouGet.map((item, i) => {
            const Icon = icon[item.id];
            return (
              <motion.li
                key={item.id}
                {...reveal(0.05 + i * 0.08)}
                className="rounded-3xl bg-slate-50 p-7 ring-1 ring-slate-200/80 sm:p-8"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-600/20">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-slate-600">{item.text}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
