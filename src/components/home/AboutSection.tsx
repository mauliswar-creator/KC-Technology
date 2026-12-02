import { CheckCircle2, Compass, Eye, Target } from "lucide-react";
import { about } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { TechCollage } from "./TechCollage";

const pillars = [
  { icon: Target, title: "Our Mission", text: about.mission },
  { icon: Eye, title: "Our Vision", text: about.vision },
  { icon: Compass, title: "Our Goals", text: about.goals },
];

export function AboutSection() {
  return (
    <section id="about" className="section relative overflow-hidden bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <Reveal>
          <TechCollage />
        </Reveal>
        <div>
          <SectionHeading align="left" eyebrow="About Our Organization" title={<>Welcome to <span className="text-primary">KC Technology</span></>} text={about.intro} />
          <RevealGroup className="mt-8 space-y-3">
            {about.highlights.map((h) => (
              <RevealItem key={h} className="flex items-center gap-3 text-ink">
                <CheckCircle2 className="size-5 shrink-0 text-primary" aria-hidden />
                <span className="font-medium">{h}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.2} className="mt-9">
            <Button href="/about" arrow>Know More</Button>
          </Reveal>
        </div>
      </div>

      <RevealGroup className="container-x mt-20 grid gap-6 md:grid-cols-3">
        {pillars.map(({ icon: I, title, text }) => (
          <RevealItem key={title} className="card card-hover group relative overflow-hidden p-8">
            <div aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-light transition-transform duration-500 group-hover:scale-150" />
            <div className="relative">
              <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-cyan text-white shadow-glow">
                <I className="size-6" aria-hidden />
              </span>
              <h3 className="mt-6 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-muted">{text}</p>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
