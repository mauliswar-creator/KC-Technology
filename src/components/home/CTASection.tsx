import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";
import { Phone, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section
      className="relative overflow-hidden py-24"
      style={{ background: "linear-gradient(135deg,#0d1f4e 0%,#1e3a8a 50%,#1e40af 100%)" }}
    >
      {/* Grid overlay */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Glow blobs */}
      <div
        aria-hidden
        className="absolute -top-20 left-1/4 h-72 w-72 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle,#60a5fa,transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-20 right-1/4 h-72 w-72 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle,#93c5fd,transparent 70%)", filter: "blur(60px)" }}
      />

      <Reveal className="container-x relative z-10 text-center">
        <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-blue-300/10 px-5 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-200">
          Start Today
        </span>
        <h2 className="mb-5 text-3xl font-black text-white sm:text-4xl lg:text-5xl">
          Start Your Learning Journey with KC Technology.
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-blue-100/80">
          Explore our training programmes, speak to our team, and take the first step toward a stronger, more capable career.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/contact#enquiry" variant="light" arrow>Enquire Now</Button>
          <Button href="/contact" variant="ghost">Contact Us</Button>
        </div>

        {/* Quick contact */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-blue-200">
          <a href="tel:+919962899770" className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <Phone className="size-4" aria-hidden />
            +91 99628 99770
          </a>
          <a href="mailto:kctechkctech@gmail.com" className="inline-flex items-center gap-2 hover:text-white transition-colors">
            <Mail className="size-4" aria-hidden />
            kctechkctech@gmail.com
          </a>
        </div>
      </Reveal>
    </section>
  );
}
