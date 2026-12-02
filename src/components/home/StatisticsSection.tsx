import { courses } from "@/data/courses";
import { researchServices } from "@/data/content";
import { apiPrograms, mechCategories } from "@/data/mechanical";
import { Counter } from "./Counter";

/**
 * Only counts that are true by construction (derived from the catalogue
 * itself) are shown. The old site's unverified claims (12.5k students,
 * 95.8% satisfaction, 4263 partners, 20+ years) were removed.
 */
const stats = [
  { value: courses.length, label: "IT courses", note: "From programming to AI and accounts" },
  { value: mechCategories.length, label: "Mechanical training areas", note: "Materials, NDT, welding, corrosion & more" },
  { value: apiPrograms.length, label: "API training programs", note: "571, 577, 580, 588, 579, 510, 570, 653" },
  { value: researchServices.length, label: "Research services", note: "PhD, journals, synopsis & thesis" },
];

export function StatisticsSection() {
  return (
    <section aria-label="KC Technology at a glance" className="relative z-10 -mt-px bg-white py-16">
      <div className="container-x">
        <ul className="grid gap-px overflow-hidden rounded-3xl bg-slate-200 shadow-soft ring-1 ring-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="group bg-white p-8 transition hover:bg-light/60">
              <p className="bg-gradient-to-br from-primary to-secondary bg-clip-text font-display text-5xl font-extrabold text-transparent">
                <Counter to={s.value} />
              </p>
              <p className="mt-3 font-semibold text-ink">{s.label}</p>
              <p className="mt-1 text-sm text-muted">{s.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
