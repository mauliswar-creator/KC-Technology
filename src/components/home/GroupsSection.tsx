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

type Palette = {
  glow: string;
  borderColor: string;
  iconGrad: string;
  pillBg: string;
  pillText: string;
  hoverClass: string;
};

const palette: Record<string, Palette> = {
  "kc-research": {
    glow: "rgba(139,92,246,0.3)",
    borderColor: "rgba(139,92,246,0.3)",
    iconGrad: "linear-gradient(135deg,#7c3aed,#a855f7)",
    pillBg: "rgba(139,92,246,0.15)",
    pillText: "#c4b5fd",
    hoverClass: "group-hover:shadow-[0_8px_40px_rgba(139,92,246,0.35)]",
  },
  "kc-technology": {
    glow: "rgba(6,182,212,0.3)",
    borderColor: "rgba(6,182,212,0.5)",
    iconGrad: "linear-gradient(135deg,#0891b2,#06b6d4)",
    pillBg: "rgba(6,182,212,0.15)",
    pillText: "#67e8f9",
    hoverClass: "group-hover:shadow-[0_8px_40px_rgba(6,182,212,0.4)]",
  },
  "kc-techtronics": {
    glow: "rgba(16,185,129,0.3)",
    borderColor: "rgba(16,185,129,0.3)",
    iconGrad: "linear-gradient(135deg,#059669,#10b981)",
    pillBg: "rgba(16,185,129,0.15)",
    pillText: "#6ee7b7",
    hoverClass: "group-hover:shadow-[0_8px_40px_rgba(16,185,129,0.35)]",
  },
  "kc-foods": {
    glow: "rgba(245,158,11,0.3)",
    borderColor: "rgba(245,158,11,0.3)",
    iconGrad: "linear-gradient(135deg,#d97706,#f59e0b)",
    pillBg: "rgba(245,158,11,0.15)",
    pillText: "#fcd34d",
    hoverClass: "group-hover:shadow-[0_8px_40px_rgba(245,158,11,0.35)]",
  },
  "kc-viswambara-trust": {
    glow: "rgba(236,72,153,0.3)",
    borderColor: "rgba(236,72,153,0.3)",
    iconGrad: "linear-gradient(135deg,#db2777,#ec4899)",
    pillBg: "rgba(236,72,153,0.15)",
    pillText: "#f9a8d4",
    hoverClass: "group-hover:shadow-[0_8px_40px_rgba(236,72,153,0.35)]",
  },
};

