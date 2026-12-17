import { courses } from "@/data/courses";
import { blogArticles } from "@/data/blog";
import { groupCompanies } from "@/data/groupCompanies";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { BookOpen, FileText, Building2, Layers } from "lucide-react";

const stats = [
  {
    value: courses.length,
    suffix: "+",
    label: "Training Programs",
    sub: "Across AI, programming & professional skills",
    icon: BookOpen,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    value: blogArticles.length,
    suffix: "+",
    label: "Learning Articles",
    sub: "Programming, career & skill development",
    icon: FileText,
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    value: groupCompanies.length,
    suffix: "",
    label: "Group Companies",
    sub: "Across multiple sectors under KC Groups",
    icon: Building2,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    value: 4,
    suffix: "+",
    label: "Learning Tracks",
    sub: "AI & Data, Development, Programming, Career",
    icon: Layers,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
];

export function StatisticsSection() {
  return (
    <section
      className="relative overflow-hidden py-20"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
      }}
    >
      {/* Glow accents */}
      <div
        aria-hidden
        className="absolute -top-20 left-1/4 h-80 w-80 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #4f46e5, transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-20 right-1/4 h-80 w-80 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #0891b2, transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="container-x relative z-10">
        <Reveal>
          <div className="mb-14 text-center">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
              By the Numbers
            </div>
            <h2 className="text-3xl font-black text-white sm:text-4xl">KC Technology at a Glance</h2>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, suffix, label, sub, icon: Icon, color, bg }) => (
            <RevealItem key={label}>
              <div className="group relative flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/8">
                {/* Icon */}
                <div className={`mb-5 flex size-14 items-center justify-center rounded-2xl ${bg}`}>
                  <Icon className={`size-7 ${color}`} aria-hidden />
                </div>

                {/* Value */}
                <p className={`text-5xl font-black ${color}`}>
                  {value}{suffix}
                </p>

                {/* Label */}
                <p className="mt-2 text-base font-bold text-white">{label}</p>

                {/* Sub */}
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{sub}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
