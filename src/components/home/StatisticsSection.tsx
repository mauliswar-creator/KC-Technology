import { courses } from "@/data/courses";
import { blogArticles } from "@/data/blog";
import { groupCompanies } from "@/data/groupCompanies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const stats = [
  { value: courses.length, label: "Training programs", note: "Across AI, programming & professional skills" },
  { value: blogArticles.length, label: "Learning articles", note: "Programming, career & skill development" },
  { value: groupCompanies.length, label: "Group companies", note: "Across multiple sectors" },
  { value: 4, label: "Learning tracks", note: "AI & Data, Development, Programming, Career" },
];

export function StatisticsSection() {
  return (
    <section className="section bg-primary py-16">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="By the Numbers"
            title="KC Technology at a Glance"
            className="text-white [&_.eyebrow]:text-cyan-300 [&_.subtitle]:text-blue-100"
            center
          />
        </Reveal>
        <RevealGroup className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ value, label, note }) => (
            <RevealItem key={label}>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-6 text-center backdrop-blur-sm">
                <p className="text-5xl font-black text-white">{value}+</p>
                <p className="mt-2 font-semibold text-cyan-200">{label}</p>
                <p className="mt-1 text-xs text-blue-200">{note}</p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
