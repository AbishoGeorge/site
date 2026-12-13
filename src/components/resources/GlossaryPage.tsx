import { formatDate } from '../../content/blog';
import { glossary, termById } from '../../content/glossary';
import { pageUpdated } from '../../content/updated';
import FinalCTA from '../FinalCTA';
import { Container, SectionHeading } from '../ui';
import RichText from '../ui/RichText';

/**
 * /glossary/: the terms we use, A to Z, each with its own anchor (/glossary/#buying-signal) so articles and answers
 * can point at one definition. Built from content/glossary.ts, which also feeds the DefinedTermSet structured data.
 */
export default function GlossaryPage() {
  return (
    <>
      <section aria-labelledby="glossary-title" className="bg-paper-halo pb-16 pt-12 md:pb-20 lg:pb-28 lg:pt-20">
        <Container>
          <SectionHeading
            id="glossary-title"
            as="h1"
            reveal={false}
            title="B2B sales terms,"
            emphasis="in plain words."
            support="What we mean by buying signals, trigger events, fit and timing and the other terms on this site and in our articles."
          />
          <p className="-mt-6 mb-8 text-small text-ink-muted lg:-mt-10">
            Last updated <time dateTime={pageUpdated.glossary}>{formatDate(pageUpdated.glossary)}</time>
          </p>
          <nav aria-label="Terms" className="mb-12">
            <ul className="flex flex-wrap gap-2">
              {glossary.map((t) => (
                <li key={t.id}>
                  <a
                    href={`#${t.id}`}
                    className="inline-flex h-9 items-center rounded-full border border-line bg-white px-4 text-small font-medium text-ink hover:border-berry-700 hover:text-berry-700"
                  >
                    {t.term}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-[72ch] divide-y divide-line border-y border-line">
            {glossary.map((t) => (
              <article key={t.id} id={t.id} aria-labelledby={`${t.id}-term`} className="scroll-mt-24 py-8">
                <h2 id={`${t.id}-term`} className="font-display text-h3 text-ink">
                  {t.term}
                </h2>
                {t.aka && <p className="mt-1 text-small text-ink-muted">Also called: {t.aka.join(', ')}</p>}
                <p className="mt-3 text-[1.0625rem] leading-[1.7] text-ink-soft">
                  <RichText text={t.definition} />
                </p>
                {t.atDatabery && (
                  <p className="mt-4 rounded-xl bg-white px-4 py-3 text-body text-ink-soft ring-1 ring-line">
                    <span className="font-semibold text-ink">At Databery: </span>
                    <RichText text={t.atDatabery} />
                  </p>
                )}
                {t.related && (
                  <p className="mt-4 text-small text-ink-muted">
                    Related:{' '}
                    {t.related.map((id, i) => (
                      <span key={id}>
                        {i > 0 && ', '}
                        <a href={`#${id}`} className="font-medium text-berry-700 underline-offset-4 hover:underline">
                          {termById(id)?.term}
                        </a>
                      </span>
                    ))}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
