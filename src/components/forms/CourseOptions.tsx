import { courses } from "@/data/courses";
import { apiPrograms, mechCategories } from "@/data/mechanical";
import { researchServices, itServices } from "@/data/content";

/**
 * Suggestions for the enquiry form's "course" field. Rendered once on the
 * server in the root layout, so the data never ships in the form's JS bundle.
 */
export function CourseOptions() {
  const options = [
    ...courses.map((c) => c.title),
    ...mechCategories.map((c) => c.navLabel),
    ...apiPrograms.map((p) => `${p.code} – ${p.title}`),
    "PMI using XRF",
    "Field Hardness Testing",
    "In-situ Replica Metallography",
    ...researchServices.map((r) => r.title),
    ...itServices.map((s) => s.title),
  ];
  return (
    <datalist id="course-options">
      {[...new Set(options)].map((o) => (
        <option key={o} value={o} />
      ))}
    </datalist>
  );
}
