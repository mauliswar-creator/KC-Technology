import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { blogArticles } from "@/data/blog";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export const metadata = pageMeta(
  "Blog",
  "Learning resources, programming guides and career development articles from KC Technology.",
  "/blog",
);

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  const featured = blogArticles.find((a) => a.featured);
  const rest = blogArticles.filter((a) => a !== featured);

  return (
    <>
      <PageHero
        eyebrow="Knowledge Hub"
        title={<>Learning Resources &amp; <span className="text-gradient">Insights</span></>}
        text="Articles on programming, career development, technical education and skill-building to support your learning journey."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="section bg-white">
        <div className="container-x">
          {/* Featured article */}
          {featured && (
            <Reveal className="mb-14">
              <Link
                href={`/blog/${featured.slug}`}
                className="group grid gap-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md md:grid-cols-[1.4fr_1fr]"
              >
                <div className="relative aspect-[16/9] md:aspect-auto overflow-hidden bg-slate-100">
                  <Image
                    src={featured.image}
                    alt={featured.title}
                    fill
                    priority
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                    Featured
                  </span>
                </div>
                <div className="flex flex-col justify-center p-8">
                  <span className="mb-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    {featured.categoryLabel}
                  </span>
                  <h2 className="mb-3 text-2xl font-bold text-ink group-hover:text-primary transition-colors leading-snug">
                    {featured.title}
                  </h2>
                  <p className="mb-5 text-sm text-muted leading-relaxed">{featured.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="size-3.5" /> {formatDate(featured.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" /> {featured.readingTime} min read
                    </span>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Read Article <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* All articles */}
          <RevealGroup className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((article) => (
              <RevealItem key={article.slug}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                    <Image
                      src={article.image}
                      alt={article.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold text-white">
                      {article.categoryLabel}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="mb-3 flex items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="size-3.5" /> {formatDate(article.publishedAt)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="size-3.5" /> {article.readingTime} min read
                      </span>
                    </div>
                    <h3 className="mb-3 text-lg font-bold leading-snug text-ink group-hover:text-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
                    <Link
                      href={`/blog/${article.slug}`}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                    >
                      Read Article <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    </>
  );
}
