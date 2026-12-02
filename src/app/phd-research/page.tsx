import Link from "next/link";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { researchFields, researchServices } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta(
  "PhD & Research Assistance",
  "PhD assistance, journal writing, synopsis & thesis writing guidance and journal paper publication support for research scholars in Trichy.",
  "/phd-research",
);

const steps = ["Topic selection", "Synopsis", "Research & data analysis", "Thesis writing", "Editing & referencing", "Journal paper preparation"];

export default function PhdResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="PhD & Research"
        title={<>Shape your career with <span className="text-gradient">PhD &amp; research guidance.</span></>}
        text="Our team of technical writers and professionals helps scholars conceptualise, develop, organise, and complete research – from topic selection to final submission."
        crumbs={[{ label: "PhD & Research" }]}
      >
        <Button href="/contact?subject=PhD%20Research" arrow>Enquire Now</Button>
        <Button href="#services" variant="ghost">View research services</Button>
      </PageHero>

      <section id="services" className="section scroll-mt-20 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Research Services" title="Support at every stage of your research" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {researchServices.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06} id={s.id} className="card card-hover group scroll-mt-28 p-8">
                <div className="flex items-start gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-primary to-cyan text-white shadow-glow transition duration-500 group-hover:rotate-6">
                    <Icon name={s.icon} className="size-7" />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold">{s.title}</h2>
                    <p className="mt-3 text-muted">{s.text}</p>
                  </div>
                </div>
                <ul className="mt-6 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="size-4 shrink-0 text-primary" aria-hidden /> {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?subject=PhD%20Research&course=${encodeURIComponent(s.title)}`}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-light px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
                >
                  Enquire about {s.title}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-navy text-white">
        <div className="container-x">
          <SectionHeading dark eyebrow="Research Journey" title="From idea initiation to final submission" />
          <RevealGroup className="relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {steps.map((s, i) => (
              <RevealItem key={s} className="glass relative rounded-2xl p-5 text-center">
                <span className="mx-auto grid size-10 place-items-center rounded-full bg-gradient-to-br from-electric to-cyan font-bold text-navy">{i + 1}</span>
                <p className="mt-4 text-sm font-semibold">{s}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-14 text-center">
            <p className="text-slate-300">We support scholars across</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {researchFields.map((f) => (
                <span key={f} className="rounded-full bg-white/10 px-4 py-1.5 text-sm ring-1 ring-white/15">{f}</span>
              ))}
              <span className="rounded-full bg-white/10 px-4 py-1.5 text-sm ring-1 ring-white/15">and more</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mx-auto flex max-w-3xl gap-5 rounded-3xl border border-slate-200 bg-light/60 p-8">
            <ShieldCheck className="size-8 shrink-0 text-primary" aria-hidden />
            <div>
              <h2 className="text-xl font-bold">Academic integrity</h2>
              <p className="mt-2 text-muted">
                We provide guidance and mentorship, not ready-to-submit papers. Journal acceptance is decided by each
                journal&apos;s editors and reviewers, so we do not guarantee publication or research outcomes – we help
                you prepare original, well-structured work and choose suitable journals.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection title="Start your research journey with us." text="Share your research area and stage – we'll explain how we can help." />
    </>
  );
}
