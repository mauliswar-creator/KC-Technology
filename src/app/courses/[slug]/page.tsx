import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, Info, Mail, Phone } from "lucide-react";
import { categoryLabel, courses, getCourse } from "@/data/courses";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/animations/Reveal";
import { CourseCard } from "@/components/ui/CourseCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Button } from "@/components/ui/Button";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const course = getCourse((await params).slug);
  if (!course) return {};
  return pageMeta(`${course.title} Course`, `${course.short} Enquire at KC Technology, Trichy.`, `/courses/${course.slug}`);
}

export default async function CourseDetailPage({ params }: Params) {
  const course = getCourse((await params).slug);
  if (!course) notFound();

  const related = courses
    .filter((c) => c.slug !== course.slug && c.categories.some((cat) => course.categories.includes(cat)))
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.short,
    provider: { "@type": "Organization", name: site.name, sameAs: site.url },
  };

  return (
    <>
      <PageHero
        eyebrow={course.categories.map(categoryLabel).join(" · ")}
        title={course.title}
        text={course.short}
        crumbs={[{ label: "IT Courses", href: "/courses" }, { label: course.title }]}
      >
        <Button href="#enquire" arrow>Enquire about this course</Button>
        <Button href={site.phoneHref} variant="ghost">Call {site.phone}</Button>
      </PageHero>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-200">
              <Image src={course.image} alt={course.title} fill priority sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <h2 className="text-2xl font-bold">What this course focuses on</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {course.focus.map((f) => (
                  <li key={f} className="flex items-center gap-3 rounded-2xl bg-light/70 p-4 font-medium">
                    <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden /> {f}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 flex gap-4 rounded-2xl border border-slate-200 p-6">
              <Info className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <p className="text-sm text-muted">
                Fees, duration, batch timings and syllabus details are shared on enquiry, so you always get current
                information. Send the form or reach us at{" "}
                <a className="font-semibold text-primary" href={site.phoneHref}>{site.phone}</a>.
              </p>
            </Reveal>
          </div>

          <Reveal id="enquire" className="scroll-mt-28 lg:sticky lg:top-28 lg:self-start">
            <div className="card p-6 sm:p-8">
              <h2 className="text-2xl font-bold">Enquire about {course.title}</h2>
              <p className="mt-2 text-sm text-muted">We&apos;ll reply with fees, duration and the next batch.</p>
              <div className="mt-6">
                <EnquiryForm defaultSubject="IT Courses" defaultCourse={course.title} />
              </div>
              <div className="mt-6 grid gap-2 border-t border-slate-100 pt-6 text-sm">
                <a href={site.phoneHref} className="flex items-center gap-2 text-muted hover:text-primary"><Phone className="size-4" aria-hidden /> {site.phone}</a>
                <a href={site.emailHref} className="flex items-center gap-2 text-muted hover:text-primary"><Mail className="size-4" aria-hidden /> {site.email}</a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-light/60">
          <div className="container-x">
            <h2 className="text-3xl font-bold">Related courses</h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((c) => (
                <li key={c.slug}><CourseCard course={c} /></li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
