import Image from "next/image";
import { BookOpen, Microscope, Code2 } from "lucide-react";

/** Layered image composition built from genuine course photos with floating glass badges. */
export function TechCollage() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-xl">
      <div aria-hidden className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-light to-white" />
      <div className="absolute left-0 top-0 h-[72%] w-[68%] overflow-hidden rounded-3xl shadow-soft ring-1 ring-slate-200">
        <Image src="/images/courses/full-stack.webp" alt="Students learning full stack development" fill sizes="(max-width: 1024px) 70vw, 400px" className="object-cover transition duration-700 hover:scale-105" />
      </div>
      <div className="absolute bottom-0 right-0 h-[62%] w-[56%] overflow-hidden rounded-3xl border-[6px] border-white shadow-xl">
        <Image src="/images/courses/ai-data-science.webp" alt="Artificial intelligence and data science" fill sizes="(max-width: 1024px) 60vw, 340px" className="object-cover transition duration-700 hover:scale-105" />
      </div>
      <div className="absolute -left-2 bottom-8 flex animate-float items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-xl ring-1 ring-slate-200 backdrop-blur sm:-left-6">
        <span className="grid size-10 place-items-center rounded-xl bg-primary text-white"><Microscope className="size-5" aria-hidden /></span>
        <span className="text-sm font-semibold text-ink">PhD &amp; Research</span>
      </div>
      <div className="absolute -right-2 top-6 flex animate-float items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-xl ring-1 ring-slate-200 backdrop-blur [animation-delay:-3s] sm:-right-4">
        <span className="grid size-10 place-items-center rounded-xl bg-cyan text-navy"><Code2 className="size-5" aria-hidden /></span>
        <span className="text-sm font-semibold text-ink">IT Projects</span>
      </div>
      <div className="absolute left-[52%] top-[60%] hidden -translate-x-1/2 animate-float items-center gap-2 rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white shadow-xl [animation-delay:-5s] sm:flex">
        <BookOpen className="size-4 text-cyan" aria-hidden /> Career-focused courses
      </div>
    </div>
  );
}
