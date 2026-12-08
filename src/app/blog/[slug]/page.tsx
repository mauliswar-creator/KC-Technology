import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { blogArticles, getBlogArticle } from "@/data/blog";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) return {};
  return pageMeta(article.title, article.excerpt, `/blog/${slug}`);
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getBlogArticle(slug);
  if (!article) notFound();

  const others = blogArticles.filter((a) => a.slug !== slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={article.categoryLabel}
        title={article.title}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: article.title }]}
      />

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_320px]">
          {/* Article body */}
          <Reveal>
            <article>
              {/* Meta */}
              <div className="mb-8 flex flex-wrap items-center gap-5 text-sm text-muted border-b border-slate-200 pb-6">
                <span className="flex items-center gap-1.5">
                  <Calendar className="size-4" aria-hidden /> {formatDate(article.publishedAt)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="size-4" aria-hidden /> {article.readingTime} min read
                </span>
                <span className="rounded-full bg-primary/10 px-3 py-0.5 text-xs font-semibold text-primary">
                  {article.categoryLabel}
                </span>
              </div>

              {/* Hero image */}
              <div className="relative mb-10 aspect-[16/8] overflow-hidden rounded-2xl bg-slate-100 shadow-soft">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
              </div>

              {/* Content */}
              <div
                className="prose prose-slate max-w-none prose-headings:font-bold prose-headings:text-ink prose-p:text-muted prose-li:text-muted prose-a:text-primary"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Back link */}
              <div className="mt-12 pt-8 border-t border-slate-200">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <ArrowLeft className="size-4" /> Back to Blog
                </Link>
              </div>
            </article>
          </Reveal>

          {/* Sidebar */}
          <aside>
            <div className="sticky top-28 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted">
                  More Articles
                </h3>
                <div className="space-y-5">
                  {others.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/blog/${a.slug}`}
                      className="group flex gap-3"
                    >
                      <div className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-slate-200">
                        <Image
                          src={a.image}
                          alt={a.title}
                          fill
                          className="object-cover transition group-hover:scale-105"
                          sizes="56px"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-ink group-hover:text-primary transition-colors leading-snug">
                          {a.title}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">{a.readingTime} min read</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-primary to-secondary p-6 text-white">
                <h3 className="mb-2 font-bold">Start Your Training</h3>
                <p className="mb-4 text-sm text-blue-100">
                  Interested in learning more? Contact KC Technology to explore our training programs.
                </p>
                <Link
                  href="/contact#enquiry"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary hover:bg-blue-50 transition"
                >
                  Enquire Now <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* More reading */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <h2 className="mb-8 text-2xl font-bold text-ink">More to Read</h2>
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {others.map((a) => (
              <RevealItem key={a.slug}>
                <Link
                  href={`/blog/${a.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <Image
                      src={a.image}
                      alt={a.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="mb-2 text-xs font-semibold text-primary">{a.categoryLabel}</span>
                    <h3 className="mb-2 font-bold text-ink group-hover:text-primary transition-colors leading-snug">
                      {a.title}
                    </h3>
                    <p className="flex-1 text-sm text-muted leading-relaxed">{a.excerpt.slice(0, 90)}…</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Read <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
