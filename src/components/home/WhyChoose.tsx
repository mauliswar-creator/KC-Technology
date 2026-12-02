import { whyChoose } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";

export function WhyChoose() {
  return (
    <section className="section relative isolate overflow-hidden text-white">
      <AnimatedBackground />
      <div className="container-x relative">
        <SectionHeading
          dark
          eyebrow="Why Choose Us"
          title="Transform Your Life Through an Educational Career"
          text="We believe in empowering students and professionals with knowledge that makes a difference. Our programs help you achieve your academic, professional, and personal goals."
        />
        <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChoose.map((w) => (
            <RevealItem key={w.title} className="glass group relative overflow-hidden rounded-3xl p-7 transition duration-500 hover:-translate-y-2 hover:bg-white/15">
              <div aria-hidden className="absolute -bottom-16 -right-16 size-40 rounded-full bg-cyan/20 blur-2xl transition duration-500 group-hover:bg-cyan/40" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-electric to-cyan text-navy transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
                <Icon name={w.icon} className="size-7" />
              </span>
              <h3 className="relative mt-6 text-lg font-bold">{w.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-slate-300">{w.text}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
