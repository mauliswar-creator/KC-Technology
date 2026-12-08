import { courses } from "@/data/courses";

/** Server-rendered datalist for the course/program autocomplete field. */
export function CourseOptions() {
  const options = courses.map((c) => c.title);
  return (
    <datalist id="course-options">
      {options.map((o) => (
        <option key={o} value={o} />
      ))}
    </datalist>
  );
}
