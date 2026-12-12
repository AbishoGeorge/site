import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import PaperArt from '../../ui/PaperArt';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import { NumberedRows } from '../ServiceParts';

const d = serviceDetails['market-entry-program'];

/** Market Entry Program (deck slide 6): demand, barriers, competitors and a recommendation, plus 50 target accounts. */
export default function MarketEntryPage() {
  return (
    <Section surface="paper" labelledBy="me-plan-title">
      <SectionHeading
        id="me-plan-title"
        title={d.plan.heading.title}
        emphasis={d.plan.heading.emphasis}
      />
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <NumberedRows items={d.plan.steps} className="lg:col-span-7" />
        <Reveal className="lg:col-span-5">
          <article className="rounded-3xl border border-line bg-white p-6 sm:p-8 lg:p-10">
            <PaperArt image={images.peopleSm} size={96} surface="bare" className="-ml-2 -mt-2" />
            <h3 className="mt-5 font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink lg:text-[2rem]">
              <span className="text-berry-700">50</span> target accounts
            </h3>
            <p className="mt-3 text-body text-ink-soft">{d.accounts.text}</p>
          </article>
        </Reveal>
      </div>
    </Section>
  );
}
