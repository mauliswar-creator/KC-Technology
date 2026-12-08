import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

export function CTASection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#102A56] via-[#1a3a72] to-[#2563EB] py-24">
      <div
        aria-hidden
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />
      <div aria-hidden className="absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-blue-400/20 blur-[80px]" />
      <div aria-hidden className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-cyan-400/20 blur-[80px]" />

      <Reveal className="container-x relative z-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-300">
          Start Today
        </p>
        <h2 className="mb-6 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
          Start Your Learning Journey with KC Technology.
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-lg text-blue-100">
          Explore our training programs, speak to our team, and take the first step toward building a stronger, more capable career.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/contact#enquiry" variant="light" arrow>Enquire Now</Button>
          <Button href="/contact" variant="ghost">Contact Us</Button>
        </div>
      </Reveal>
    </section>
  );
}
