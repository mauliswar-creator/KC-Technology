import Link from "next/link";
import { BrainCircuit, Code2, Terminal, Target, ArrowRight } from "lucide-react";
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
    <section className="bg-[#f8fafc] py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Training & Development"
            title="What We Teach"
            description="Structured programmes across technology, programming, and professional skills — built for real-world career readiness."
            center
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainingAreas.map((area) => {
            const Icon = iconMap[area.icon] ?? Code2;
            return (
              <RevealItem key={area.id}>
                <Link
                  href={area.href}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-lg"
                >
                  <div className="mb-5 flex size-13 items-center justify-center rounded-xl bg-blue-700 shadow-md transition-transform duration-300 group-hover:scale-105"
                    style={{ width: "52px", height: "52px" }}>
                    <Icon className="size-6 text-white" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-base font-black text-slate-800">{area.title}</h3>
                  <p className="flex-1 text-sm leading-relaxed text-slate-500">{area.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 transition-all duration-200 group-hover:gap-2.5">
                    Explore <ArrowRight className="size-4" />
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
