import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, Phone } from "lucide-react";
import { getMechCategory, mechCategories, mechHref, mechImg, mechIntro, trainingAreas, type MechCategory } from "@/data/mechanical";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { MechHero } from "@/components/mechanical/MechHero";
import { MechCategoryCard, ApiProgramGrid, TopicList, TrainingSupportGrid } from "@/components/mechanical/MechCards";
import { NdtExplorer } from "@/components/mechanical/NdtExplorer";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata = pageMeta(
  mechIntro.pageTitle,
  "Mechanical engineering training & certification preparation in Trichy: material testing, metallurgy, MTC review, manufacturing, heat treatment, NDT (VT, PT, MT, UT, RT, ET), welding inspection, corrosion, API 571/577/580/588/579/510/570/653, PMI with XRF, field hardness testing, replica metallography and failure analysis.",
  "/mechanical-engineering",
);

/** A brochure section on the landing page, linking to its detail page. */
function CategorySection({ cat, flip, extra }: { cat: MechCategory; flip?: boolean; extra?: React.ReactNode }) {
  return (
    <section id={cat.slug} className="section scroll-mt-20 border-t border-slate-100 bg-white even:bg-[#f3f8f6]">
      <div className="container-x">
        <div className={`grid items-center gap-10 lg:grid-cols-2 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-200">
              <Image src={mechImg(cat.image)} alt={cat.gallery[0]?.alt ?? cat.title} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover transition duration-700 hover:scale-105" />
            </div>
          </Reveal>
          <div>
            <SectionHeading align="left" eyebrow={cat.navLabel} title={cat.title} text={cat.short} />
            <Reveal delay={0.1} className="mt-6">
              <TopicList items={cat.topics} />
            </Reveal>
            <Reveal delay={0.15} className="mt-7 flex flex-wrap gap-3">
              <Link href={mechHref(cat.slug)} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-mech px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-mech-2">
                Full details <ArrowUpRight className="size-4" aria-hidden />
              </Link>
              <Link
                href={`${mechHref(cat.slug)}#enquire`}
                className="inline-flex min-h-11 items-center rounded-full px-5 py-2.5 text-sm font-semibold text-mech ring-1 ring-mech/30 transition hover:bg-mech/5"
              >
                Enquire
              </Link>
            </Reveal>
          </div>
        </div>
        {cat.programs.length > 1 && (
          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cat.programs.map((p) => (
              <RevealItem key={p.title} className="card card-hover h-full p-6">
                <h3 className="font-bold">{p.title}</h3>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
        {extra}
      </div>
    </section>
  );
}

export default function MechanicalEngineeringPage() {
  const c = (slug: string) => getMechCategory(slug)!;
  return (
    <>
      <MechHero
        eyebrow="Mechanical Engineering Department"
        title={<>Mechanical Engineering <span className="text-lime">Training &amp; Certification</span> Programs</>}
        text={mechIntro.heroSubtitle}
        image={mechImg("refinery-inspector")}
        imageAlt="Inspection engineer with a tablet in front of a refinery"
        crumbs={[{ label: "Mechanical Engineering" }]}
      >
        <Button href="#programs" variant="light" arrow>Explore Training Programs</Button>
        <Button href="#enquire" variant="ghost">Enquire Now</Button>
      </MechHero>

      {/* Audience + highlight strip */}
      <section className="relative z-10 bg-white py-12">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold">Who these programs are for</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {mechIntro.audience.map((a) => (
                <li key={a} className="flex items-center gap-3 rounded-xl bg-[#f3f8f6] p-4 font-medium">
                  <CheckCircle2 className="size-5 shrink-0 text-mech" aria-hidden /> {a}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl font-bold">Industry-focused courses</h2>
            <p className="mt-3 text-muted">{mechIntro.overview}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {mechIntro.tags.map((t) => (
                <span key={t} className="rounded-full bg-mech px-4 py-1.5 text-sm font-semibold text-white">{t}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 1: Training program overview */}
      <section id="programs" className="section scroll-mt-20 bg-[#f3f8f6]">
        <div className="container-x">
          <SectionHeading eyebrow="Training Program Overview" title="Our key training areas" text="Ten core areas of mechanical, materials and inspection engineering – each with practical, application-based learning." />
          <RevealGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {trainingAreas.map((a) => (
              <RevealItem key={a.title}>
                <Link href={mechHref(a.href)} className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-mech/40">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={mechImg(a.image)} alt={a.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold">{a.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{a.text}</p>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
          <h3 className="mt-16 text-center text-2xl font-bold">Explore by department area</h3>
          <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {mechCategories.map((cat) => (
              <RevealItem key={cat.slug}><MechCategoryCard cat={cat} /></RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* SECTIONS 2–6 */}
      <CategorySection cat={c("material-testing-metallurgy")} />
      <CategorySection cat={c("manufacturing-heat-treatment")} flip />
      <CategorySection
        cat={c("non-destructive-testing")}
        extra={
          <div className="mt-14">
            <h3 className="mb-6 text-center text-2xl font-bold">The six NDT techniques – tap a method</h3>
            <NdtExplorer />
          </div>
        }
      />
      <CategorySection cat={c("welding-inspection")} flip />
      <CategorySection cat={c("corrosion-engineering")} />

      {/* SECTION 7: API */}
      <section id="api-certification" className="section scroll-mt-20 bg-white">
        <div className="container-x">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr]">
            <Reveal className="relative aspect-[16/9] overflow-hidden rounded-3xl shadow-soft">
              <Image src={mechImg("refinery")} alt="Oil refinery at dusk" fill sizes="(max-width: 1024px) 100vw, 560px" className="object-cover" />
            </Reveal>
            <SectionHeading align="left" eyebrow="API Certification Training" title="American Petroleum Institute (API) Certification Courses" text={c("api-certification").short} />
          </div>
          <div className="mt-12">
            <ApiProgramGrid />
          </div>
          <div className="mt-8 text-center">
            <Button href={mechHref("api-certification")} arrow>API program details</Button>
          </div>
        </div>
      </section>

      {/* SECTIONS 8–10: PMI, hardness, replica */}
      <section id="material-identification-testing" className="section scroll-mt-20 bg-[#f3f8f6]">
        <div className="container-x">
          <SectionHeading eyebrow="Field Material Testing" title="PMI, Field Hardness & Replica Metallography" text="Hands-on techniques for verifying and assessing materials on installed equipment." />
          <RevealGroup className="mt-14 grid gap-6 lg:grid-cols-3">
            {c("material-identification-testing").programs.map((p) => (
              <RevealItem key={p.title} className="card card-hover flex h-full flex-col overflow-hidden">
                {p.image && (
                  <div className="relative aspect-[16/8]">
                    <Image src={mechImg(p.image)} alt={p.title} fill sizes="(max-width: 1024px) 100vw, 400px" className="object-cover" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-muted">{p.text}</p>
                  {p.topics && (
                    <ul className="mt-4 flex-1 space-y-1.5 text-sm">
                      {p.topics.map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-mech" aria-hidden />{t}</li>)}
                    </ul>
                  )}
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <div className="mt-10 text-center">
            <Button href={mechHref("material-identification-testing")} arrow>Material identification details</Button>
          </div>
        </div>
      </section>

      {/* SECTION 11 */}
      <CategorySection cat={c("failure-analysis")} flip />

      {/* Training support */}
      <section className="section relative isolate overflow-hidden bg-[linear-gradient(125deg,#071B3A,#0B4F45)] text-white">
        <div aria-hidden className="grid-bg absolute inset-0" />
        <div className="container-x relative">
          <SectionHeading dark eyebrow="Training Support" title="From learning to certification" text="Support that goes beyond the classroom." />
          <div className="mt-14"><TrainingSupportGrid dark /></div>
          <div className="mt-12 grid gap-4 text-center sm:grid-cols-3">
            {["Industry-Focused Training", "Professional Certification Support", "Career Development"].map((t, i) => (
              <Reveal key={t} delay={i * 0.08} className="flex items-center justify-center gap-3 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
                <Icon name={["Factory", "GraduationCap", "TrendingUp"][i]} className="size-6 text-lime" />
                <span className="font-semibold">{t}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry */}
      <section id="enquire" className="section scroll-mt-20 bg-white">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHeading align="left" eyebrow="Enquire Now" title="Talk to our Mechanical Engineering team" text="Ask about program content, schedules, fees and certification preparation." />
            <Reveal delay={0.1} className="mt-8 space-y-3">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 rounded-xl p-4 ring-1 ring-slate-200 transition hover:ring-mech/40">
                  <Phone className="size-5 text-mech" aria-hidden /> <span className="font-semibold">{p.label}</span>
                </a>
              ))}
              <a href={site.emailHref} className="flex items-center gap-3 rounded-xl p-4 ring-1 ring-slate-200 transition hover:ring-mech/40">
                <Mail className="size-5 text-mech" aria-hidden /> <span className="font-semibold">{site.email}</span>
              </a>
            </Reveal>
          </div>
          <Reveal className="card p-6 sm:p-10">
            <EnquiryForm defaultSubject="Mechanical Engineering" courseLabel="Course or training interest" coursePlaceholder="e.g. API 510, NDT, Welding Inspection" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
