import { type ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import { bookServiceHref, cta } from "../../brand";
import {
  groupImage,
  images,
  serviceImage,
  type ImageRecord,
} from "../../content/images";
import {
  serviceById,
  SERVICES_PATH,
  servicePath,
  type ServiceId,
  type ServiceLine,
} from "../../content/services";
import { Button, TextLink } from "../ui/Button";
import Chip from "../ui/Chip";
import PaperArt from "../ui/PaperArt";
import Photo from "../ui/Photo";
import Reveal from "../ui/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";
import Swash from "../ui/Swash";
import { useReveal } from "../ui/useReveal";
import { focusRing, type Tone } from "../ui/surfaces";

/*
 * The building blocks of the services overview, every service page and /how-it-works/ (spec section 9). Everything
 * renders fully in the prerendered HTML; below-the-fold entrances use the CSS reveal system (data-reveal), and the
 * hero uses the CSS-only .hero-in entrance. No framer-motion, no sticky panels, no scroll-linked effects.
 */

/* ------------------------------------------------------------------------------------------------------------------
 * Headings
 * ---------------------------------------------------------------------------------------------------------------- */

/**
 * The SectionHeading look (title, berry emphasis with the marigold swash, optional support line) for a heading that
 * sits inside a column or card, where the full-width 12-column SectionHeading would be too narrow.
 */
export function BlockHeading({
  title,
  emphasis,
  support,
  tone = "light",
  as: Tag = "h2",
  size = "h2",
  swash = true,
  reveal = true,
  id,
  className = "",
}: {
  title: ReactNode;
  emphasis?: ReactNode;
  support?: ReactNode;
  tone?: Tone;
  as?: "h1" | "h2" | "h3";
  size?: "display" | "h2" | "card";
  swash?: boolean;
  reveal?: boolean;
  id?: string;
  className?: string;
}) {
  const r = useReveal<HTMLDivElement>();
  const dark = tone === "dark";
  const sizeClass =
    size === "display"
      ? "text-display"
      : size === "h2"
        ? "text-h2"
        : "text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.02em] lg:text-[2rem]";
  return (
    <div {...(reveal ? r : {})} className={className}>
      <Tag
        id={id}
        className={`font-display ${sizeClass} [text-wrap:balance] ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
        {emphasis != null && (
          <>
            {" "}
            <span
              className={`relative inline-block sm:whitespace-nowrap ${dark ? "text-berry-300" : "text-berry-700"}`}
            >
              {emphasis}
              {swash && <Swash tone={tone} auto={!reveal} />}
            </span>
          </>
        )}
      </Tag>
      {support && (
        <p
          className={`mt-4 max-w-[52ch] text-lead ${dark ? "text-mist" : "text-ink-soft"}`}
        >
          {support}
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------------------------------------------------------
 * Service page hero and facts strip
 * ---------------------------------------------------------------------------------------------------------------- */

/**
 * Service page hero (paper with the light halo, grid 7/5): breadcrumb, the service name as h1 (no swash), the deck
 * lead, the primary CTA and "All services", and the service photo in a 4:5 frame (16:10 on phones).
 */
export function ServiceHero({ service }: { service: ServiceLine }) {
  return (
    <section
      aria-labelledby="service-title"
      className="bg-paper-halo pb-14 pt-8 md:pt-10 lg:pb-20 lg:pt-16"
    >
      <div className="mx-auto grid w-full max-w-container items-center gap-10 px-5 md:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7 lg:pr-6">
          <Breadcrumbs
            crumbs={[
              { href: SERVICES_PATH, label: "Services" },
              { label: service.name },
            ]}
          />
          <h1
            id="service-title"
            className="mt-5 font-display text-display text-ink [text-wrap:balance]"
          >
            {service.name}
          </h1>
          <p className="hero-in hero-in-lead mt-6 max-w-[46ch] text-lead text-ink-soft lg:text-[1.3125rem] lg:leading-[1.5]">
            {service.outcome}
          </p>
          <div className="hero-in hero-in-actions mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button href={bookServiceHref(service.id)}>{cta.long}</Button>
            <TextLink href={SERVICES_PATH}>All services</TextLink>
          </div>
        </div>
        <div className="hero-in hero-in-card lg:col-span-5">
          <Photo
            image={serviceImage[service.id]}
            aspect="16/10"
            eager
            className="sm:aspect-[16/9] lg:aspect-[4/5]"
            position="center 35%"
          />
        </div>
      </div>
    </section>
  );
}

/** The ink facts strip under a service hero: 2 or 3 marigold numerals, each with a mist caption. */
export function FactsStrip({ service }: { service: ServiceLine }) {
  const cols =
    service.facts.length === 3
      ? "sm:grid-cols-3"
      : "sm:grid-cols-2 lg:max-w-[52rem]";
  return (
    <Section
      surface="ink-glow"
      size="none"
      className="py-12 md:py-14"
      labelledBy="facts-title"
    >
      <h2 id="facts-title" className="sr-only">
        {service.name} at a glance
      </h2>
      <dl className={`grid gap-8 sm:gap-6 ${cols}`}>
        {service.facts.map((f, i) => (
          <Reveal
            key={f.label}
            index={i}
            className="sm:border-l sm:border-line-ink sm:pl-6 first:sm:border-l-0 first:sm:pl-0"
          >
            <dt className="sr-only">{f.label}</dt>
            <dd>
              <span className="block font-display text-stat tabular-nums text-marigold-400">
                {f.value}
              </span>
              <span className="mt-2 block max-w-[28ch] text-body text-mist">
                {f.label}
              </span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </Section>
  );
}

/* ------------------------------------------------------------------------------------------------------------------
 * Content blocks
 * ---------------------------------------------------------------------------------------------------------------- */

/**
 * A white feature card led by a deck question or headline: paper-craft art, the heading (berry emphasis) and the
 * deck sentence, plus optional extra content.
 */
export function FeatureCard({
  image,
  title,
  emphasis,
  text,
  children,
  index = 0,
  as = "h3",
}: {
  image: ImageRecord;
  title: string;
  emphasis?: string;
  text?: ReactNode;
  children?: ReactNode;
  index?: number;
  as?: "h2" | "h3";
}) {
  return (
    <Reveal index={index} className="h-full">
      <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 sm:p-8 lg:p-10">
        <PaperArt
          image={image}
          size={96}
          surface="bare"
          className="-ml-2 -mt-2"
        />
        <BlockHeading
          as={as}
          size="card"
          title={title}
          emphasis={emphasis}
          swash={false}
          reveal={false}
          className="mt-5"
        />
        {text && (
          <p className="mt-3 max-w-[46ch] text-body text-ink-soft">{text}</p>
        )}
        {children}
      </article>
    </Reveal>
  );
}

/**
 * Numbered rows joined by a static hairline spine (drawn between the numerals, so it needs no masking background). Numerals are text-stat (berry on light, marigold on dark).
 * Pass `ids` to make each row an anchor.
 */
export function NumberedRows({
  items,
  tone = "light",
  className = "",
}: {
  items: readonly { id?: string; title: string; text?: string }[];
  tone?: Tone;
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <ol className={className}>
      {items.map((it, i) => (
        <li
          key={it.title}
          id={it.id}
          className="relative flex gap-5 py-4 sm:gap-7"
        >
          {i < items.length - 1 && (
            <span
              aria-hidden="true"
              className={`absolute -bottom-2 left-[1.375rem] top-[4.25rem] w-px sm:left-7 sm:top-[5rem] ${dark ? "bg-line-ink" : "bg-line-strong"}`}
            />
          )}
          <span
            aria-hidden="true"
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center font-display text-[1.75rem] font-extrabold tabular-nums sm:h-14 sm:w-14 sm:text-stat ${
              dark ? "text-marigold-400" : "text-berry-700"
            }`}
          >
            {i + 1}
          </span>
          <div className="min-w-0 pt-1.5 sm:pt-2.5">
            <h3
              className={`font-display text-h3 ${dark ? "text-white" : "text-ink"}`}
            >
              <span className="sr-only">Step {i + 1}: </span>
              {it.title}
            </h3>
            {it.text && (
              <p
                className={`mt-1.5 max-w-[56ch] text-body ${dark ? "text-mist" : "text-ink-soft"}`}
              >
                {it.text}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Steps in a row (stacked on phones): a marigold-on-light numeral chip, a title and one line each. */
export function StepColumns({
  items,
  className = "",
}: {
  items: readonly { title: string; text: string }[];
  className?: string;
}) {
  const cols =
    items.length === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : items.length === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-3";
  return (
    <ol className={`grid gap-4 md:gap-6 ${cols} ${className}`}>
      {items.map((s, i) => (
        <Reveal as="li" key={s.title} index={i} className="h-full">
          <div className="h-full rounded-2xl border border-line bg-white p-6 lg:p-7">
            <span
              aria-hidden="true"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-berry-50 font-display text-lg font-extrabold tabular-nums text-berry-700"
            >
              {i + 1}
            </span>
            <h3 className="mt-5 font-display text-h3 text-ink">
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className="mt-2 text-body text-ink-soft">{s.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

/** A row of light chips (terms and optional extras). */
export function ChipList({
  items,
  check = true,
  className = "",
}: {
  items: readonly string[];
  check?: boolean;
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t}>
          <Chip check={check}>{t}</Chip>
        </li>
      ))}
    </ul>
  );
}

/** The deck's sample post for an automation supplier (slide 8), as a small white card. */
export function SamplePostCard({
  label,
  text,
  className = "",
}: {
  label: string;
  text: string;
  className?: string;
}) {
  const thumb = images.robotArmThumb;
  return (
    <figure
      className={`flex items-center gap-5 rounded-3xl border border-line bg-white p-5 sm:p-6 ${className}`}
    >
      <img
        src={thumb.src}
        width={thumb.width}
        height={thumb.height}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-20 w-20 shrink-0 rounded-2xl object-cover sm:h-24 sm:w-24"
      />
      <figcaption className="min-w-0">
        <span className="block text-label text-berry-700">{label}</span>
        <span className="mt-1.5 block font-display text-[1.25rem] font-bold leading-snug text-ink sm:text-[1.375rem]">
          &ldquo;{text}&rdquo;
        </span>
      </figcaption>
    </figure>
  );
}

/* ------------------------------------------------------------------------------------------------------------------
 * Service cards
 * ---------------------------------------------------------------------------------------------------------------- */

/** The thumbnail for a service card: its photo, or for Custom Engagement its three parts as paper-craft art. */
function ServiceThumb({ id, compact }: { id: ServiceId; compact?: boolean }) {
  if (id === "custom-engagement") {
    const parts = [images.findBuyersSm, images.peopleSm, images.brandProfileSm];
    return (
      <div
        className={`flex h-full items-center justify-center gap-1 rounded-2xl bg-paper-sand sm:gap-3 ${
          compact
            ? "aspect-video md:aspect-auto"
            : "aspect-video md:aspect-auto md:min-h-[13rem]"
        }`}
      >
        {parts.map((p) => (
          <PaperArt
            key={p.src}
            image={p}
            size={compact ? 72 : 96}
            surface="blend"
          />
        ))}
      </div>
    );
  }
  return (
    <Photo
      image={serviceImage[id]}
      alt=""
      aspect="16/9"
      rounded="rounded-2xl"
      className={`md:aspect-auto md:h-full ${compact ? "md:min-h-[11rem]" : "md:min-h-[13rem]"}`}
      position="center 35%"
    />
  );
}

/**
 * A wide, horizontal white service card: photo, name, the deck question or headline, deck facts as a check list and
 * "See what's included". The whole card is one link. `compact` (for "Works well with") drops the chips and uses the
 * one-line row text.
 */
export function ServiceCard({
  service,
  compact = false,
}: {
  service: ServiceLine;
  compact?: boolean;
}) {
  return (
    <a
      href={servicePath(service.id)}
      className={`group grid h-full gap-5 rounded-3xl border border-line bg-white p-3 transition-[transform,box-shadow] duration-150 ease-brand hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(18,22,51,.35)] md:grid-cols-12 md:gap-0 ${focusRing()}`}
    >
      <div className="md:col-span-5">
        <ServiceThumb id={service.id} compact={compact} />
      </div>
      <div
        className={`flex flex-col px-3 pb-4 md:col-span-7 md:py-4 ${compact ? "md:pl-6 md:pr-4" : "md:pl-8 md:pr-6 lg:pl-10"}`}
      >
        <h3
          className={`font-display font-extrabold tracking-[-0.02em] text-ink ${compact ? "text-[1.375rem] leading-tight" : "text-[1.5rem] leading-tight lg:text-[1.75rem]"}`}
        >
          {service.name}
        </h3>
        <p
          className={`mt-2 text-ink-soft ${compact ? "text-body" : "text-lead"}`}
        >
          {compact ? service.line : service.tagline}
        </p>
        {!compact && (
          <ul className="mt-5 space-y-2">
            {service.highlights
              .filter((h) => !service.tagline.startsWith(h))
              .map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2.5 text-small text-ink-soft"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={2.25}
                    className="mt-0.5 h-4 w-4 shrink-0 text-verify"
                  />
                  {h}
                </li>
              ))}
          </ul>
        )}
        <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-semibold text-berry-700 underline-offset-4 group-hover:underline">
          See what&apos;s included
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </a>
  );
}

/** "Works well with." Two related services as compact cards (sand band, so the FinalCTA's paper follows it). */
export function WorksWellWith({ ids }: { ids: readonly ServiceId[] }) {
  const related = ids
    .map((id) => serviceById(id))
    .filter((s): s is ServiceLine => !!s);
  return (
    <Section surface="sand" labelledBy="related-title">
      <SectionHeading
        id="related-title"
        title="Works well"
        emphasis="with."
        action={<TextLink href={SERVICES_PATH}>Compare all services</TextLink>}
      />
      <ul className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {related.map((s, i) => (
          <Reveal as="li" key={s.id} index={i}>
            <ServiceCard service={s} compact />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/** The paper-craft art for a deck group, for headings on the services overview. */
export function GroupArt({ group }: { group: keyof typeof groupImage }) {
  return (
    <PaperArt
      image={groupImage[group].sm}
      size={96}
      surface="blend"
      className="-ml-3"
    />
  );
}

/* ------------------------------------------------------------------------------------------------------------------
 * Breadcrumbs
 * ---------------------------------------------------------------------------------------------------------------- */

/** Breadcrumb trail: "Services / Account Map". The last crumb is the current page. */
export function Breadcrumbs({ crumbs }: { crumbs: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-small text-ink-muted">
        {crumbs.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {i > 0 && (
              <span aria-hidden="true" className="text-line-strong">
                /
              </span>
            )}
            {c.href ? (
              <a
                href={c.href}
                className="rounded-sm underline-offset-4 hover:text-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500"
              >
                {c.label}
              </a>
            ) : (
              <span aria-current="page" className="font-medium text-ink-soft">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
