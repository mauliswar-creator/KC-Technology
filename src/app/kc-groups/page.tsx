import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { groupCompanies, groupIntro } from "@/data/groupCompanies";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";
import {
  FlaskConical, GraduationCap, Cpu, UtensilsCrossed, HeartHandshake, ExternalLink, ArrowRight,
} from "lucide-react";
import Link from "next/link";

export const metadata = pageMeta(
  "KC Groups of Companies",
  "Learn about KC Groups of Companies – a multi-sector business ecosystem bringing together research, technology, training, electronics, food and social initiatives.",
  "/kc-groups",
);

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FlaskConical, GraduationCap, Cpu, UtensilsCrossed, HeartHandshake,
};

export default function KcGroupsPage() {
  return (
    <>
      <PageHero
        eyebrow="KC Groups of Companies"
        title={<>One Group. <span className="text-gradient">Multiple Sectors.</span> A Shared Vision.</>}
        text={groupIntro.body}
        crumbs={[{ label: "KC Groups" }]}
      />

      {/* Group companies */}
      <section className="section bg-white">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Our Companies"
              title="The KC Groups Ecosystem"
              description="Five organisations, each focused on its own sector, united by a shared commitment to development, service and excellence."
              center
            />
          </Reveal>

          <RevealGroup className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {groupCompanies.map((company) => {
              const Icon = iconMap[company.icon] ?? GraduationCap;
              return (
                <RevealItem key={company.id}>
                  <div
                    className={`relative flex h-full flex-col rounded-2xl border p-7 shadow-sm transition hover:shadow-md ${
                      company.current
                        ? "border-primary/30 bg-gradient-to-br from-primary/5 to-blue-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    {company.current && (
                      <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-white shadow">
                        Current Website
                      </span>
                    )}

                    <div
                      className={`mb-5 flex size-14 items-center justify-center rounded-xl ${
                        company.current ? "bg-primary text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <Icon className="size-7" aria-hidden />
                    </div>

                    <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-1">
                      {company.sector}
                    </p>
                    <h3 className="text-xl font-bold text-ink">{company.name}</h3>
                    <p className="mt-1 mb-4 text-sm font-medium text-primary">{company.tagline}</p>
                    <p className="flex-1 text-sm leading-relaxed text-muted">{company.description}</p>

                    <div className="mt-6 pt-5 border-t border-slate-200">
                      {company.configured && company.href ? (
                        company.current ? (
                          <Link
                            href="/"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                          >
                            Visit KC Technology <ArrowRight className="size-4" />
                          </Link>
                        ) : (
                          <a
                            href={company.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                          >
                            Visit Website <ExternalLink className="size-4" />
                          </a>
                        )
                      ) : (
                        <span className="text-sm text-muted italic">Website coming soon</span>
                      )}
                    </div>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
        </div>
      </section>

      {/* Group vision */}
      <section className="section bg-slate-50">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Group Vision"
              title="A Shared Vision Across Sectors"
              description="KC Groups of Companies represents a growing multi-sector business ecosystem, bringing together research, technology, training, electronics, food and social initiatives under a shared vision of development and progress."
              center
            />
          </Reveal>
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-primary/20 bg-white p-8 text-center shadow-sm">
            <p className="text-lg font-medium text-ink leading-relaxed">
              &ldquo;KC Research serves as the backbone supporting the group&apos;s operations, while each organisation focuses on its respective sector and development goals.&rdquo;
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <Reveal className="container-x text-center">
          <h2 className="text-3xl font-bold text-ink">Interested in KC Technology?</h2>
          <p className="mt-4 mb-8 text-muted max-w-lg mx-auto">
            KC Technology is the training and development arm of KC Groups. Explore our programs or get in touch.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/training-development"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white shadow transition hover:bg-secondary"
            >
              Our Training Programs <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm transition hover:bg-primary hover:text-white"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
