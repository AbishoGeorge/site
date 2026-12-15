import { ArrowRight, Gauge, PenLine, ShieldCheck, Target, type LucideIcon } from 'lucide-react';
import { cta, demoHref, demoLinkProps } from '../../brand';
import {
  engineFaqQuestions,
  journey,
  principles,
  processes,
  verification,
  type PrincipleIcon,
  type ServiceProcess,
} from '../../content/engine';
import { faqs } from '../../content/faqs';
import { groupImage, images, serviceImage, serviceImagePosition } from '../../content/images';
import { SERVICES_PATH, serviceById, serviceGroups, servicePath, servicesInGroup } from '../../content/services';
import AccountCard from '../AccountCard';
import FAQ from '../FAQ';
import FinalCTA from '../FinalCTA';
import HowItStarts from '../HowItStarts';
import { Button, TextLink } from '../ui/Button';
import Container from '../ui/Container';
import IconTile from '../ui/IconTile';
import PaperArt from '../ui/PaperArt';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';
import Steps from '../ui/Steps';
import type { Surface } from '../ui/surfaces';
import { focusRing } from '../ui/surfaces';
import { BlockHeading, ChipList } from './ServiceParts';

/** "Every signal, source and contact, verified." (deck slide 2 wording) split for the heading. */
const verifyHeading = { title: 'Every signal, source and contact,', emphasis: 'verified.' };

const principleIcon: Record<PrincipleIcon, LucideIcon> = {
  buyers: Target,
  verified: ShieldCheck,
  voice: PenLine,
  measured: Gauge,
};

/** Light surfaces for the service sections, alternating so no two neighbours match (the verification band is sand). */
const processSurface: Record<string, Surface> = {
  'account-map': 'paper',
  'market-entry-program': 'paper',
  'executive-company-content': 'sand',
  'brand-social-presence': 'paper',
  'website-search-optimisation': 'sand',
  'custom-engagement': 'paper',
};

/**
 * /how-it-works/: how every service works. The hero with a jump list of the six services, the four habits they
 * share, how the services fit together (ink), then each service's process step by step, the verification promise
 * after Account Map, the questions people ask about how we work, "How it starts" and the FinalCTA. Static HTML with
 * the shared reveal system; no scroll effects.
 */
export default function EnginePage() {
  const engineFaqs = engineFaqQuestions
    .map((q) => faqs.find((f) => f.q === q))
    .filter((f): f is (typeof faqs)[number] => !!f);
  return (
    <>
      <EngineHero />
      <Principles />
      <Journey />
      {processes.map((p, i) => (
        <div key={p.id}>
          <ProcessSection process={p} surface={processSurface[p.id]} flip={i % 2 === 1} />
          {p.id === 'account-map' && <Verification />}
        </div>
      ))}
      <Section id="faq" surface="sand" size="compact" labelledBy="engine-faq-title">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading
              id="engine-faq-title"
              title="Questions about"
              emphasis="how we work."
              className="mb-6 lg:!block lg:mb-8"
            />
            <TextLink href="/faq/">All questions</TextLink>
          </div>
          <Reveal index={1} className="lg:col-span-8">
            <FAQ items={engineFaqs} />
          </Reveal>
        </div>
      </Section>
      <HowItStarts />
      <FinalCTA />
    </>
  );
}

