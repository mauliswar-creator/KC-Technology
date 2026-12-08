import Link from "next/link";
import { FlaskConical, GraduationCap, Cpu, UtensilsCrossed, HeartHandshake, ExternalLink, ArrowRight } from "lucide-react";
import { groupCompanies, groupIntro } from "@/data/groupCompanies";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FlaskConical,
  GraduationCap,
  Cpu,
  UtensilsCrossed,
  HeartHandshake,
};

export function GroupsSection() {
  return (
    <section className="section bg-slate-50">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Our Parent Group"
            title={groupIntro.heading}
            subtitle={groupIntro.subheading}
            description={groupIntro.body}
            center
          />
        </Reveal>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {groupCompanies.map((company) => {
            const Icon = iconMap[company.icon] ?? GraduationCap;
            const isCurrentSite = company.current;

            return (
              <RevealItem key={company.id}>
                <div
                  className={`relative flex h-full flex-col rounded-2xl border p-6 shadow-sm transition hover:shadow-md ${
                    isCurrentSite
                      ? "border-primary/30 bg-gradient-to-br from-primary/5 to-blue-50"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  {isCurrentSite && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-white shadow">
                      Current Website
                    </span>
                  )}

                  <div
                    className={`mb-4 flex size-12 items-center justify-center rounded-xl ${
                      isCurrentSite
                        ? "bg-primary text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <Icon className="size-6" aria-hidden />
                  </div>

                  <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                    {company.sector}
                  </p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{company.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {company.description}
                  </p>

                  <div className="mt-5">
                    {company.configured && company.href ? (
                      isCurrentSite ? (
                        <Link
                          href="/"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        >
                          Visit Website <ArrowRight className="size-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={company.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                        >
                          Explore More <ExternalLink className="size-3.5" />
                        </a>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        <Reveal delay={0.3} className="mt-10 text-center">
          <Link
            href="/kc-groups"
            className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm transition hover:bg-primary hover:text-white"
          >
            Learn More About KC Groups <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
