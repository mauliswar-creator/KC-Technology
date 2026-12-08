import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { CourseExplorer } from "@/components/courses/CourseExplorer";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/home/CTASection";

export const metadata = pageMeta(
  "Courses",
  "Professional IT training courses in Trichy: Full Stack, AI & Data Science, Python, Cybersecurity, C, C++, Java, .NET, MS Office + Tally, interview preparation, projects and internships.",
  "/courses",
);

export default function CoursesPage() {
  return (
    <>
      <PageHero
        eyebrow="IT Courses"
        title={<>Career-focused courses with <span className="text-gradient">hands-on learning.</span></>}
        text="Browse all training programs. Open any course for details, or contact us for fees, duration and batch schedules."
        crumbs={[{ label: "Courses" }]}
      >
        <Button href="/contact#enquiry" arrow>Enquire Now</Button>
        <Button href="/contact?subject=IT%20Courses" variant="ghost">Ask about a course</Button>
      </PageHero>
      <section className="section bg-white">
        <div className="container-x">
          <CourseExplorer showSearch />
        </div>
      </section>
      <CTASection />
    </>
  );
}
