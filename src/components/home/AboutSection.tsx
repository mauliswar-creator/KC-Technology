import { CheckCircle2 } from "lucide-react";
import { about } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export function AboutSection() {
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div>
            <SectionHeading eyebrow="About KC Technology" title="Professional Training &amp; Development" />
            <div className="mt-6 space-y-4 text-muted leading-relaxed">
              {about.overview.slice(0, 2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span className="text-ink">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about" arrow>Learn About Us</Button>
              <Button href="/contact" variant="secondary">Get in Touch</Button>
            </div>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {about.approach.map((item) => (
            <RevealItem key={item.title}>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:shadow-md hover:-translate-y-0.5">
                <h3 className="mb-2 text-base font-bold text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted">{item.text}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
