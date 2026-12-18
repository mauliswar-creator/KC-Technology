import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const stats = [
  { value: "13+", label: "Training Programs" },
  { value: "5+", label: "Skill Areas" },
  { value: "4+", label: "Learning Tracks" },
];

const courses = [
  { name: "AI & Data Science", hot: true },
  { name: "Full Stack Development", hot: false },
  { name: "Python Programming", hot: false },
  { name: "Cybersecurity", hot: false },
  { name: "Interview Preparation", hot: false },
];

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero"
      style={{ background: "linear-gradient(160deg,#0d1f4e 0%,#1e3a8a 50%,#1e40af 100%)" }}
    >
      {/* Subtle grid */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Soft blue glow top-left */}
      <div
        aria-hidden
        className="absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full opacity-25"
        style={{ background: "radial-gradient(circle,#60a5fa,transparent 70%)", filter: "blur(80px)" }}
      />
      {/* Soft blue glow bottom-right */}
      <div
        aria-hidden
        className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle,#93c5fd,transparent 70%)", filter: "blur(80px)" }}
      />

      <div className="container-x relative z-10 py-28 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

          {/* ── Left ── */}
          <div>
            {/* Badge */}
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-blue-300/30 bg-blue-300/10 px-5 py-2 text-sm font-medium text-blue-200 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-300 opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-blue-300" />
              </span>
              Part of KC Groups of Companies
            </div>

            {/* Headline */}
            <h1 className="text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
              Build Your
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg,#93c5fd 0%,#bfdbfe 60%,#dbeafe 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Dream Career
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-blue-100/85">
              KC Technology offers structured IT training and professional skill development
              programmes designed to transform learners into industry-ready professionals.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/training-development" variant="light" arrow>
                Explore Programs
              </Button>
              <Button href="/contact" variant="ghost">
                Contact Us
              </Button>
            </div>

            {/* Stats */}
            <div className="mt-10 flex flex-wrap gap-10 border-t border-white/10 pt-8">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-black text-white">{value}</p>
                  <p className="mt-0.5 text-sm text-blue-200/75">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: course card ── */}
          <div className="relative hidden lg:flex lg:justify-center">
            <div className="relative w-full max-w-[400px]">
              {/* Glow */}
              <div
                aria-hidden
                className="absolute inset-6 rounded-3xl opacity-30 blur-2xl"
                style={{ background: "linear-gradient(135deg,#3b82f6,#60a5fa)" }}
              />

              {/* Card */}
              <div
                className="relative rounded-3xl p-7 shadow-2xl"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  backdropFilter: "blur(16px)",
                }}
              >
                <div className="mb-5 flex items-center justify-between">
                  <Logo light className="h-11 w-auto" />
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                    style={{ background: "rgba(59,130,246,0.4)" }}
                  >
                    Training Hub
                  </span>
                </div>

                <p className="mb-4 text-xs font-bold uppercase tracking-widest text-blue-300/60">
                  Featured Programs
                </p>

                <div className="space-y-2">
                  {courses.map(({ name, hot }) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-xl px-4 py-2.5"
                      style={{ background: "rgba(255,255,255,0.07)" }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="size-1.5 shrink-0 rounded-full bg-blue-300" />
                        <span className="text-sm text-white/90">{name}</span>
                      </div>
                      {hot && (
                        <span
                          className="rounded-full px-2 py-0.5 text-xs font-bold"
                          style={{ background: "rgba(59,130,246,0.3)", color: "#93c5fd" }}
                        >
                          Popular
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <Link
                  href="/courses"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white transition-opacity hover:opacity-90"
                  style={{ background: "linear-gradient(90deg,#2563eb,#3b82f6)" }}
                >
                  View All Courses <ArrowRight className="size-4" />
                </Link>
              </div>

              {/* Floating badge */}
              <div
                className="absolute -top-4 -right-4 rounded-2xl px-5 py-3 text-center shadow-xl"
                style={{
                  background: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.14)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <p className="text-xs text-blue-200">Part of</p>
                <p className="text-sm font-black text-white">KC Groups</p>
                <p className="text-xs text-blue-300">5 Companies</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-blue-200/50">
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="size-4 animate-bounce" />
      </div>

      {/* White transition at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-20" aria-hidden
        style={{ background: "linear-gradient(to bottom,transparent,#f8fafc)" }}
      />
    </section>
  );
}
