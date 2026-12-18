import { CheckCircle2 } from "lucide-react";
import { about } from "@/data/content";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/animations/Reveal";

export function AboutSection() {
  return (
    <section className="bg-white py-24 lg:py-28">
      <div className="container-x grid gap-16 lg:grid-cols-2 lg:items-center">
        {/* Left */}
        <Reveal>
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-blue-700">
              About KC Technology
            </span>
            <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
              Professional{" "}
              <span className="text-blue-700">Training &amp; Development</span>
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-slate-500">
              {about.overview.slice(0, 2).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <ul className="mt-6 space-y-3">
              {about.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-blue-600" aria-hidden />
                  <span className="text-slate-700">{h}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about" arrow>Learn About Us</Button>
              <Button href="/contact" variant="secondary">Get in Touch</Button>
            </div>
          </div>
        </Reveal>

        {/* Right: approach cards */}
        <RevealGroup className="grid gap-4 sm:grid-cols-2">
          {about.approach.map((item, index) => (
            <RevealItem key={item.title}>
              <div
                className={`flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 ${
                  index === 0
                    ? "bg-blue-700 text-white shadow-lg"
                    : "border border-slate-200 bg-slate-50 hover:border-blue-200 hover:bg-blue-50"
                }`}
              >
                <div
                  className={`mb-3 flex size-8 items-center justify-center rounded-full text-xs font-black ${
                    index === 0 ? "bg-white/20 text-white" : "bg-blue-100 text-blue-700"
                  }`}
                >
                  {index + 1}
                </div>
                <h3 className={`mb-2 text-sm font-black ${index === 0 ? "text-white" : "text-slate-800"}`}>
                  {item.title}
                </h3>
                <p className={`flex-1 text-sm leading-relaxed ${index === 0 ? "text-blue-100" : "text-slate-500"}`}>
                  {item.text}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
