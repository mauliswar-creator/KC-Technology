import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CourseExplorer } from "@/components/courses/CourseExplorer";
import { Reveal } from "@/components/animations/Reveal";

export function CoursesSection() {
  return (
    <section className="section bg-white">
      <div className="container-x">
        <SectionHeading
          eyebrow="Popular Courses"
          title="Learn With Experts Through Our Courses"
          text="Professional training in AI, Machine Learning, Full Stack Development, and programming – designed for hands-on learning and industry relevance."
        />
        <div className="mt-12">
          <CourseExplorer />
        </div>
        <Reveal className="mt-12 text-center">
          <Button href="/courses" variant="secondary" arrow>Search all courses</Button>
        </Reveal>
      </div>
    </section>
  );
}
