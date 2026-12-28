import { CalendarClock, RefreshCw } from 'lucide-react';
import { BLOG_VISIBLE } from '../../../content/blog';
import { accountMapComparison } from '../../../content/company';
import { images } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import AccountCard from '../../AccountCard';
import IconTile from '../../ui/IconTile';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import { BlockHeading, FeatureCard } from '../ServiceParts';

const d = serviceDetails['account-map'];
const blockImage = { calendarCheck: images.calendarCheckSm, chatBubbles: images.chatBubblesSm } as const;

/** Account Map (deck slides 4 and 5): the two deck questions, the ABC Ltd example, and the optional monthly refresh. */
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

      {/* A plain comparison table: the question buyers ask before choosing ("why not just buy a database?"),
          answered in one place that search engines and AI assistants can quote. On phones each row stacks into a
          card, with the column name shown in front of each value. */}
      <Section surface="sand" labelledBy="am-compare-title">
        <SectionHeading
          id="am-compare-title"
          title="Account Map, lead database or"
          emphasis="intent data?"
          support="Databery’s Account Map delivers 25 to 50 accounts with recent buying signals, each linked to a dated source and scored for fit and timing, with 3 to 5 verified contacts per account. Here is how that compares with the two usual alternatives."
        />
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line bg-white">
            <table className="w-full border-collapse text-left max-md:block">
              <caption className="sr-only">
                Account Map compared with a lead database and intent data. The last two columns describe each approach in
                general, not any particular provider.
              </caption>
              <thead className="max-md:sr-only">
                <tr className="border-b border-line">
                  <th scope="col" className="p-5 text-small font-semibold text-ink-muted lg:p-6">
                    <span className="sr-only">Question</span>
                  </th>
                  {accountMapComparison.columns.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`p-5 font-display text-h3 lg:p-6 ${i === 0 ? 'text-berry-700' : 'text-ink'}`}
                    >
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="max-md:block">
                {accountMapComparison.rows.map((r) => (
                  <tr key={r.question} className="border-b border-line last:border-b-0 max-md:block max-md:p-5">
                    <th scope="row" className="p-5 align-top text-body font-semibold text-ink max-md:block max-md:p-0 lg:p-6">
                      {r.question}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={accountMapComparison.columns[i]}
                        className={`p-5 align-top text-body max-md:block max-md:px-0 max-md:pb-0 max-md:pt-2 lg:p-6 ${
                          i === 0 ? 'bg-berry-50/60 font-semibold text-ink max-md:bg-transparent' : 'text-ink-soft'
                        }`}
                      >
                        <span className={`font-semibold md:hidden ${i === 0 ? 'text-berry-700' : 'text-ink'}`}>
                          {accountMapComparison.columns[i]}:{' '}
                        </span>
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-small text-ink-muted">
            The lead database and intent data columns describe each approach in general, not any particular provider.
            More in our glossary: <a className="font-semibold text-berry-700 underline decoration-berry-700/30 underline-offset-4 hover:decoration-berry-700" href="/glossary/#lead-database">lead database</a>,{' '}
            <a className="font-semibold text-berry-700 underline decoration-berry-700/30 underline-offset-4 hover:decoration-berry-700" href="/glossary/#intent-data">intent data</a>
            {BLOG_VISIBLE ? (
              <>
                , and the article{' '}
                <a className="font-semibold text-berry-700 underline decoration-berry-700/30 underline-offset-4 hover:decoration-berry-700" href="/blog/signal-based-selling-vs-intent-data/">signal-based selling vs intent data</a>
              </>
            ) : null}
            .
          </p>
        </Reveal>
      </Section>
    </>
  );
}
