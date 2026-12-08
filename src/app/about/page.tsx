import { Compass, Eye, Target } from "lucide-react";
import { about } from "@/data/content";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { WhyChoose } from "@/components/home/WhyChoose";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta(
  "About Us",
  "Learn about KC Technology, Trichy – professional IT training and skill development. Our mission, vision and learning approach.",
  "/about",
);

const values = [
  { icon: Target, title: "Mission", text: about.mission },
  { icon: Eye, title: "Vision", text: about.vision },
  { icon: Compass, title: "Goals", text: about.goals },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About KC Technology"
        title={<>Professional Training &amp; <span className="text-gradient">Skill Development.</span></>}
        text={about.intro}
        crumbs={[{ label: "About Us" }]}
      />

      {/* Overview */}
      <section className="section overflow-hidden bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <SectionHeading eyebrow="Who We Are" title="About KC Technology" />
              <div className="mt-6 space-y-4 text-muted leading-relaxed">
                {about.overview.map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <p className="mt-6 rounded-2xl border-l-4 border-primary bg-light p-5 text-sm text-ink leading-relaxed">
                {about.caution}
              </p>
            </Reveal>
            <RevealGroup className="grid gap-5">
              {about.approach.map((a) => (
                <RevealItem key={a.title}>
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-md">
                    <h3 className="mb-2 font-bold text-ink capitalize">{a.title}</h3>
                    <p className="text-sm leading-relaxed text-muted">{a.text}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Goals */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Our Foundation" title="Mission, Vision &amp; Goals" center />
          </Reveal>
          <RevealGroup className="mt-12 grid gap-7 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <RevealItem key={title}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:shadow-md">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary text-white">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-ink">{title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <WhyChoose />

      {/* KC Groups relationship */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Part of Something Bigger"
              title="KC Technology &amp; KC Groups"
              description="KC Technology is one of five organisations within KC Groups of Companies – a multi-sector business ecosystem bringing together research, technology, training, electronics, food and social initiatives."
              center
            />
            <div className="mt-8">
              <Button href="/kc-groups" variant="secondary" arrow>Learn About KC Groups</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
