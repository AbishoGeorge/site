import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import PaperArt from '../../ui/PaperArt';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Steps from '../../ui/Steps';
import { BlockHeading } from '../ServiceParts';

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
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <Steps items={d.steps.items} className="lg:col-span-7" />
          <Reveal className="lg:col-span-5">
            <article className="rounded-3xl border border-line bg-white p-6 sm:p-8 lg:p-10">
              <PaperArt image={images.brandProfileSm} size={96} surface="bare" className="-ml-2 -mt-2" />
              <h3 className="mt-5 font-display text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-ink lg:text-[2rem]">
                {d.companyPage.heading.title} <span className="text-berry-700">{d.companyPage.heading.emphasis}</span>
              </h3>
              <p className="mt-3 text-body text-ink-soft">{d.companyPage.text}</p>
            </article>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
