import { homeFaqs } from '../../content/faqs';
import { SERVICES_PATH } from '../../content/services';
import FAQ from '../FAQ';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import { TextLink } from '../ui/Button';

/**
 * "Before you book a call." (spec section 8, home section 6). Heading on the left, five questions on the right,
 * all closed by default. The full list lives on the services overview (#faq) and in the FAQPage structured data.
 */
export default function HomeFAQ() {
  return (
    <Section id="faq" surface="sand" size="compact" labelledBy="faq-title">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            title="Before you"
            emphasis="book a call."
            support="Short answers to what buyers ask first."
            className="mb-6 lg:!block lg:mb-8"
          />
          <TextLink href={`${SERVICES_PATH}#faq`}>All questions</TextLink>
        </div>
        <Reveal index={1} className="lg:col-span-8">
          <FAQ items={homeFaqs} />
        </Reveal>
      </div>
    </Section>
  );
}
