import { AlertTriangle, Compass, Eye, Target } from "lucide-react";
import { about, researchFields } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { TechCollage } from "@/components/home/TechCollage";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta(
  "About Us",
  "Learn about KC Technology, Trichy – IT training, research guidance and technology solutions. Our mission, vision, goals and training approach.",
  "/about",
);

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KC Technology"
        title={<>Innovation, research &amp; education – <span className="text-gradient">under one roof.</span></>}
        text={about.intro}
        crumbs={[{ label: "About Us" }]}
      />

      <section className="section overflow-hidden bg-white">
        <div className="container-x grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Organization Overview" title="Who we are" />
            <Reveal delay={0.1} className="mt-6 space-y-4 text-muted">
              {about.overview.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="mt-6 flex flex-wrap gap-2">
              {researchFields.map((f) => (
                <span key={f} className="rounded-full bg-light px-3 py-1 text-sm font-medium text-primary ring-1 ring-primary/10">{f}</span>
              ))}
            </Reveal>
          </div>
          <Reveal>
            <TechCollage />
          </Reveal>
        </div>
      </section>

      <section className="section bg-light/60">
        <div className="container-x">
          <SectionHeading eyebrow="Purpose" title="Mission, Vision & Goals" />
          <RevealGroup className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Target, title: "Mission", text: about.mission },
              { icon: Eye, title: "Vision", text: about.vision },
              { icon: Compass, title: "Goals", text: about.goals },
            ].map(({ icon: I, title, text }) => (
              <RevealItem key={title} className="card card-hover p-8">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-cyan text-white"><I className="size-6" aria-hidden /></span>
                <h3 className="mt-6 text-xl font-bold">Our {title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <SectionHeading eyebrow="Training Approach" title="How we teach and mentor" text="Educational services built around understanding, practice, and professional growth." />
          <RevealGroup className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.approach.map((a, i) => (
              <RevealItem key={a.title} className="card card-hover relative p-7">
                <span className="font-display text-sm font-bold text-primary">STEP 0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{a.title}</h3>
                <p className="mt-2 text-sm text-muted">{a.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mx-auto mt-12 flex max-w-3xl gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900">
            <AlertTriangle className="mt-0.5 size-6 shrink-0" aria-hidden />
            <div>
              <h3 className="font-bold">A word of caution</h3>
              <p className="mt-1 text-sm">{about.caution}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <ServicesSection />
      <WhyChoose />
      <div className="bg-white pt-20 text-center">
        <Button href="/contact" arrow>Talk to our team</Button>
      </div>
      <CTASection />
    </>
  );
}
