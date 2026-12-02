import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CourseExplorer } from "@/components/courses/CourseExplorer";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta(
  "IT Courses",
  "Professional IT courses in Trichy: Full Stack, AI & Data Science, AI/ML/DL with Python, Cybersecurity, C, C++, Java, Python, .NET & Java frameworks, MS Office + Tally, interview preparation, projects and internships.",
  "/courses",
);

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="IT Courses"
        title={<>Career-focused courses with <span className="text-gradient">hands-on learning.</span></>}
        text="Search and filter our programs. Open any course for details, or send an enquiry for fees, duration and batch timings."
        crumbs={[{ label: "IT Courses" }]}
      >
        <Button href="/apply" arrow>Apply Now</Button>
        <Button href="/contact?subject=IT%20Courses" variant="ghost">Ask about a course</Button>
      </PageHero>
      <section className="section bg-white">
        <div className="container-x">
          <CourseExplorer showSearch />
        </div>
      </section>
      <CTASection title="Not sure which course fits you?" text="Tell us your background and goals – we'll help you choose the right program." />
    </>
  );
}
