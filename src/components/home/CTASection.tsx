import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/animations/Reveal";

export function CTASection({
  title = "Let's Build Your Future Together.",
  text = "Get expert guidance in website development, college projects, PhD assistance, and professional IT courses.",
}: { title?: string; text?: string }) {
  return (
    <section className="bg-white pb-24 pt-4">
      <div className="container-x">
        <Reveal className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy via-navy-2 to-primary px-6 py-16 text-center text-white shadow-glow sm:px-12 sm:py-20">
          <div aria-hidden className="grid-bg absolute inset-0" />
          <div aria-hidden className="absolute -left-20 -top-20 size-72 animate-spin-slow rounded-full border border-dashed border-cyan/30" />
          <div aria-hidden className="absolute -bottom-24 -right-10 size-80 rounded-full bg-cyan/25 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-slate-300">{text}</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href="/apply" variant="light" arrow>Get Started</Button>
              <Button href="/contact" variant="ghost">Contact Our Team</Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
