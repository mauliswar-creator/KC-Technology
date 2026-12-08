import { Hero } from "@/components/home/Hero";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { GroupsSection } from "@/components/home/GroupsSection";
import { BlogPreview } from "@/components/home/BlogPreview";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <CoursesSection />
      <WhyChoose />
      <GroupsSection />
      <BlogPreview />
      <FAQ />
      <CTASection />
    </>
  );
}
