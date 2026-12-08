import { GraduationCap, Briefcase, Wrench, Users } from "lucide-react";
import { whyChoose } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Briefcase,
  Wrench,
  Users,
};

export function WhyChoose() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Why KC Technology"
            title="What Sets Our Training Apart"
            center
          />
        </Reveal>

        <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item) => {
            const Icon = iconMap[item.icon] ?? GraduationCap;
            return (
              <RevealItem key={item.title}>
                <div className="card card-hover flex flex-col items-start rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary text-white shadow-glow">
                    <Icon className="size-6" aria-hidden />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
