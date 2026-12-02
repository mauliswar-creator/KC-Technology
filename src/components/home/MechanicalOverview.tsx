import Image from "next/image";
import { mechImg, mechIntro } from "@/data/mechanical";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const mosaic = [
  { image: "material-testing", label: "Material testing laboratory" },
  { image: "cnc-machining", label: "Manufacturing & machining" },
  { image: "welding", label: "Welding inspection" },
  { image: "ndt-ultrasonic", label: "NDT equipment" },
  { image: "refinery", label: "Industrial refinery" },
  { image: "replica-metallography", label: "Metallurgy & material testing" },
];

/** Homepage introduction to the Mechanical Engineering department. */
export function MechanicalOverview() {
  return (
    <section className="section relative overflow-hidden bg-[#f3f8f6]">
      <div aria-hidden className="absolute -right-40 top-20 size-[30rem] rounded-full bg-lime/15 blur-[120px]" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <Reveal>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-mech px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
              <span className="size-1.5 rounded-full bg-lime" aria-hidden /> New Department
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl">
              Mechanical Engineering <span className="text-mech">Training &amp; Certification</span>
            </h2>
            <p className="mt-4 text-lg font-semibold text-primary">{mechIntro.subtitle}</p>
            <p className="mt-4 text-muted">{mechIntro.overview}</p>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2">
            {mechIntro.highlights.map((h) => (
              <RevealItem key={h.title} className="group flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:ring-mech/40">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-mech text-lime transition duration-500 group-hover:rotate-12">
                  <Icon name={h.icon} className="size-5" />
                </span>
                <span className="font-semibold">{h.title}</span>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal delay={0.2} className="mt-9">
            <Button href="/mechanical-engineering" arrow>Explore Mechanical Engineering</Button>
          </Reveal>
        </div>
        <RevealGroup className="grid grid-cols-2 gap-3 sm:grid-cols-3" stagger={0.06}>
          {mosaic.map((m) => (
            <RevealItem key={m.image}>
              <figure className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft ring-1 ring-slate-200">
                <Image src={mechImg(m.image)} alt={m.label} fill sizes="(max-width: 640px) 50vw, 240px" className="object-cover transition duration-700 group-hover:scale-110" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071B3A]/85 to-transparent p-3 text-xs font-semibold text-white">
                  {m.label}
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
