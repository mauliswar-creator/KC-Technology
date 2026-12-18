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
    sub: "AI, full stack, programming & more",
    icon: BookOpen,
  },
  {
    value: blogArticles.length,
    suffix: "+",
    label: "Learning Articles",
    sub: "Programming, career & skill guides",
    icon: FileText,
  },
  {
    value: groupCompanies.length,
    suffix: "",
    label: "Group Companies",
    sub: "Across multiple sectors",
    icon: Building2,
  },
  {
    value: 4,
    suffix: "+",
    label: "Learning Tracks",
    sub: "AI, Development, Programming, Career",
    icon: Layers,
  },
];

export function StatisticsSection() {
  return (
    <section
      className="py-20"
      style={{ background: "linear-gradient(135deg,#1e3a8a 0%,#1d4ed8 50%,#1e40af 100%)" }}
    >
      <div className="container-x">
        <Reveal>
          <div className="mb-12 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-300/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-200">
              By the Numbers
            </span>
            <h2 className="mt-3 text-3xl font-black text-white sm:text-4xl">KC Technology at a Glance</h2>
          </div>
        </Reveal>

        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, suffix, label, sub, icon: Icon }) => (
            <RevealItem key={label}>
              <div className="flex flex-col items-center rounded-2xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white/15">
                <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-white/15">
                  <Icon className="size-7 text-blue-200" aria-hidden />
                </div>
                <p className="text-5xl font-black text-white">
                  {value}{suffix}
                </p>
                <p className="mt-2 text-base font-bold text-blue-100">{label}</p>
                <p className="mt-1 text-xs leading-relaxed text-blue-200/70">{sub}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
