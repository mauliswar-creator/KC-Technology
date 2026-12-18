import Link from "next/link";
import {
  FlaskConical,
  GraduationCap,
  Cpu,
  UtensilsCrossed,
  HeartHandshake,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { groupCompanies, groupIntro } from "@/data/groupCompanies";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FlaskConical,
  GraduationCap,
  Cpu,
  UtensilsCrossed,
  HeartHandshake,
};

// Blue-only palette — different shades of blue for each company
const shades: Record<string, { iconBg: string; accentText: string; borderHover: string }> = {
  "kc-research":        { iconBg: "#1d4ed8", accentText: "#1d4ed8", borderHover: "#bfdbfe" },
  "kc-technology":      { iconBg: "#1e40af", accentText: "#1e40af", borderHover: "#93c5fd" },
  "kc-techtronics":     { iconBg: "#2563eb", accentText: "#2563eb", borderHover: "#bfdbfe" },
  "kc-foods":           { iconBg: "#1e3a8a", accentText: "#1e3a8a", borderHover: "#93c5fd" },
  "kc-viswambara-trust":{ iconBg: "#1d4ed8", accentText: "#1d4ed8", borderHover: "#bfdbfe" },
};

export function GroupsSection() {
  return (
    <section className="bg-[#f8fafc] py-24 lg:py-28">
      <div className="container-x">
        {/* Header */}
        <Reveal>
          <div className="mb-14 text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-5 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
              <span className="size-1.5 rounded-full bg-blue-500" />
              Our Parent Group
            </span>
            <h2 className="mt-4 text-4xl font-black text-slate-900 sm:text-5xl">
              {groupIntro.heading}
            </h2>
            <p className="mt-2 text-base font-semibold text-blue-600">{groupIntro.subheading}</p>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-500">
              {groupIntro.body}
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {groupCompanies.map((company) => {
            const Icon = iconMap[company.icon] ?? GraduationCap;
            const s = shades[company.id] ?? shades["kc-technology"];
            const isCurrent = company.current;

            return (
              <RevealItem key={company.id}>
                <div
                  className={`group relative flex h-full flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                    isCurrent
                      ? "border-blue-300 ring-1 ring-blue-200"
                      : "border-slate-200 hover:border-blue-200"
                  }`}
                >
                  {/* Current-site top bar */}
                  {isCurrent && (
                    <div
                      className="absolute inset-x-0 top-0 h-1 rounded-t-2xl"
                      style={{ background: "linear-gradient(90deg,#1d4ed8,#60a5fa)" }}
                    />
                  )}

                  {/* You Are Here badge */}
                  {isCurrent && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-blue-700 px-3 py-0.5 text-xs font-bold text-white shadow">
                      You Are Here
                    </span>
                  )}

                  {/* Icon */}
                  <div
                    className="mb-5 flex size-12 items-center justify-center rounded-xl shadow-sm transition-transform duration-300 group-hover:scale-110"
                    style={{ background: s.iconBg }}
                  >
                    <Icon className="size-6 text-white" aria-hidden />
                  </div>

                  {/* Sector */}
                  <span className="mb-2 inline-block self-start rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-600">
                    {company.sector}
                  </span>

                  <h3 className="text-base font-black text-slate-800">{company.name}</h3>
                  <p className="mt-0.5 text-xs font-semibold" style={{ color: s.accentText }}>
                    {company.tagline}
                  </p>

                  <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-500">
                    {company.description}
                  </p>

                  {/* Link */}
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    {company.configured && company.href ? (
                      isCurrent ? (
                        <Link
                          href="/"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors"
                        >
                          Visit Website <ArrowRight className="size-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={company.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 hover:text-blue-800 transition-colors"
                        >
                          Explore <ExternalLink className="size-3" />
                        </a>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <span className="size-1.5 rounded-full bg-slate-300" />
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* CTA */}
        <Reveal delay={0.3} className="mt-12 text-center">
          <Link
            href="/kc-groups"
            className="group inline-flex items-center gap-2.5 rounded-full border border-blue-200 bg-white px-7 py-3.5 text-sm font-bold text-blue-700 shadow-sm transition-all duration-300 hover:bg-blue-700 hover:text-white hover:shadow-md"
          >
            Discover the Full KC Groups Story
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
