import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { getFeaturedArticles } from "@/data/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function BlogPreview() {
  const articles = getFeaturedArticles();
  if (articles.length === 0) return null;

  return (
    <section className="bg-[#f8fafc] py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Knowledge Hub"
            title="Learning Resources &amp; Insights"
            description="Articles on programming, career development, and skill-building to support your learning journey."
            center
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <RevealItem key={article.slug}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                <div className="relative aspect-[16/9] overflow-hidden bg-blue-50">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-blue-700/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {article.categoryLabel}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="size-3.5" aria-hidden />
                      {formatDate(article.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="size-3.5" aria-hidden />
                      {article.readingTime} min read
                    </span>
                  </div>

                  <h3 className="mb-3 text-base font-black leading-snug text-slate-800 transition-colors group-hover:text-blue-700">
                    {article.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate-500">{article.excerpt}</p>

                  <Link
                    href={`/blog/${article.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 transition-all hover:gap-2.5"
                  >
                    Read Article <ArrowRight className="size-4" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.3} className="mt-10 text-center">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-7 py-3.5 text-sm font-bold text-blue-700 shadow-sm transition-all duration-300 hover:bg-blue-700 hover:text-white"
          >
            View All Articles <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
