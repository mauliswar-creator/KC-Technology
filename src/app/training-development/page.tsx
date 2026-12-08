import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { courses } from "@/data/courses";
import { about } from "@/data/content";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export const metadata = pageMeta(
  "Training & Development",
  "Professional IT training and skill development programs at KC Technology, Trichy. Courses in AI, Data Science, Full Stack, Python and more.",
  "/training-development",
);

const methodology = [
  {
    step: "01",
    title: "Concept Introduction",
    desc: "Every topic begins with a clear explanation of the fundamental concept, ensuring students understand the why before the how.",
  },
  {
    step: "02",
    title: "Guided Practice",
    desc: "Instructors walk through examples, exercises and demonstrations alongside learners to reinforce understanding.",
  },
  {
    step: "03",
    title: "Hands-On Projects",
    desc: "Students apply their knowledge in practical projects that mirror real-world tasks and build a portfolio of work.",
  },
  {
    step: "04",
    title: "Review & Mentorship",
    desc: "Regular feedback sessions and mentor-guided review ensure learners progress confidently and correct any gaps.",
  },
];

export default function TrainingDevelopmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Training & Development"
        title={<>Structured Programs for <span className="text-gradient">Career-Ready Skills</span></>}
        text="KC Technology provides professional training across technology, programming, and career development – combining structured learning with hands-on practice."
        crumbs={[{ label: "Training & Development" }]}
      />

      {/* Overview */}
      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <SectionHeading eyebrow="Our Approach" title="How We Teach" />
              <div className="mt-5 space-y-4 text-muted leading-relaxed">
                {about.overview.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <ul className="mt-6 space-y-2">
                {about.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                    <span className="text-ink">{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl bg-slate-100 aspect-[4/3] shadow-soft">
              <Image
                src="/images/courses/full-stack.webp"
                alt="Students engaged in technical training"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Learning methodology */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Learning Methodology"
              title="A Step-by-Step Learning Process"
              description="Our training programs follow a consistent methodology designed to build genuine, lasting understanding."
              center
            />
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {methodology.map((m) => (
              <RevealItem key={m.step}>
                <div className="relative flex flex-col h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span className="mb-4 text-5xl font-black text-primary/10">{m.step}</span>
                  <h3 className="mb-2 text-lg font-bold text-ink">{m.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{m.desc}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Course grid */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our Courses"
              title="Training Programs Available"
              description="Browse our current training programs across AI, programming, business skills and professional development."
              center
            />
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <RevealItem key={course.slug}>
                <Link
                  href={`/courses/${course.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md hover:-translate-y-0.5"
                >
                  <div className="relative aspect-video overflow-hidden bg-slate-100">
                    <Image
                      src={course.image}
                      alt={course.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="mb-1 font-bold text-ink group-hover:text-primary transition-colors">{course.title}</h3>
                    <p className="flex-1 text-sm text-muted leading-relaxed">{course.short}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {course.focus.slice(0, 2).map((f) => (
                        <li key={f} className="rounded-full bg-primary/8 px-2.5 py-0.5 text-xs text-primary">{f}</li>
                      ))}
                    </ul>
                    <span className="mt-4 text-sm font-semibold text-primary">Learn more →</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our Values" title="Mission &amp; Vision" center />
          </Reveal>
          <div className="mx-auto mt-10 max-w-4xl grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-7">
                <h3 className="mb-3 text-xl font-bold text-primary">Mission</h3>
                <p className="text-muted leading-relaxed">{about.mission}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="mb-3 text-xl font-bold text-ink">Vision</h3>
                <p className="text-muted leading-relaxed">{about.vision}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <Reveal className="container-x text-center">
          <h2 className="text-3xl font-bold text-ink">Ready to Start Learning?</h2>
          <p className="mt-4 mb-8 text-muted max-w-lg mx-auto">
            Contact us to find out about current batch schedules, available programs and how to get started.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/contact#enquiry" arrow>Enquire Now</Button>
            <Button href="/courses" variant="secondary">Browse All Courses</Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
