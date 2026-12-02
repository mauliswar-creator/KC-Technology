import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CheckCircle2, Mail, Phone } from "lucide-react";
import { getMechCategory, mechCategories, mechHref, mechImg } from "@/data/mechanical";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { MechHero } from "@/components/mechanical/MechHero";
import { ApiProgramGrid, MechCategoryCard, TopicList } from "@/components/mechanical/MechCards";
import { NdtExplorer } from "@/components/mechanical/NdtExplorer";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return mechCategories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const cat = getMechCategory((await params).slug);
  if (!cat) return {};
  return pageMeta(`${cat.navLabel} Training`, `${cat.short} Mechanical Engineering training at KC Technology, Trichy.`, mechHref(cat.slug));
}

export default async function MechCategoryPage({ params }: Params) {
  const cat = getMechCategory((await params).slug);
  if (!cat) notFound();
  const related = cat.related.map((s) => getMechCategory(s)).filter((c): c is NonNullable<typeof c> => !!c);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: cat.title,
    description: cat.short,
    provider: { "@type": "Organization", name: site.name, sameAs: site.url },
  };

  return (
    <>
      <MechHero
        eyebrow="Mechanical Engineering"
        title={cat.title}
        text={cat.short}
        image={mechImg(cat.image)}
        imageAlt={cat.gallery[0]?.alt ?? cat.title}
        crumbs={[{ label: "Mechanical Engineering", href: "/mechanical-engineering" }, { label: cat.navLabel }]}
      >
        <Button href="#enquire" variant="light" arrow>Enquire about this training</Button>
        <Button href="#topics" variant="ghost">Training topics</Button>
      </MechHero>

      <section className="section bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <h2 className="text-3xl font-bold">Introduction</h2>
            <p className="mt-4 text-lg text-ink">{cat.intro}</p>
            {cat.explanation.map((p) => <p key={p.slice(0, 24)} className="mt-4 text-muted">{p}</p>)}
          </Reveal>
          <RevealGroup className="grid grid-cols-2 gap-3 self-start">
            {cat.gallery.map((g, i) => (
              <RevealItem key={g.image + i} className={i === 0 ? "col-span-2" : ""}>
                <div className={`relative overflow-hidden rounded-2xl ring-1 ring-slate-200 ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}>
                  <Image src={mechImg(g.image)} alt={g.alt} fill sizes="(max-width: 1024px) 100vw, 480px" className="object-cover transition duration-700 hover:scale-105" />
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {cat.slug === "api-certification" ? (
        <section className="section bg-[#f3f8f6]">
          <div className="container-x">
            <h2 className="mb-10 text-center text-3xl font-bold">API training programs</h2>
            <ApiProgramGrid />
          </div>
        </section>
      ) : (
        <section className="section bg-[#f3f8f6]">
          <div className="container-x">
            <h2 className="text-center text-3xl font-bold">Training programs</h2>
            <div className={`mt-10 grid gap-6 ${cat.programs.length > 1 ? "md:grid-cols-2" : "mx-auto max-w-3xl"}`}>
              {cat.programs.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.05} className="card card-hover flex h-full flex-col overflow-hidden">
                  {p.image && cat.programs.length > 1 && (
                    <div className="relative aspect-[16/7]">
                      <Image src={mechImg(p.image)} alt={p.title} fill sizes="(max-width: 768px) 100vw, 600px" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="mt-2 text-muted">{p.text}</p>
                    {p.topics && (
                      <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                        {p.topics.map((t) => <li key={t} className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-mech" aria-hidden />{t}</li>)}
                      </ul>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {cat.slug === "non-destructive-testing" && (
        <section className="section bg-white">
          <div className="container-x">
            <h2 className="mb-10 text-center text-3xl font-bold">VT, PT, MT, UT, RT and ET explained</h2>
            <NdtExplorer />
          </div>
        </section>
      )}

      <section id="topics" className="section scroll-mt-20 bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-2xl font-bold">Training topics</h2>
            <div className="mt-6"><TopicList items={cat.topics} /></div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-2xl font-bold">Practical applications</h2>
            <div className="mt-6"><TopicList items={cat.applications} columns={1} /></div>
          </Reveal>
        </div>
      </section>

      <section id="enquire" className="section scroll-mt-20 bg-[#f3f8f6]">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 className="text-3xl font-bold">Enquire about {cat.navLabel}</h2>
            <p className="mt-3 text-muted">Ask about content, schedules, fees and certification preparation. We reply by phone or email.</p>
            <div className="mt-6 space-y-3 text-sm">
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 font-semibold hover:text-mech"><Phone className="size-4 text-mech" aria-hidden /> {p.label}</a>
              ))}
              <a href={site.emailHref} className="flex items-center gap-3 font-semibold hover:text-mech"><Mail className="size-4 text-mech" aria-hidden /> {site.email}</a>
            </div>
          </div>
          <div className="card p-6 sm:p-8">
            <EnquiryForm defaultSubject="Mechanical Engineering" defaultCourse={cat.navLabel} courseLabel="Course or training interest" />
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container-x">
          <h2 className="text-3xl font-bold">Related training</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <li key={r.slug}><MechCategoryCard cat={r} /></li>)}
          </ul>
          <div className="mt-10">
            <Button href="/mechanical-engineering" variant="secondary" arrow>All Mechanical Engineering programs</Button>
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
