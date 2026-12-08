import { Clock, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { mapsEmbed, mapsLink, site } from "@/data/site";
import { enquirySubjects, type EnquiryInput } from "@/lib/enquiry-schema";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export const metadata = pageMeta(
  "Contact Us",
  "Contact KC Technology, Trichy. Call +91 9962899770, email kctechkctech@gmail.com, or send an enquiry about our training programs.",
  "/contact",
);

type Search = { searchParams: Promise<{ subject?: string; course?: string }> };

export default async function ContactPage({ searchParams }: Search) {
  const sp = await searchParams;
  const subject = enquirySubjects.includes(sp.subject as EnquiryInput["subject"])
    ? (sp.subject as EnquiryInput["subject"])
    : "General Enquiry";
  const course = typeof sp.course === "string" ? sp.course.slice(0, 80) : "";

  const cards = [
    {
      icon: MapPin,
      title: "Our Address",
      links: [{ label: site.address.lines.join(" "), href: mapsLink }],
      hint: "Tap the address for directions",
      external: true,
    },
    {
      icon: Phone,
      title: "Phone Numbers",
      links: site.phones,
      hint: "Tap a number to call",
    },
    {
      icon: Mail,
      title: "Email Address",
      links: [{ label: site.email, href: site.emailHref }],
      hint: "Tap to send an email",
    },
    {
      icon: MessageCircle,
      title: "WhatsApp",
      links: [{ label: "Chat on WhatsApp", href: site.whatsappHref }],
      hint: "Opens WhatsApp with a pre-filled message",
      external: true,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title={<>Have any questions? <span className="text-gradient">We&apos;re here to help.</span></>}
        text="Have an enquiry about IT training, final year projects or our programs? Fill out the form or reach us directly."
        crumbs={[{ label: "Contact Us" }]}
      />

      <section className="relative z-10 -mt-12 pb-8">
        <RevealGroup className="container-x grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: I, title, links, hint, external }) => (
            <RevealItem key={title}>
              <div className="card card-hover group flex h-full flex-col p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-glow transition group-hover:scale-110">
                  <I className="size-6" aria-hidden />
                </span>
                <h2 className="mt-5 text-lg font-bold">{title}</h2>
                <div className="mt-2 flex-1 space-y-1 break-words">
                  {links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="block font-medium text-ink hover:text-secondary"
                    >
                      {l.label}
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-xs text-muted">{hint}</p>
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
              Questions about training programs, courses or how to get started? Fill in the form and we will get back to you.
            </p>
            <div className="mt-8">
              <EnquiryForm defaultSubject={subject} defaultCourse={course} />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="relative min-h-80 flex-1 overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-200">
              <iframe
                src={mapsEmbed}
                title="KC Technology location map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                aria-label="Google Map showing KC Technology office location"
              />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="mb-4 flex items-center gap-3">
                <Clock className="size-5 text-primary" aria-hidden />
                <h3 className="font-bold text-ink">Office Hours</h3>
              </div>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Monday – Saturday</dt>
                  <dd className="font-medium text-ink">9:00 AM – 6:00 PM</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Sunday</dt>
                  <dd className="font-medium text-ink">Closed</dd>
                </div>
              </dl>
              <p className="mt-4 text-xs text-muted">
                Hours are indicative. Contact us directly to confirm current availability.
              </p>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-green-200 bg-green-50 p-5 transition hover:bg-green-100"
            >
              <MessageCircle className="size-8 shrink-0 text-green-600" aria-hidden />
              <div>
                <p className="font-semibold text-green-800">Chat on WhatsApp</p>
                <p className="text-sm text-green-600">
                  Opens WhatsApp with a pre-filled message. You send it when you are ready.
                </p>
              </div>
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
