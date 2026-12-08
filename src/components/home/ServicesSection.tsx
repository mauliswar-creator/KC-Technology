import Link from "next/link";
import { BrainCircuit, Code2, Terminal, Target } from "lucide-react";
import { trainingAreas } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  BrainCircuit,
  Code2,
  Terminal,
  Target,
};

export function ServicesSection() {
  return (
    <section className="section bg-slate-50">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Training & Development"
            title="What We Teach"
            description="Structured programs across technology, programming, and professional skills designed for real-world career success."
            center
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainingAreas.map((area) => {
            const Icon = iconMap[area.icon] ?? Code2;
            return (
              <RevealItem key={area.id}>
                <Link
                  href={area.href}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md hover:border-primary/30"
                >
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-ink">{area.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted">{area.text}</p>
                  <span className="mt-4 text-sm font-semibold text-primary group-hover:underline">
                    Explore →
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
