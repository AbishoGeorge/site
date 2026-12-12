import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import PaperArt from '../../ui/PaperArt';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import { BlockHeading, StepColumns } from '../ServiceParts';

const d = serviceDetails['executive-company-content'];

/** Executive & Company Content (deck slide 7): the sample question, how a post gets made and the company page add-on. */
export default function ExecutiveContentPage() {
  return (
    <>
      <Section surface="sand" labelledBy="ec-quote-title">
        <figure className="mx-auto max-w-4xl text-center">
          <BlockHeading
            id="ec-quote-title"
            size="display"
            title={<>&ldquo;{d.quote.title}</>}
            emphasis={<>{d.quote.emphasis}&rdquo;</>}
          />
          <figcaption className="mt-6 text-lead text-ink-soft">
            A sample interview question.
          </figcaption>
        </figure>
      </Section>

      <Section surface="paper" labelledBy="ec-steps-title">
        <SectionHeading id="ec-steps-title" title={d.steps.heading.title} emphasis={d.steps.heading.emphasis} />
        <StepColumns items={d.steps.items} />
        <Reveal className="mt-4 md:mt-6">
          <div className="flex flex-col gap-5 rounded-3xl border border-line bg-white p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-8">
            <PaperArt image={images.brandProfileSm} size={96} surface="bare" className="-my-2" />
            <div>
              <h3 className="font-display text-[1.5rem] font-extrabold leading-tight tracking-[-0.02em] text-ink lg:text-[1.75rem]">
                {d.companyPage.heading.title} <span className="text-berry-700">{d.companyPage.heading.emphasis}</span>
              </h3>
              <p className="mt-2 text-body text-ink-soft">{d.companyPage.text}</p>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
