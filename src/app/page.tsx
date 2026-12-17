import { Hero } from "@/components/home/Hero";
import { GroupsSection } from "@/components/home/GroupsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { BlogPreview } from "@/components/home/BlogPreview";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <GroupsSection />
      <AboutSection />
      <StatisticsSection />
      <ServicesSection />
      <CoursesSection />
      <WhyChoose />
      <BlogPreview />
      <FAQ />
      <CTASection />
    </>
  );
}
