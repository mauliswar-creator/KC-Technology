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
    <section className="bg-white py-24 lg:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Why KC Technology"
            title="What Sets Our Training Apart"
            center
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((item, index) => {
            const Icon = iconMap[item.icon] ?? GraduationCap;
            const isFirst = index === 0;
            return (
              <RevealItem key={item.title}>
                <div
                  className={`flex h-full flex-col rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1.5 ${
                    isFirst
                      ? "bg-blue-700 shadow-lg"
                      : "border border-slate-200 bg-white hover:border-blue-200 hover:shadow-md"
                  }`}
                >
                  <div
                    className={`mb-5 flex size-12 items-center justify-center rounded-xl ${
                      isFirst ? "bg-white/20" : "bg-blue-50"
                    }`}
                  >
                    <Icon className={`size-6 ${isFirst ? "text-white" : "text-blue-700"}`} aria-hidden />
                  </div>
                  <h3 className={`mb-2 text-base font-black ${isFirst ? "text-white" : "text-slate-800"}`}>
                    {item.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${isFirst ? "text-blue-100" : "text-slate-500"}`}>
                    {item.text}
                  </p>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}
