import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { itServices } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta(
  "IT Services & Projects",
  "Website development, software development, college projects, final year projects, embedded projects and mini projects from KC Technology, Trichy.",
  "/it-services",
);

const process = [
  { title: "Discuss", text: "Tell us your idea, requirements, or project topic." },
  { title: "Plan", text: "We outline scope, approach, and technology together." },
  { title: "Build", text: "Development with regular updates and reviews." },
  { title: "Deliver & learn", text: "Hand-over with explanations so you understand the work." },
];

export default function ItServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="IT Services & Projects"
        title={<>From website designing to <span className="text-gradient">software &amp; college projects.</span></>}
        text="KC Technology helps students and businesses build strong digital foundations with practical IT solutions."
        crumbs={[{ label: "IT Services" }]}
      >
        <Button href="/contact?subject=IT%20Services" arrow>Discuss your project</Button>
        <Button href="#services" variant="ghost">See services</Button>
      </PageHero>

      <section id="services" className="section scroll-mt-20 bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="What we build" title="IT services for students & businesses" />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {itServices.map((s) => (
              <RevealItem key={s.id}>
                <div id={s.id} className="group relative h-full scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition duration-500 hover:-translate-y-1.5 hover:shadow-glow">
                  <div aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-cyan transition duration-500 group-hover:scale-x-100" />
                  <span className="grid size-14 place-items-center rounded-2xl bg-light text-primary transition duration-500 group-hover:bg-primary group-hover:text-white">
                    <Icon name={s.icon} className="size-7" />
                  </span>
                  <h2 className="mt-6 text-xl font-bold">{s.title}</h2>
                  <p className="mt-3 text-muted">{s.text}</p>
                  <Link
                    href={`/contact?subject=IT%20Services&course=${encodeURIComponent(s.title)}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    Enquire <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </Link>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-light/60">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="A clear, collaborative process" />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-4">
            <div aria-hidden className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-primary/0 via-primary/40 to-primary/0 md:block" />
            {process.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1} className="relative text-center">
                <li className="list-none">
                  <span className="relative mx-auto grid size-14 place-items-center rounded-full bg-white font-display text-lg font-bold text-primary shadow-soft ring-1 ring-primary/20">{i + 1}</span>
                  <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted">
            For academic projects we provide mentorship and guidance – the goal is for students to understand and present
            their own work.
          </p>
        </div>
      </section>

      <CTASection title="Have a project in mind?" text="Tell us about your website, software, or academic project and we'll get back to you." />
    </>
  );
}
