import { CalendarClock, RefreshCw } from 'lucide-react';
import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import AccountCard from '../../AccountCard';
import IconTile from '../../ui/IconTile';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import { BlockHeading, ChipList, FeatureCard } from '../ServiceParts';

const d = serviceDetails['account-map'];
const blockImage = { calendarCheck: images.calendarCheckSm, chatBubbles: images.chatBubblesSm } as const;

/** Account Map (deck slides 4 and 5): the two deck questions, the ABC Ltd example, the monthly refresh and terms. */
export default function AccountMapPage() {
  return (
    <>
      <Section surface="paper" labelledBy="am-blocks-title">
        <SectionHeading
          id="am-blocks-title"
          title="Every account answers"
          emphasis="two questions."
          support="Each account comes with a recent buying signal and the people to contact about it."
        />
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {d.blocks.map((b, i) => (
            <FeatureCard
              key={b.heading.emphasis}
              index={i}
              image={blockImage[b.image]}
              title={b.heading.title}
              emphasis={b.heading.emphasis}
              text={b.text}
            />
          ))}
        </div>
      </Section>

      <Section surface="sand" labelledBy="am-example-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <BlockHeading
            id="am-example-title"
            title="What one account"
            emphasis="looks like."
            support="A fictional example of one entry in an Account Map. Every entry has the same parts."
            className="lg:col-span-5"
          />
          <Reveal className="flex justify-center lg:col-span-7 lg:justify-end">
            <AccountCard />
          </Reveal>
        </div>
      </Section>

      <Section surface="paper" labelledBy="am-refresh-title">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <BlockHeading
              id="am-refresh-title"
              title={d.refresh.heading.title}
              emphasis={d.refresh.heading.emphasis}
            />
            <ChipList items={d.terms} className="mt-8" />
          </div>
          <Reveal className="lg:col-span-6">
            <div className="rounded-3xl border border-line bg-white p-6 sm:p-8">
              <h3 className="font-display text-h3 text-ink">{d.refresh.title}</h3>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                <li className="flex gap-4">
                  <IconTile icon={RefreshCw} />
                  <p className="text-body text-ink-soft">
                    <span className="block font-display text-[1.75rem] font-extrabold leading-tight text-berry-700">25 to 50</span>
                    new accounts each month
                  </p>
                </li>
                <li className="flex gap-4">
                  <IconTile icon={CalendarClock} />
                  <p className="text-body text-ink-soft">
                    <span className="block font-display text-[1.75rem] font-extrabold leading-tight text-berry-700">Weekly</span>
                    update
                  </p>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
