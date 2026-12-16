import { ChevronRight } from 'lucide-react';
import { cta, demoHref, demoLinkProps } from '../../brand';
import {
  BLOG_PATH,
  formatDate,
  postBySlug,
  postPath,
  posts,
  readingMinutes,
  relatedPosts,
  sectionId,
  type Post,
} from '../../content/blog';
import { images, type ImageRecord } from '../../content/images';
import { postCover } from '../../content/postCovers';
import { serviceById } from '../../content/services';
import { pathToService } from '../services/links';
import { Button, TextLink } from '../ui/Button';
import Container from '../ui/Container';
import PaperArt from '../ui/PaperArt';
import Photo from '../ui/Photo';
import Reveal from '../ui/Reveal';
import RichText from '../ui/RichText';
import Section from '../ui/Section';
import SectionHeading from '../ui/SectionHeading';

/** The paper-craft art on each category's card header. */
const categoryImage: Record<Post['category'], ImageRecord> = {
  'Account intelligence': images.barChartSm,
  'Market entry': images.findBuyersSm,
  'Build your brand': images.brandProfileSm,
};


/** /blog/: every article, newest first, as three-up white cards. */
export function BlogPage() {
  return (
    <section aria-labelledby="blog-title" className="bg-paper-halo pb-16 pt-12 md:pb-20 lg:pb-28 lg:pt-20">
      <Container>
        {/* Phones: the banner sits under the introduction. From lg up it moves beside the heading, so the first row of
            articles still starts in the first screen. */}
        <div className="mb-10 grid gap-7 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <SectionHeading
            id="blog-title"
            as="h1"
            reveal={false}
            title="Notes on buyers,"
            emphasis="timing and voice."
            support="Practical thinking from our work on buying signals, new markets and LinkedIn posts in your voice."
            className="!mb-0 lg:col-span-7 [&>div]:lg:col-span-12"
          />
          <Photo
            image={images.scene11WritersDesk}
            aspect="2/1"
            eager
            sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
            className="hero-in hero-in-lead lg:col-span-5"
          />
        </div>
        <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal as="li" key={p.slug} index={i % 3}>
              {/* The first cover is in the phone's first screen, so it loads eagerly (without priority). */}
              <PostCard post={p} heading="h2" eager={i === 0} />
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

function PostMeta({ post, className = '' }: { post: Post; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-small text-ink-muted ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingMinutes(post)} min read</span>
    </p>
  );
}

/**
 * A linked white card: the article's cover illustration with the category chip on it (or, for an article without a
 * cover, a sand header with the category and its paper-craft art), then the title and meta. The cover is decorative
 * here (alt=""): the title beside it names the article, and the article page gives the cover its alt text.
 */
function PostCard({ post, heading: Heading, eager = false }: { post: Post; heading: 'h2' | 'h3'; eager?: boolean }) {
  const cover = postCover[post.slug];
  return (
    <a
      href={postPath(post.slug)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-[transform,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-22px_rgba(18,22,51,.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-berry-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
    >
      {cover ? (
        <div className="relative m-2">
          <Photo image={cover} aspect="3/2" alt="" rounded="rounded-xl" eager={eager} priority={false} sizes="(min-width: 1280px) 384px, (min-width: 768px) 46vw, 100vw" />
          <span className="absolute left-3 top-3 inline-flex h-8 items-center rounded-full border border-line bg-white px-3 text-[13px] font-medium text-ink-soft">
            {post.category}
          </span>
        </div>
      ) : (
        <div className="m-2 flex items-center justify-between rounded-xl bg-paper-sand py-3 pl-4 pr-3">
          <span className="inline-flex h-8 items-center rounded-full border border-line bg-white px-3 text-[13px] font-medium text-ink-soft">
            {post.category}
          </span>
          <PaperArt image={categoryImage[post.category]} size={72} surface="blend" />
        </div>
      )}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-4 lg:px-7 lg:pb-7">
        <Heading className="font-display text-[1.375rem] font-bold leading-[1.25] tracking-[-0.01em] text-ink [text-wrap:balance] group-hover:text-berry-700">
          {post.title}
        </Heading>
        <PostMeta post={post} className="mt-auto pt-5" />
      </div>
    </a>
  );
}

/** /blog/<slug>/: one article in a 68ch column, the related service, a closing CTA card and the other articles. */
export function PostPage({ slug }: { slug: string }) {
  const post = postBySlug(slug);
  if (!post) return null;
  const service = serviceById(post.service)!;
  const others = relatedPosts(post);
  const cover = postCover[post.slug];
  // Articles written with takeaways also get a contents list (the newer, longer guides).
  const contents = post.tldr ? post.sections.filter((s) => s.heading) : [];
  return (
    <>
      <article aria-labelledby="post-title" className="bg-paper">
        <header className="bg-paper-halo pb-10 pt-12 lg:pb-14 lg:pt-20">
          <Container>
            <div className="mx-auto max-w-[68ch]">
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-1 text-small text-ink-muted">
                  <li>
                    <a href="/" className="rounded-sm hover:text-ink hover:underline">
                      Home
                    </a>
                  </li>
                  <li className="flex items-center gap-1">
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5" />
                    <a href={BLOG_PATH} className="rounded-sm hover:text-ink hover:underline">
                      Blog
                    </a>
                  </li>
                </ol>
              </nav>
              <h1
                id="post-title"
                className="mt-6 font-display text-[clamp(2.125rem,1.6rem+2vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink [text-wrap:balance]"
              >
                {post.title}
              </h1>
              <p className="hero-in hero-in-lead mt-5 text-lead text-ink-soft">{post.excerpt}</p>
              <p className="hero-in hero-in-lead mt-5 text-small text-ink-muted">
                <span className="font-semibold text-ink">{post.author}</span>
                <span aria-hidden="true"> · </span>
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && post.updated !== post.date && (
                  <>
                    <span aria-hidden="true"> · </span>
                    Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </>
                )}
                <span aria-hidden="true"> · </span>
                {readingMinutes(post)} min read
                <span aria-hidden="true"> · </span>
                {post.category}
              </p>
              {cover && (
                <Photo
                  image={cover}
                  aspect="3/2"
                  eager
                  sizes="(min-width: 768px) 680px, 100vw"
                  className="hero-in hero-in-lead mt-8 lg:mt-10"
                />
              )}
            </div>
          </Container>
        </header>

        <Container>
          <div className="mx-auto max-w-[68ch] pb-16 md:pb-20 lg:pb-28">
            {post.tldr && (
              <aside aria-labelledby="tldr-title" className="mb-10 rounded-2xl border border-line bg-white p-6 lg:p-7">
                <h2 id="tldr-title" className="text-label text-berry-700">
                  TL;DR
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {post.tldr.map((t) => (
                    <li key={t} className="flex gap-3 text-body text-ink">
                      <span aria-hidden="true" className="mt-[0.65em] h-1.5 w-1.5 shrink-0 rounded-full bg-marigold-400" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
            {contents.length > 2 && (
              <nav aria-labelledby="contents-title" className="mb-12 border-l-2 border-line pl-5">
                <h2 id="contents-title" className="text-label text-ink-muted">
                  In this article
                </h2>
                <ol className="mt-3 space-y-2">
                  {contents.map((s) => (
                    <li key={s.heading}>
                      <a href={`#${sectionId(s.heading!)}`} className="text-body text-ink-soft hover:text-berry-700 hover:underline">
                        {s.heading}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            {post.sections.map((s, i) => (
              <section key={i} className={i ? 'mt-12' : ''}>
                {s.heading && (
                  <h2 id={sectionId(s.heading)} className="scroll-mt-24 mb-4 font-display text-[1.625rem] font-extrabold leading-[1.2] tracking-[-0.02em] text-ink sm:text-[1.875rem]">
                    {s.heading}
                  </h2>
                )}
                {s.paragraphs.map((p, j) => (
                  <p key={p} className={`text-[1.0625rem] leading-[1.75] text-ink-soft sm:text-[1.125rem] ${j ? 'mt-5' : ''}`}>
                    <RichText text={p} />
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3.5 text-[1.0625rem] leading-[1.7] text-ink-soft sm:text-[1.125rem]">
                        <span aria-hidden="true" className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-berry-700" />
                        <span>
                          <RichText text={li} />
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {post.sources && post.sources.length > 0 && (
              <section aria-labelledby="sources-title" className="mt-14 border-t border-line pt-8">
                <h2 id="sources-title" className="font-display text-h3 text-ink">
                  Sources and further reading
                </h2>
                <p className="mt-2 text-small text-ink-muted">
                  The official pages behind the facts in this article. Check them for the current position.
                </p>
                <ul className="mt-5 space-y-4">
                  {post.sources.map((src) => (
                    <li key={src.url} className="text-body text-ink-soft">
                      <a
                        href={src.url}
                        rel="noopener"
                        className="font-semibold text-berry-700 underline decoration-berry-700/30 underline-offset-4 hover:decoration-berry-700"
                      >
                        {src.name}
                      </a>
                      <span className="block text-small text-ink-muted">{src.note}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* The two asides are labelled panels, not part of the article's outline, so their titles are not headings. */}
            <aside aria-labelledby="related-title" className="mt-14 rounded-2xl border border-line bg-white p-6 lg:p-7">
              <p className="text-label text-berry-700">Related service</p>
              <p id="related-title" className="mt-1.5 text-balance font-display text-h3 text-ink">
                {service.name}
              </p>
              <p className="mt-2 text-body text-ink-soft">{service.line}</p>
              <TextLink href={pathToService(service.id)} className="mt-4">
                See what&apos;s included
              </TextLink>
            </aside>

            <aside
              aria-labelledby="post-cta-title"
              className="bg-ink-glow mt-4 overflow-hidden rounded-3xl p-7 text-white sm:p-9"
            >
              <p id="post-cta-title" className="text-balance font-display text-h2 text-white">
                Let&apos;s talk.
              </p>
              <p className="mt-3 max-w-[48ch] text-lead text-mist">
                Tell us what you sell and who you want to reach. We&apos;ll help you decide where to start.
              </p>
              <div className="mt-7">
                <Button href={demoHref} {...demoLinkProps} tone="dark">
                  {cta.long}
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      {others.length > 0 && (
        <Section surface="sand" labelledBy="more-title">
          <SectionHeading
            id="more-title"
            title="More from"
            emphasis="the blog."
            action={
              <TextLink href={BLOG_PATH} className="whitespace-nowrap">
                All articles
              </TextLink>
            }
          />
          <ul className="grid gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {others.map((p, i) => (
              <Reveal as="li" key={p.slug} index={i % 3}>
                <PostCard post={p} heading="h3" />
              </Reveal>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
