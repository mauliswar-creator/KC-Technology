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

const gradients = [
  "from-blue-600 to-cyan-500",
  "from-violet-600 to-purple-500",
  "from-emerald-600 to-teal-500",
  "from-orange-500 to-amber-500",
];

export function ServicesSection() {
  return (
    <section className="section bg-white">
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
          {trainingAreas.map((area, index) => {
            const Icon = iconMap[area.icon] ?? Code2;
            const grad = gradients[index % gradients.length];
            return (
              <RevealItem key={area.id}>
                <Link
                  href={area.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  {/* Top gradient bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${grad}`} />

                  <div className="flex flex-1 flex-col p-7">
                    {/* Icon with gradient bg */}
                    <div
                      className={`mb-6 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${grad} shadow-lg`}
                    >
                      <Icon className="size-7 text-white" aria-hidden />
                    </div>

                    <h3 className="mb-3 text-lg font-black text-slate-800">{area.title}</h3>
                    <p className="flex-1 text-sm leading-relaxed text-slate-500">{area.text}</p>

                    <div className="mt-6 flex items-center gap-1.5 text-sm font-bold text-primary transition-all group-hover:gap-3">
                      Explore <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div
                    className={`absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-5 bg-gradient-to-br ${grad}`}
                  />
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