function EngineHero() {
  return (
    <section aria-labelledby="engine-title" className="bg-paper-halo pb-16 pt-10 md:pt-12 lg:pb-24 lg:pt-16">
      <Container className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <BlockHeading
            as="h1"
            size="display"
            id="engine-title"
            reveal={false}
            title="How we turn research into"
            emphasis="conversations."
          />
          <p className="hero-in hero-in-lead mt-6 max-w-[46ch] text-lead text-ink-soft lg:text-[1.3125rem] lg:leading-[1.5]">
            Six services, one way of working. We start from who you sell to, verify every fact before it reaches you,
            and show you exactly what happens at each step.
          </p>
          <div className="hero-in hero-in-actions mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={demoHref} {...demoLinkProps}>
              {cta.long}
            </Button>
            <TextLink href={SERVICES_PATH}>All services</TextLink>
          </div>
        </div>
        <nav aria-labelledby="engine-index-title" className="hero-in hero-in-card lg:col-span-5 lg:col-start-8">
          <div className="rounded-3xl border border-line bg-white p-5 sm:p-7">
            <h2 id="engine-index-title" className="font-display text-[1.25rem] font-bold text-ink">
              Jump to a service
            </h2>
            <div className="mt-4 space-y-5">
              {serviceGroups.map((g) => (
                <div key={g.group}>
                  <p className="flex items-center gap-2.5 text-small font-semibold text-ink-soft">
                    <PaperArt image={groupImage[g.group].sm} size={32} eager />
                    {g.group}
                  </p>
                  <ul className="mt-1.5 border-t border-line">
                    {servicesInGroup(g.group).map((s) => (
                      <li key={s.id} className="border-b border-line last:border-b-0">
                        <a
                          href={`#${s.id}`}
                          className={`group -mx-2 flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors duration-150 hover:bg-paper ${focusRing()}`}
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold leading-snug text-berry-700">{s.name}</span>
                            <span className="mt-0.5 block text-[14px] leading-snug text-ink-muted">{s.line}</span>
                          </span>
                          <ArrowRight
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 rotate-90 text-berry-700/60 transition-transform duration-150 group-hover:translate-y-0.5 group-hover:text-berry-700"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>
      </Container>
    </section>
  );
}

function Principles() {
  return (
    <Section surface="sand" labelledBy="principles-title">
      <SectionHeading
        id="principles-title"
        title="One way of"
        emphasis="working."
        support="Whichever service you choose, the same four habits sit behind it."
      />
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {principles.map((p, i) => (
          <Reveal as="li" key={p.title} index={Math.min(i, 2)} className="flex">
            <article className="flex w-full flex-col rounded-3xl border border-line bg-white p-6 lg:p-7">
              <IconTile icon={principleIcon[p.icon]} />
              <h3 className="mt-5 font-display text-h3 text-ink">{p.title}</h3>
              <p className="mt-2 text-body text-ink-soft">{p.text}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** How the services fit together: four moments, each with the services that cover it, on ink. */
function Journey() {
  return (
    <Section surface="ink-glow" labelledBy="journey-title">
      <SectionHeading
        id="journey-title"
        tone="dark"
        title="How the services"
        emphasis="fit together."
        support="Use one service or combine them. Each covers a different moment between finding a buyer and talking to them."
      />
      <ol className="grid gap-10 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
        {journey.map((j, i) => (
          <Reveal as="li" key={j.title} index={Math.min(i, 2)} className="flex flex-col">
            <div className="flex items-center">
              <span aria-hidden="true" className="font-display text-stat tabular-nums text-marigold-400">
                {i + 1}
              </span>
              {i < journey.length - 1 && <span aria-hidden="true" className="ml-5 hidden h-px flex-1 bg-line-ink lg:block" />}
            </div>
            <h3 className="mt-4 font-display text-h3 text-white">{j.title}</h3>
            <p className="mt-2 max-w-[34ch] text-body text-mist">{j.text}</p>
            <ul className="mt-4 space-y-1.5">
              {j.services.length ? (
                j.services.map((id) => (
                  <li key={id}>
                    <TextLink href={`#${id}`} tone="dark" className="text-small">
                      {serviceById(id)!.name}
                    </TextLink>
                  </li>
                ))
              ) : (
                <li className="text-small font-semibold text-white">Your team, with everything above</li>
              )}
            </ul>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}

/** One service's process: its steps, what is included and a link to the service page, beside its picture. */
function ProcessSection({ process: p, surface, flip }: { process: ServiceProcess; surface: Surface; flip: boolean }) {
  const service = serviceById(p.id)!;
  const titleId = `${p.id}-how-title`;
  return (
    <Section id={p.id} surface={surface} labelledBy={titleId}>
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-8">
        <div className={`lg:col-span-7 ${flip ? 'lg:order-2 lg:col-start-6' : ''}`}>
          <Reveal>
            <h2 id={titleId} className="font-display text-h2 text-ink [text-wrap:balance]">
              How <span className="text-berry-700">{service.name}</span> works
            </h2>
            <p className="mt-4 max-w-[52ch] text-lead text-ink-soft">{p.lead}</p>
          </Reveal>
          <Steps items={p.steps} className="mt-6" />
          <Reveal className="mt-8">
            <ChipList items={p.includes} />
            <TextLink href={servicePath(p.id)} className="mt-6">
              See what&apos;s included in {service.name}
            </TextLink>
          </Reveal>
        </div>
        <Reveal className={`lg:col-span-5 ${flip ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-8'}`}>
          {p.id === 'account-map' ? (
            <figure>
              <div className="flex justify-center lg:justify-end">
                <AccountCard />
              </div>
              <figcaption className="mt-4 text-center text-small text-ink-muted lg:text-right">
                A fictional example of one account in an Account Map.
              </figcaption>
            </figure>
          ) : (
            <Photo
              image={serviceImage[p.id]}
              aspect="4/5"
              position={serviceImagePosition[p.id]}
              alt=""
              className="max-lg:aspect-[16/10]"
              sizes="(min-width: 1280px) 440px, (min-width: 1024px) 36vw, 100vw"
            />
          )}
        </Reveal>
      </div>
    </Section>
  );
}

function Verification() {
  return (
    <Section surface="sand" labelledBy="verify-title">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        {/* Layers of cut paper narrowing to one yellow dot: many signals checked down to the one worth acting on. */}
        <Reveal className="lg:col-span-5">
          <Photo
            image={images.scene08Verification}
            aspect="3/2"
            sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
            className="mx-auto max-w-[560px] lg:max-w-none"
          />
        </Reveal>
        <div className="lg:col-span-7">
          <BlockHeading id="verify-title" title={verifyHeading.title} emphasis={verifyHeading.emphasis} support={verification.text} />
        </div>
      </div>
    </Section>
  );
}
