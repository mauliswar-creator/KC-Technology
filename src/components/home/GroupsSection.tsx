import Link from "next/link";
import {
  FlaskConical,
  GraduationCap,
  Cpu,
  UtensilsCrossed,
  HeartHandshake,
  ArrowRight,
  ExternalLink,
  ChevronRight,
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

const colorMap: Record<string, { bg: string; border: string; icon: string; badge: string; badgeText: string }> = {
  "kc-research": {
    bg: "from-violet-900/60 to-violet-800/40",
    border: "border-violet-500/30",
    icon: "bg-violet-500/20 text-violet-300",
    badge: "bg-violet-500/20 text-violet-200",
    badgeText: "Research & Innovation",
  },
  "kc-technology": {
    bg: "from-blue-900/80 to-cyan-900/60",
    border: "border-cyan-400/40",
    icon: "bg-cyan-400/20 text-cyan-300",
    badge: "bg-cyan-400/20 text-cyan-200",
    badgeText: "Training & Education",
  },
  "kc-techtronics": {
    bg: "from-emerald-900/60 to-teal-800/40",
    border: "border-emerald-500/30",
    icon: "bg-emerald-500/20 text-emerald-300",
    badge: "bg-emerald-500/20 text-emerald-200",
    badgeText: "Electronics & Tech",
  },
  "kc-foods": {
    bg: "from-orange-900/60 to-amber-800/40",
    border: "border-orange-500/30",
    icon: "bg-orange-500/20 text-orange-300",
    badge: "bg-orange-500/20 text-orange-200",
    badgeText: "Food & Nutrition",
  },
  "kc-viswambara-trust": {
    bg: "from-rose-900/60 to-pink-800/40",
    border: "border-rose-500/30",
    icon: "bg-rose-500/20 text-rose-300",
    badge: "bg-rose-500/20 text-rose-200",
    badgeText: "Trust & Social",
  },
};

export function GroupsSection() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        background: "linear-gradient(160deg, #0a1628 0%, #0f1e3d 50%, #111827 100%)",
      }}
    >
      {/* Background accents */}
      <div
        aria-hidden
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.4), transparent)" }}
      />
      <div
        aria-hidden
        className="absolute -top-32 left-1/4 h-96 w-96 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #4f46e5, transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        aria-hidden
        className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #0891b2, transparent 70%)", filter: "blur(80px)" }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="container-x relative z-10">
        {/* Section header */}
        <Reveal>
          <div className="text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-5 py-2 text-sm font-medium text-indigo-300">
              <span className="size-1.5 rounded-full bg-indigo-400" />
              Our Parent Group
            </div>
            <h2 className="text-4xl font-black text-white sm:text-5xl">
              {groupIntro.heading}
            </h2>
            <p className="mt-3 text-lg font-medium text-indigo-300">{groupIntro.subheading}</p>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-400">
              {groupIntro.body}
            </p>
          </div>
        </Reveal>

        {/* Company cards */}
        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {groupCompanies.map((company) => {
            const Icon = iconMap[company.icon] ?? GraduationCap;
            const colors = colorMap[company.id] ?? colorMap["kc-technology"];
            const isCurrent = company.current;

            return (
              <RevealItem key={company.id}>
                <div
                  className={`group relative flex h-full flex-col rounded-2xl border bg-gradient-to-br p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl ${colors.bg} ${colors.border}`}
                >
                  {/* Current site badge */}
                  {isCurrent && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-1 text-xs font-bold text-white shadow-lg">
                      You Are Here ✦
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className={`mb-5 flex size-13 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${colors.icon}`}
                    style={{ width: "52px", height: "52px" }}
                  >
                    <Icon className="size-6" aria-hidden />
                  </div>

                  {/* Sector badge */}
                  <span className={`mb-2 inline-block self-start rounded-full px-2.5 py-0.5 text-xs font-semibold ${colors.badge}`}>
                    {colors.badgeText}
                  </span>

                  <h3 className="text-base font-black text-white">{company.name}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">{company.tagline}</p>
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-slate-400">
                    {company.description}
                  </p>

                  {/* Link */}
                  <div className="mt-5 border-t border-white/10 pt-4">
                    {company.configured && company.href ? (
                      isCurrent ? (
                        <Link
                          href="/"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                        >
                          Visit Website <ChevronRight className="size-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={company.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-white transition-colors"
                        >
                          Explore More <ExternalLink className="size-3" />
                        </a>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <span className="size-1.5 rounded-full bg-slate-500" />
                        Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </RevealItem>
            );
          })}
        </RevealGroup>

        {/* Footer CTA */}
        <Reveal delay={0.3} className="mt-12 text-center">
          <Link
            href="/kc-groups"
            className="inline-flex items-center gap-2.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-7 py-3.5 text-sm font-semibold text-indigo-300 backdrop-blur-sm transition hover:bg-indigo-500/20 hover:text-white"
          >
            Discover the Full KC Groups Story
            <ArrowRight className="size-4" />
          </Link>
        </Reveal>
      </div>

      {/* Bottom separator */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.3), transparent)" }}
      />
    </section>
  );
}
