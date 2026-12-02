import { Quote } from "lucide-react";
import { testimonials } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";

/**
 * Renders genuine testimonials from src/data/content.ts. The section is
 * hidden entirely while that list is empty, so no placeholder or invented
 * reviews are ever shown.
 */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="section bg-light/60">
      <div className="container-x">
        <SectionHeading eyebrow="Feedback" title="What People Say About KC Technology" />
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem key={t.name} className="card card-hover p-8">
              <Quote className="size-8 text-cyan" aria-hidden />
              <blockquote className="mt-4 text-ink">{t.quote}</blockquote>
              <p className="mt-6 font-semibold">{t.name}</p>
              <p className="text-sm text-muted">{t.role}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
