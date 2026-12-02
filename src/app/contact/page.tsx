import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { mapsEmbed, mapsLink, site } from "@/data/site";
import { enquirySubjects, type EnquiryInput } from "@/lib/enquiry-schema";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export const metadata = pageMeta(
  "Contact Us",
  "Contact KC Technology, Bikshandarkoil, Trichy. Call +91 9962899770, email kctechkctech@gmail.com, or send an enquiry about courses, PhD research or IT services.",
  "/contact",
);

type Search = { searchParams: Promise<{ subject?: string; course?: string }> };

export default async function ContactPage({ searchParams }: Search) {
  const sp = await searchParams;
  const subject = enquirySubjects.includes(sp.subject as EnquiryInput["subject"]) ? (sp.subject as EnquiryInput["subject"]) : "General Enquiry";
  const course = typeof sp.course === "string" ? sp.course.slice(0, 80) : "";

  const cards = [
    { icon: MapPin, title: "Our Address", links: [{ label: site.address.lines.join(" "), href: mapsLink }], cta: "Tap the address for directions", external: true },
    { icon: Phone, title: "Phone Numbers", links: site.phones, cta: "Tap a number to call" },
    { icon: Mail, title: "Email Address", links: [{ label: site.email, href: site.emailHref }], cta: "Tap to send an email" },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={<>Have any questions? <span className="text-gradient">We&apos;re here to help.</span></>}
        text="Have an enquiry about IT courses, Mechanical Engineering training, PhD guidance or IT services? Fill out the form or reach us directly."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="relative z-10 -mt-12 pb-8">
        <RevealGroup className="container-x grid gap-5 md:grid-cols-3">
          {cards.map(({ icon: I, title, links, cta, external }) => (
            <RevealItem key={title}>
              <div className="card card-hover group flex h-full flex-col p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-glow transition group-hover:scale-110">
                  <I className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-lg font-bold">{title}</h2>
                <div className="mt-2 flex-1 space-y-1 break-words">
                  {links.map((l) => (
                    <a key={l.href} href={l.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="block font-medium text-ink hover:text-secondary">
                      {l.label}
                    </a>
                  ))}
                </div>
                <span className="mt-4 text-sm text-muted">{cta}</span>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </section>

      <section className="section bg-white pt-12">
        <div className="container-x grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal id="enquiry" className="card scroll-mt-28 p-6 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Get in touch</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Send us an enquiry</h2>
            <p className="mt-3 text-muted">
              Questions about courses, PhD assistance, or IT services? We&apos;ll guide you with the right solution for your
              academic and professional growth.
            </p>
            <div className="mt-8">
              <EnquiryForm defaultSubject={subject} defaultCourse={course} />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="relative min-h-80 flex-1 overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-200">
              <iframe
                title="KC Technology location on Google Maps"
                src={mapsEmbed}
                className="absolute inset-0 size-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="rounded-3xl bg-navy p-7 text-white">
              <div className="flex items-center gap-3">
                <Clock className="size-5 text-cyan" aria-hidden />
                <h2 className="font-bold">Prefer to talk?</h2>
              </div>
              <p className="mt-3 text-sm text-slate-300">Call us for quick answers about admissions, courses, and research support.</p>
              <a href={site.phoneHref} className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-navy hover:bg-light">
                {site.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
