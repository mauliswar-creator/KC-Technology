import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AnimatedBackground } from "@/components/animations/AnimatedBackground";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  crumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, text, crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <AnimatedBackground />
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
            <li>
              <Link href="/" className="hover:text-white">Home</Link>
            </li>
            {crumbs.map((c) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" aria-hidden />
                {c.href ? (
                  <Link href={c.href} className="hover:text-white">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-cyan">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="hero-in max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-cyan">{eyebrow}</p>
          <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="mt-6 max-w-2xl text-lg text-slate-300">{text}</p>}
          {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </section>
  );
}
