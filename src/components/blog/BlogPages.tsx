import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronRight } from 'lucide-react';
import { demoHref, demoLinkProps } from '../../brand';
import { BLOG_PATH, formatDate, postBySlug, postPath, posts, readingMinutes, type Post } from '../../content/blog';
import { serviceById } from '../../content/services';
import { pathToService } from '../services/links';
import { PageHeader, Reveal, Section } from '../services/parts';
import { serviceStyle } from '../services/serviceStyle';

/** /blog/: every article, newest first. */
export function BlogPage() {
  const [latest, ...rest] = posts;
  return (
    <>
      <PageHeader
        crumbs={[{ href: '/', label: 'Home' }, { label: 'Blog' }]}
        kicker="Blog"
        icon={BookOpen}
        title="Insights on finding buyers and earning their attention."
        lead="Practical thinking from our work on account intelligence, market entry and B2B brand building."
      />
      <Section>
        <Reveal>
          <PostCard post={latest} featured />
        </Reveal>
        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {rest.map((p, i) => (
            <li key={p.slug}>
              <Reveal delay={i * 0.06} className="h-full">
                <PostCard post={p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}

function PostMeta({ post, className = '' }: { post: Post; className?: string }) {
  return (
    <p className={`flex flex-wrap items-center gap-x-2 text-sm text-slate-500 ${className}`}>
      <time dateTime={post.date}>{formatDate(post.date)}</time>
      <span aria-hidden="true">·</span>
      <span>{readingMinutes(post)} min read</span>
    </p>
  );
}

function PostCard({ post, featured }: { post: Post; featured?: boolean }) {
  const st = serviceStyle[post.service];
  return (
    <a
      href={postPath(post.slug)}
      className={`group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200 transition-shadow duration-300 hover:shadow-[0_30px_60px_-40px_rgba(15,23,42,0.45)] hover:ring-slate-300 ${
        featured ? 'lg:flex-row' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className={`relative overflow-hidden bg-slate-950 ${featured ? 'h-48 lg:h-auto lg:w-[42%]' : 'h-40'}`}
      >
        <div className="absolute inset-0 opacity-70" style={{ background: `radial-gradient(120% 120% at 0% 0%, ${st.hex}aa, transparent 60%), radial-gradient(100% 100% at 100% 100%, ${st.hex2}88, transparent 60%)` }} />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:32px_32px]" />
        <span className="absolute bottom-5 left-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
          {post.category}
        </span>
      </div>
      <div className={`flex flex-1 flex-col ${featured ? 'p-8 sm:p-10' : 'p-7'}`}>
        <PostMeta post={post} />
        <h2
          className={`mt-3 font-bold tracking-tight text-slate-900 group-hover:text-indigo-700 ${
            featured ? 'text-2xl sm:text-3xl' : 'text-xl'
          }`}
        >
          {post.title}
        </h2>
        <p className="mt-3 flex-1 leading-relaxed text-slate-600">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
          Read article
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}

/** /blog/<slug>/: one article, then the related service and other articles. */
export function PostPage({ slug }: { slug: string }) {
  const post = postBySlug(slug);
  if (!post) return null;
  const service = serviceById(post.service)!;
  const others = posts.filter((p) => p.slug !== post.slug);
  return (
    <article>
      <header className="px-2 pt-2 sm:px-4 sm:pt-4">
        <div className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[28px] bg-[color:var(--hero-bg)] ring-1 ring-indigo-200/70">
          <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-600">
                <li>
                  <a href="/" className="hover:text-slate-900 hover:underline">
                    Home
                  </a>
                </li>
                <li className="flex items-center gap-1">
                  <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 text-slate-400" />
                  <a href={BLOG_PATH} className="hover:text-slate-900 hover:underline">
                    Blog
                  </a>
                </li>
              </ol>
            </nav>
            <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-indigo-600">{post.category}</p>
            <h1 className="mt-3 text-[2.2rem] font-bold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-700 sm:text-xl">{post.excerpt}</p>
            <p className="mt-6 text-sm text-slate-600">
              <span className="font-medium text-slate-800">{post.author}</span>
              <span aria-hidden="true"> · </span>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span aria-hidden="true"> · </span>
              {readingMinutes(post)} min read
            </p>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 sm:py-20">
        {post.sections.map((s, i) => (
          <section key={i} className={i ? 'mt-10' : ''}>
            {s.heading && <h2 className="text-2xl font-bold tracking-tight text-slate-900">{s.heading}</h2>}
            {s.paragraphs.map((p) => (
              <p key={p} className={`text-[1.0625rem] leading-[1.8] text-slate-700 ${s.heading || p !== s.paragraphs[0] ? 'mt-4' : ''}`}>
                {p}
              </p>
            ))}
            {s.list && (
              <ul className="mt-5 space-y-3 border-l-2 border-indigo-200 pl-5">
                {s.list.map((li) => (
                  <li key={li} className="text-[1.0625rem] leading-relaxed text-slate-700">
                    {li}
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <aside className="mt-14 rounded-3xl bg-slate-950 p-7 text-white sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">Related service</p>
          <h2 className="mt-3 text-2xl font-bold">{service.name}</h2>
          <p className="mt-2 leading-relaxed text-slate-300">{service.outcome}</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={pathToService(service.id)}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              Explore {service.name}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={demoHref}
              {...demoLinkProps}
              className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-white ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              Book a demo
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </aside>
      </div>

      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">More from the blog</h2>
            <a href={BLOG_PATH} className="group inline-flex items-center gap-1.5 font-semibold text-slate-800">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
              All articles
            </a>
          </div>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((p) => (
              <li key={p.slug}>
                <PostCard post={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
