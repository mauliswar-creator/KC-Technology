import { BookOpen, Code2, Cog, Microscope } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";
import { HeroVisual } from "@/components/three/HeroVisual";

const words = ["Empowering", "Your", "Future", "Through"];
const accent = ["Technology,", "Innovation", "&", "Education."];

const pills = [
  { icon: BookOpen, label: "IT Courses" },
  { icon: Cog, label: "Mechanical Engineering" },
  { icon: Microscope, label: "PhD & Research" },
  { icon: Code2, label: "IT Services & Projects" },
];

/**
 * Server-rendered hero. Entrance animations are pure CSS (`hero-in`), so the
 * headline is painted from the HTML without waiting for JavaScript; only the
 * 3D visual is a client component, and it loads lazily.
 */
export function Hero() {
  const d = (i: number) => ({ animationDelay: `${0.1 + i * 0.06}s` });
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-16 pt-32 text-white lg:pt-28">
      <AnimatedBackground />
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="hero-in glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-cyan sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-70" />
              <span className="relative inline-flex size-2 rounded-full bg-cyan" />
            </span>
            KC Technology — Empowering Ideas, Building Technology, Advancing Research
          </p>

          <h1 className="text-[2.5rem] font-extrabold leading-[1.05] sm:text-6xl xl:text-7xl">
            {words.map((w, i) => (
              <span key={w} style={d(i)} className="hero-word mr-[0.25em] inline-block">{w}</span>
            ))}
            <br className="hidden sm:block" />
            {accent.map((w, i) => (
              <span key={w} style={d(i + words.length)} className="hero-word text-gradient mr-[0.25em] inline-block">{w}</span>
            ))}
          </h1>

          <p style={{ animationDelay: "0.6s" }} className="hero-in mt-6 max-w-xl text-base text-slate-300 sm:text-lg">
            Discover professional courses, mechanical engineering training, advanced research assistance, and innovative
            IT solutions designed to transform your skills and ideas into real-world success.
          </p>

          <div style={{ animationDelay: "0.7s" }} className="hero-in mt-9 flex flex-wrap gap-3">
            <Button href="/courses" arrow>Explore Courses</Button>
            <Button href="/it-services" variant="light">Explore Our Services</Button>
            <Button href="/contact" variant="ghost">Contact Us</Button>
          </div>

          <ul style={{ animationDelay: "0.85s" }} className="hero-in mt-12 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-300">
            {pills.map(({ icon: I, label }) => (
              <li key={label} className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-lg bg-white/10 ring-1 ring-white/15">
                  <I className="size-4 text-cyan" aria-hidden />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div style={{ animationDelay: "0.3s" }} className="hero-in relative mx-auto aspect-square w-full max-w-[34rem]">
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-secondary/30 blur-3xl" />
          <HeroVisual />
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-slate-400 hover:text-white sm:flex"
      >
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/30 pt-1.5">
          <span className="size-1 animate-bounce rounded-full bg-cyan" />
        </span>
      </a>
    </section>
  );
}
