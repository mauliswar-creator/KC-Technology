import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import Link from "next/link";

export function Hero() {
  return (
    <section
      className="relative min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-[#102A56] via-[#1a3a72] to-[#2563EB]"
      aria-label="Hero"
    >
      {/* Background dot pattern */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />
      <div aria-hidden className="absolute -top-32 -left-32 h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-[120px]" />
      <div aria-hidden className="absolute -bottom-32 -right-16 h-[400px] w-[400px] rounded-full bg-cyan-400/15 blur-[100px]" />

      <div className="container-x relative z-10 py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left: text */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-sm">
              <span className="size-2 rounded-full bg-cyan-400 animate-pulse" />
              KC Technology – Training &amp; Development
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl xl:text-6xl">
              Empowering Skills.{" "}
              <span className="text-cyan-300">Building Knowledge.</span>{" "}
              Advancing Careers.
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-blue-100">
              KC Technology provides professional training, technical education and skill development through
              structured learning programs designed to support students, graduates and aspiring professionals.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button href="/training-development" variant="light" arrow>
                Explore Our Programs
              </Button>
              <Button href="/contact" variant="ghost">
                Contact Us
              </Button>
            </div>

            <div className="flex flex-wrap gap-8 pt-4 border-t border-white/10">
              {[
                { label: "Training Programs", value: "13+" },
                { label: "Skill Areas", value: "5+" },
                { label: "Learning Tracks", value: "4+" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p className="text-3xl font-bold text-cyan-300">{value}</p>
                  <p className="text-sm text-blue-200">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: visual course card */}
          <div className="relative hidden lg:block">
            <div className="relative mx-auto max-w-md">
              <div className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-2xl backdrop-blur-md">
                <div className="mb-6 flex items-center justify-center">
                  <Logo light className="h-16 w-auto" />
                </div>
                <div className="space-y-3">
                  {[
                    "AI & Data Science",
                    "Full Stack Development",
                    "Python Programming",
                    "Cybersecurity",
                    "Interview Preparation",
                  ].map((course) => (
                    <div
                      key={course}
                      className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm text-white"
                    >
                      <span className="size-2 rounded-full bg-cyan-400 shrink-0" />
                      {course}
                    </div>
                  ))}
                </div>
                <Link
                  href="/courses"
                  className="mt-6 block w-full rounded-xl bg-cyan-400 py-3 text-center text-sm font-semibold text-[#102A56] transition hover:bg-cyan-300"
                >
                  View All Courses →
                </Link>
              </div>

              <div className="absolute -top-4 -right-4 rounded-2xl border border-white/20 bg-white/15 px-4 py-3 text-center shadow-lg backdrop-blur-md">
                <p className="text-xs text-blue-200">Part of</p>
                <p className="text-sm font-bold text-white">KC Groups</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