export function GroupsSection() {
  return (
    <section
      className="relative overflow-hidden py-24 lg:py-32"
      style={{ background: "linear-gradient(180deg,#06091a 0%,#0b0f2a 60%,#06091a 100%)" }}
    >
      {/* Star-field dots */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px,rgba(255,255,255,0.18) 1px,transparent 0)",
          backgroundSize: "48px 48px",
        }}
      />
      {/* Ambient glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full"
        style={{ background: "radial-gradient(circle,rgba(99,102,241,0.18) 0%,transparent 70%)", filter: "blur(60px)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full"
        style={{ background: "radial-gradient(circle,rgba(6,182,212,0.15) 0%,transparent 70%)", filter: "blur(60px)" }}
      />

      <div className="container-x relative z-10">
        {/* Header */}
        <Reveal>
          <div className="mb-16 text-center">
            <span
              className="mb-5 inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs font-bold uppercase tracking-widest"
              style={{
                background: "rgba(99,102,241,0.12)",
                border: "1px solid rgba(99,102,241,0.3)",
                color: "#a5b4fc",
              }}
            >
              <span className="size-1.5 rounded-full bg-indigo-400" />
              Our Parent Group
            </span>

            <h2
              className="mt-4 text-4xl font-black sm:text-5xl"
              style={{
                background: "linear-gradient(135deg,#ffffff 0%,#c7d2fe 50%,#a5f3fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {groupIntro.heading}
            </h2>

            <p className="mt-3 text-base font-semibold" style={{ color: "#818cf8" }}>
              {groupIntro.subheading}
            </p>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed" style={{ color: "#64748b" }}>
              {groupIntro.body}
            </p>
          </div>
        </Reveal>

        {/* Cards */}
        <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {groupCompanies.map((company) => {
            const Icon = iconMap[company.icon] ?? GraduationCap;
            const p = palette[company.id] ?? palette["kc-technology"];
            const isCurrent = company.current;

            return (
              <RevealItem key={company.id}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 ${p.hoverClass}`}
                  style={{
                    background:
                      "linear-gradient(145deg,rgba(255,255,255,0.055) 0%,rgba(255,255,255,0.02) 100%)",
                    border: `1px solid ${p.borderColor}`,
                  }}
                >
                  {/* Current-site shimmer top bar */}
                  {isCurrent && (
                    <div
                      className="absolute inset-x-0 top-0 h-0.5"
                      style={{
                        background: "linear-gradient(90deg,transparent,#06b6d4,transparent)",
                      }}
                    />
                  )}

                  {/* You Are Here badge */}
                  {isCurrent && (
                    <div
                      className="absolute -top-px right-4 rounded-b-lg px-3 py-1 text-xs font-bold text-white shadow"
                      style={{ background: "linear-gradient(135deg,#0891b2,#06b6d4)" }}
                    >
                      You Are Here ✦
                    </div>
                  )}

                  {/* Icon */}
                  <div
                    className="mb-5 flex size-12 items-center justify-center rounded-xl shadow-lg transition-transform duration-300 group-hover:scale-110"
                    style={{ background: p.iconGrad }}
                  >
                    <Icon className="size-6 text-white" aria-hidden />
                  </div>

                  {/* Sector pill */}
                  <span
                    className="mb-3 inline-block self-start rounded-full px-2.5 py-0.5 text-xs font-bold tracking-wide"
                    style={{ background: p.pillBg, color: p.pillText }}
                  >
                    {company.sector}
                  </span>

                  {/* Name */}
                  <h3 className="text-base font-black text-white">{company.name}</h3>
                  {/* Tagline */}
                  <p className="mt-0.5 text-xs font-semibold" style={{ color: p.pillText }}>
                    {company.tagline}
                  </p>

                  {/* Short description */}
                  <p className="mt-3 flex-1 text-xs leading-relaxed" style={{ color: "#64748b" }}>
                    {company.description}
                  </p>

                  {/* Link */}
                  <div
                    className="mt-5 border-t pt-4"
                    style={{ borderColor: "rgba(255,255,255,0.07)" }}
                  >
                    {company.configured && company.href ? (
                      isCurrent ? (
                        <Link
                          href="/"
                          className="inline-flex items-center gap-1.5 text-xs font-bold transition-opacity hover:opacity-70"
                          style={{ color: p.pillText }}
                        >
                          Visit Website <ArrowRight className="size-3.5" />
                        </Link>
                      ) : (
                        <a
                          href={company.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold transition-opacity hover:opacity-70"
                          style={{ color: p.pillText }}
                        >
                          Explore <ExternalLink className="size-3" />
                        </a>
                      )
                    ) : (
                      <span
                        className="inline-flex items-center gap-1.5 text-xs"
                        style={{ color: "#334155" }}
                      >
                        <span
                          className="size-1.5 rounded-full"
                          style={{ background: p.borderColor }}
                        />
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
        <Reveal delay={0.3} className="mt-14 text-center">
          <Link
            href="/kc-groups"
            className="group inline-flex items-center gap-3 rounded-full px-8 py-4 text-sm font-bold text-white transition-all duration-300 hover:scale-105"
            style={{
              background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(6,182,212,0.2))",
              border: "1px solid rgba(99,102,241,0.4)",
              backdropFilter: "blur(12px)",
            }}
          >
            Discover the Full KC Groups Story
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
