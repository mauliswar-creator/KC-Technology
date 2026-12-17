import { CheckCircle2, ChevronRight } from "lucide-react";
import { about } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export function AboutSection() {
  return (
    <section className="section bg-white">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
        {/* Left text */}
        <Reveal>
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-semibold text-primary">
              About KC Technology
            </div>
            <h2 className="text-3xl font-black leading-tight text-slate-800 sm:text-4xl lg:text-5xl">
              Professional{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #2563eb, #0891b2)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Training &amp; Development
              </span>
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-500">
              {about.overview.slice(0, 2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <ul className="mt-7 space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
                  <span className="text-slate-700">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button href="/about" arrow>Learn About Us</Button>
              <Button href="/contact" variant="secondary">Get in Touch</Button>
            </div>
          </div>
        </Reveal>

        {/* Right approach cards */}
        <RevealGroup className="grid gap-5 sm:grid-cols-2">
          {about.approach.map((item, index) => (
            <RevealItem key={item.title}>
              <div
                className={`flex h-full flex-col rounded-2xl p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                  index === 0
                    ? "bg-gradient-to-br from-primary to-blue-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                <div
                  className={`mb-3 flex size-8 items-center justify-center rounded-full text-xs font-black ${
                    index === 0 ? "bg-white/20 text-white" : "bg-primary/10 text-primary"
                  }`}
                >
                  {index + 1}
                </div>
                <h3
                  className={`mb-2 text-base font-black ${
                    index === 0 ? "text-white" : "text-slate-800"
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`flex-1 text-sm leading-relaxed ${
                    index === 0 ? "text-blue-100" : "text-slate-500"
                  }`}
                >
                  {item.text}
                </p>
                <div
                  className={`mt-4 inline-flex items-center gap-1 text-xs font-semibold ${
                    index === 0 ? "text-cyan-300" : "text-primary"
                  }`}
                >
                  Learn more <ChevronRight className="size-3.5" />
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
