import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { coreServices } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";

export function ServicesSection() {
  return (
    <section className="section relative overflow-hidden bg-light/60">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="container-x">
        <SectionHeading
          eyebrow="What We Do"
          title="Our Core Services"
          text="Four ways KC Technology helps students, scholars, and businesses move forward."
        />
        <RevealGroup className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {coreServices.map((s, i) => (
            <RevealItem key={s.id}>
              <Link
                href={s.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-soft transition duration-500 hover:-translate-y-2 hover:border-transparent hover:shadow-glow"
              >
                <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-navy via-navy-2 to-primary opacity-0 transition duration-500 group-hover:opacity-100" />
                <div aria-hidden className="grid-bg absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100" />
                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl bg-light text-primary ring-1 ring-primary/10 transition duration-500 group-hover:rotate-6 group-hover:bg-white/10 group-hover:text-cyan group-hover:ring-white/20">
                      <Icon name={s.icon} className="size-7" />
                    </span>
                    <span className="font-display text-5xl font-extrabold text-slate-100 transition group-hover:text-white/10">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 text-2xl font-bold transition group-hover:text-white">{s.title}</h3>
                  <p className="mt-4 flex-1 text-muted transition group-hover:text-slate-300">{s.text}</p>
                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition group-hover:text-cyan">
                    Learn More <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
