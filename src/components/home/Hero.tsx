import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Award, Zap } from "lucide-react";

const highlights = [
  { icon: BookOpen, text: "13+ IT Programs" },
  { icon: Users, text: "Student-Focused" },
  { icon: Award, text: "Career-Oriented" },
  { icon: Zap, text: "Hands-On Learning" },
];

export function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
      style={{
        background: "linear-gradient(135deg, #0a1628 0%, #102A56 35%, #1a3a72 65%, #0f2a5e 100%)",
      }}
    >
      {/* Animated gradient orbs */}
      <div
        aria-hidden
        className="absolute -top-40 -left-40 h-[700px] w-[700px] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, #2563EB 0%, transparent 70%)",
          filter: "blur(80px)",
          animation: "pulse 8s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -right-20 h-[600px] w-[600px] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
          filter: "blur(100px)",
          animation: "pulse 10s ease-in-out infinite 2s",
        }}
      />
      <div
        aria-hidden
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[400px] rounded-full opacity-10"
        style={{
          background: "radial-gradient(circle, #818cf8 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />

      {/* Dot grid pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Diagonal line decoration */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
          backgroundSize: "30px 30px",
        }}
      />

      <div className="container-x relative z-10 py-28 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: text content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm font-medium text-cyan-300 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-cyan-400" />
              </span>
              Part of KC Groups of Companies
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-black leading-[1.1] tracking-tight text-white sm:text-6xl xl:text-7xl">
              Empower Your
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #67e8f9 0%, #a5f3fc 40%, #93c5fd 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Future Career
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="max-w-lg text-lg leading-relaxed text-blue-100/90">
              KC Technology delivers professional IT training and skill development programmes designed
              to transform learners into industry-ready professionals.
            </p>

            {/* Highlight pills */}
            <div className="flex flex-wrap gap-3">
              {highlights.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur-sm"
                >
                  <Icon className="size-3.5 text-cyan-400" aria-hidden />
                  {text}
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Button href="/training-development" variant="light" arrow>
                Explore Programs
              </Button>
              <Button href="/contact" variant="ghost">
                Talk to Us
              </Button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-10 border-t border-white/10 pt-6">
              {[
                { value: "13+", label: "Training Programs" },
                { value: "5+", label: "Skill Areas" },
                { value: "4+", label: "Learning Tracks" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="text-3xl font-black text-cyan-300">{value}</p>
                  <p className="text-sm text-blue-200/80">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual card */}
          <div className="relative hidden lg:flex lg:justify-end">
            <div className="relative w-full max-w-[420px]">
              {/* Glow behind card */}
              <div
                aria-hidden
                className="absolute inset-0 rounded-3xl opacity-40 blur-2xl"
                style={{ background: "linear-gradient(135deg, #2563EB, #06b6d4)" }}
              />

              {/* Main card */}
              <div className="relative rounded-3xl border border-white/15 bg-white/8 p-8 shadow-2xl backdrop-blur-xl">
                <div className="mb-6 flex items-center justify-between">
                  <Logo light className="h-12 w-auto" />
                  <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold text-cyan-300">
                    Training Hub
                  </span>
                </div>

                <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-blue-300/70">
                  Featured Programs
                </p>

                <div className="space-y-2.5">
                  {[
                    { name: "AI & Data Science", badge: "Popular" },
                    { name: "Full Stack Development", badge: null },
                    { name: "Python Programming", badge: null },
                    { name: "Cybersecurity Basics", badge: "New" },
                    { name: "Interview Preparation", badge: null },
                  ].map(({ name, badge }) => (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-3 rounded-xl bg-white/8 px-4 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="size-2 shrink-0 rounded-full bg-cyan-400" />
                        <span className="text-sm text-white/90">{name}</span>
                      </div>
                      {badge && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                            badge === "Popular"
                              ? "bg-amber-400/20 text-amber-300"
                              : "bg-green-400/20 text-green-300"
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <Link
                  href="/courses"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-[#102A56] transition hover:opacity-90"
                  style={{ background: "linear-gradient(90deg, #67e8f9, #38bdf8)" }}
                >
                  View All Courses <ArrowRight className="size-4" />
                </Link>
              </div>

              {/* Floating KC Groups badge */}
              <div className="absolute -top-5 -right-5 rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 text-center shadow-xl backdrop-blur-xl">
                <p className="text-xs text-blue-200">Part of</p>
                <p className="text-sm font-black text-white">KC Groups</p>
                <p className="text-xs text-cyan-300">5 Companies</p>
              </div>

              {/* Floating stat badge */}
              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-5 py-3.5 shadow-xl backdrop-blur-xl">
                <div className="flex size-10 items-center justify-center rounded-full bg-cyan-400/20">
                  <Award className="size-5 text-cyan-300" aria-hidden />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">Career Ready</p>
                  <p className="text-xs text-blue-200">Industry-focused curriculum</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0" aria-hidden>
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 40 C240 80 480 0 720 40 C960 80 1200 0 1440 40 L1440 80 L0 80 Z"
            fill="white"
            fillOpacity="0.04"
          />
          <path
            d="M0 60 C360 20 720 80 1080 40 C1260 20 1380 60 1440 60 L1440 80 L0 80 Z"
            fill="white"
            fillOpacity="0.03"
          />
        </svg>
      </div>
    </section>
  );
}
