import { Hero } from "@/components/home/Hero";
import { StatisticsSection } from "@/components/home/StatisticsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CoursesSection } from "@/components/home/CoursesSection";
import { MechanicalOverview } from "@/components/home/MechanicalOverview";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Testimonials } from "@/components/home/Testimonials";
import { FAQ } from "@/components/home/FAQ";
import { CTASection } from "@/components/home/CTASection";
import { faqs } from "@/data/content";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatisticsSection />
      <AboutSection />
      <ServicesSection />
      <MechanicalOverview />
      <CoursesSection />
      <WhyChoose />
      <Testimonials />
      <FAQ />
      <CTASection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
