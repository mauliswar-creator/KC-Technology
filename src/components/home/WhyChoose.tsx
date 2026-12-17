import { GraduationCap, Briefcase, Wrench, Users } from "lucide-react";
import { whyChoose } from "@/data/content";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GraduationCap,
  Briefcase,
  Wrench,
  Users,
};

const accentColors = [
  { ring: "ring-blue-200", iconBg: "bg-blue-50", iconColor: "text-blue-600", dot: "bg-blue-500" },
  { ring: "ring-violet-200", iconBg: "bg-violet-50", iconColor: "text-violet-600", dot: "bg-violet-500" },
  { ring: "ring-emerald-200", iconBg: "bg-emerald-50", iconColor: "text-emerald-600", dot: "bg-emerald-500" },
  { ring: "ring-orange-200", iconBg: "bg-orange-50", iconColor: "text-orange-600", dot: "bg-orange-500" },
];

export function WhyChoose() {
  return (
    <section className="section bg-slate-50">
      <div className="container-x">
        <Reveal>
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-semibold text-primary">
              Why KC Technology
            </div>
            <h2 className="text-3xl font-black text-slate-800 sm:text-4xl">
              What Sets Our Training Apart
            </h2>
          </div>
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => {
            const Icon = iconMap[item.icon] ?? GraduationCap;
            const colors = accentColors[index % accentColors.length];
            return (
              <RevealItem key={item.title}>
                <div className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg">
                  {/* Top accent dot */}
                  <div className={`absolute top-5 right-5 size-2 rounded-full ${colors.dot}`} />

                  {/* Icon */}
                  <div
                    className={`mb-5 flex size-14 items-center justify-center rounded-2xl ring-4 ${colors.ring} ${colors.iconBg} ${colors.iconColor} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="size-7" aria-hidden />
                  </div>

                  <h3 className="mb-2.5 text-base font-black text-slate-800">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-500">{item.text}</p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
