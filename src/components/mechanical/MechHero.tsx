import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  image: string;
  imageAlt: string;
  crumbs: { label: string; href?: string }[];
  children?: React.ReactNode;
};

/** Hero for the Mechanical Engineering department: deep teal/brand gradient, animated blueprint grid and an industrial photo. */
export function MechHero({ eyebrow, title, text, image, imageAlt, crumbs, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(125deg,#071B3A_0%,#0B3B44_45%,#0B4F45_75%,#21166F_100%)] pb-16 pt-32 text-white sm:pb-20 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <svg className="mech-gear absolute -right-16 -top-16 size-72 text-white/[0.06]" viewBox="0 0 100 100" fill="currentColor">
          <path d="M50 30a20 20 0 1 0 0 40 20 20 0 0 0 0-40Zm0 30a10 10 0 1 1 0-20 10 10 0 0 1 0 20ZM46 2h8l2 12 7 3 10-7 6 6-7 10 3 7 12 2v8l-12 2-3 7 7 10-6 6-10-7-7 3-2 12h-8l-2-12-7-3-10 7-6-6 7-10-3-7-12-2v-8l12-2 3-7-7-10 6-6 10 7 7-3 2-12Z" />
        </svg>
        <div className="absolute -left-24 bottom-0 size-96 rounded-full bg-lime/15 blur-[110px]" />
        <div className="absolute right-1/3 top-10 size-80 rounded-full bg-secondary/30 blur-[120px]" />
      </div>
      <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-300">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3.5" aria-hidden />
                  {c.href ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-lime">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          <div className="hero-in">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-lime">{eyebrow}</p>
            <h1 className="text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">{title}</h1>
            {text && <p className="mt-6 max-w-2xl text-lg text-slate-200">{text}</p>}
            {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
        <div className="hero-in relative" style={{ animationDelay: "0.15s" }}>
          <div className="img-reveal relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/15">
            <Image src={image} alt={imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 480px" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/50 to-transparent" />
          </div>
          <div aria-hidden className="absolute -bottom-4 -left-4 -z-10 size-full rounded-3xl border border-lime/40" />
        </div>
      </div>
    </section>
  );
}
