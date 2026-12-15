import { Bot, Check, Gauge, Linkedin, Mail, Search, type LucideIcon } from 'lucide-react';
import { images, type ImageRecord } from '../../../content/images';
import { serviceDetails } from '../../../content/services';
import IconTile from '../../ui/IconTile';
import Photo from '../../ui/Photo';
import Reveal from '../../ui/Reveal';
import Section from '../../ui/Section';
import SectionHeading from '../../ui/SectionHeading';
import Steps from '../../ui/Steps';
import { BlockHeading } from '../ServiceParts';

const d = serviceDetails['website-search-optimisation'];

const arrivalIcon: Record<(typeof d.arrivals.items)[number]['icon'], LucideIcon> = {
  outreach: Mail,
  linkedin: Linkedin,
  search: Search,
  ai: Bot,
};

/** The illustration beside each part. Speed has a card of the scores we measure instead. */
const partImage: Partial<Record<(typeof d.parts.items)[number]['id'], { image: ImageRecord; aspect: '4/5' | '3/2' | '1/1'; position?: string }>> = {
  'website-redesign': { image: images.scene26WebsiteDevices, aspect: '4/5', position: 'center 40%' },
  seo: { image: images.scene27SearchMagnifier, aspect: '3/2' },
  aeo: { image: images.scene28AnswerPlane, aspect: '1/1' },
};

/**
 * Website & Search Optimisation: where buyers arrive from, the four parts (redesign, SEO, AEO, speed), how it works
 * with what you get, and how the website turns the buyers we find into conversations.
 */
export default function WebsiteSearchPage() {
  return (
    <>
      <Section surface="paper" labelledBy="ws-arrivals-title">
        <SectionHeading
          id="ws-arrivals-title"
          title={d.arrivals.heading.title}
          emphasis={d.arrivals.heading.emphasis}
          support={d.arrivals.support}
        />
        <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          {d.arrivals.items.map((a, i) => (
            <Reveal as="li" key={a.title} index={Math.min(i, 2)} className="flex">
              <article className="flex w-full flex-col rounded-3xl border border-line bg-white p-6 lg:p-7">
                <IconTile icon={arrivalIcon[a.icon]} />
                <h3 className="mt-5 font-display text-h3 text-ink">{a.title}</h3>
                <p className="mt-2 text-body text-ink-soft">{a.text}</p>
              </article>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section id="whats-included" surface="sand" labelledBy="ws-parts-title">
        <SectionHeading
          id="ws-parts-title"
          title={d.parts.heading.title}
          emphasis={d.parts.heading.emphasis}
          support={d.parts.support}
        />
        <div className="space-y-6 md:space-y-8">
          {d.parts.items.map((p, i) => {
            const art = partImage[p.id];
            const flip = i % 2 === 1;
            return (
              <Reveal key={p.id}>
                <article
                  id={p.id}
                  aria-labelledby={`${p.id}-title`}
                  className="grid scroll-mt-28 items-center gap-8 rounded-3xl border border-line bg-white p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
                >
                  <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
                    <p className="text-small font-semibold text-berry-700">{p.name}</p>
                    <BlockHeading
                      as="h3"
                      size="card"
                      id={`${p.id}-title`}
                      title={p.heading.title}
                      emphasis={p.heading.emphasis}
                      swash={false}
                      reveal={false}
                      className="mt-2"
                    />
                    <p className="mt-4 max-w-[60ch] text-body text-ink-soft">{p.text}</p>
                    <ul className="mt-6 grid gap-5 sm:grid-cols-2">
                      {p.points.map((pt) => (
                        <li key={pt.title} className="flex gap-3">
                          <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 h-4 w-4 shrink-0 text-verify" />
                          <span>
                            <span className="block font-semibold text-ink">{pt.title}</span>
                            <span className="mt-0.5 block text-small text-ink-soft">{pt.text}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={`lg:col-span-5 ${flip ? 'lg:order-1' : ''}`}>
                    {art ? (
                      <Photo
                        image={art.image}
                        aspect={art.aspect}
                        position={art.position}
                        className={art.aspect === '4/5' ? 'max-lg:aspect-[16/10]' : ''}
                        sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 100vw"
                      />
                    ) : (
                      'measured' in p && <MeasuredCard items={p.measured} />
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section surface="paper" labelledBy="ws-steps-title">
        <SectionHeading
          id="ws-steps-title"
          title={d.steps.heading.title}
          emphasis={d.steps.heading.emphasis}
          support={d.steps.support}
        />
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
          <Steps items={d.steps.items} className="lg:col-span-7" />
          <Reveal className="lg:col-span-5">
            <article className="rounded-3xl border border-line bg-white p-6 sm:p-8 lg:p-10">
              <h3 className="font-display text-h3 text-ink">{d.deliverables.title}</h3>
              <ul className="mt-5 space-y-3">
                {d.deliverables.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-body text-ink-soft">
                    <Check aria-hidden="true" strokeWidth={2.25} className="mt-1 h-4 w-4 shrink-0 text-verify" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </Section>

      <Section surface="ink-glow" labelledBy="ws-together-title">
        <SectionHeading
          id="ws-together-title"
          tone="dark"
          title={d.together.heading.title}
          emphasis={d.together.heading.emphasis}
          support={d.together.support}
        />
        <Steps items={d.together.steps} layout="columns" tone="dark" />
      </Section>
    </>
  );
}

/** What we measure for the speed part, before and after. No scores are shown: yours are measured on your site. */
function MeasuredCard({ items }: { items: readonly string[] }) {
  return (
    <div className="rounded-3xl border border-line bg-paper p-6 sm:p-8">
      <div className="flex items-center gap-3">
        <IconTile icon={Gauge} />
        <p className="font-display text-[1.25rem] font-bold leading-snug text-ink">What we measure</p>
      </div>
      <table className="mt-5 w-full text-left text-small">
        <thead>
          <tr className="text-ink-muted">
            <th scope="col" className="pb-2 font-medium">
              Score
            </th>
            <th scope="col" className="pb-2 text-right font-medium">
              Before
            </th>
            <th scope="col" className="pb-2 text-right font-medium">
              After
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line border-t border-line">
          {items.map((m) => (
            <tr key={m}>
              <th scope="row" className="py-3 pr-3 font-medium text-ink">
                {m}
              </th>
              <td className="py-3 text-right">
                <Check aria-label="Measured" strokeWidth={2.25} className="ml-auto h-4 w-4 text-ink-muted" />
              </td>
              <td className="py-3 text-right">
                <Check aria-label="Measured" strokeWidth={2.25} className="ml-auto h-4 w-4 text-verify" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-small text-ink-muted">On phones and desktops, so the improvement can be checked.</p>
    </div>
  );
}
