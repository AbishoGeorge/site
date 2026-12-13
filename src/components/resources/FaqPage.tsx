import { formatDate } from '../../content/blog';
import { faqs } from '../../content/faqs';
import { pageUpdated } from '../../content/updated';
import FAQ from '../FAQ';
import FinalCTA from '../FinalCTA';
import { GLOSSARY_PATH } from '../../content/glossary';
import { Container, SectionHeading } from '../ui';

/**
 * /faq/: every question in content/faqs.ts on one page (the home page shows five, the services overview most). The
 * same list is this page's FAQPage structured data, so the visible answers and the data never drift apart.
 */
export default function FaqPage() {
  return (
    <>
      <section aria-labelledby="faq-title" className="bg-paper-halo pb-16 pt-12 md:pb-20 lg:pb-28 lg:pt-20">
        <Container>
          <SectionHeading
            id="faq-title"
            as="h1"
            reveal={false}
            title="Questions,"
            emphasis="answered."
            support="What we do, how a project starts, what each service includes and what we do not promise."
          />
          <p className="-mt-6 mb-8 text-small text-ink-muted lg:-mt-10">
            Last updated <time dateTime={pageUpdated.faq}>{formatDate(pageUpdated.faq)}</time>
          </p>
          <div className="max-w-[80ch]">
            {/* The FAQ rows are h3s (as on the home page), so a hidden h2 keeps the heading order. */}
            <h2 className="sr-only">All questions</h2>
            <FAQ items={faqs} />
            <p className="mt-8 text-body text-ink-soft">
              New to a term? See the{' '}
              <a href={GLOSSARY_PATH} className="font-semibold text-berry-700 underline decoration-berry-700/30 underline-offset-4 hover:decoration-berry-700">
                glossary of B2B sales terms
              </a>
              .
            </p>
          </div>
        </Container>
      </section>
      <FinalCTA />
    </>
  );
}
