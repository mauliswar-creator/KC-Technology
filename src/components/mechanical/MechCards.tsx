import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { apiDisclaimer, apiPrograms, mechHref, mechImg, trainingSupport, type MechCategory } from "@/data/mechanical";
import { Icon } from "@/components/ui/Icon";
import { RevealGroup, RevealItem } from "@/components/animations/Reveal";

/** Linked card for a Mechanical Engineering category (detail page). */
export function MechCategoryCard({ cat }: { cat: MechCategory }) {
  return (
    <Link
      href={mechHref(cat.slug)}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-mech/40 hover:shadow-[0_18px_40px_-18px_rgb(11_79_69/0.55)]"
    >
      <div className="relative aspect-[16/8] overflow-hidden bg-slate-100">
        <Image src={mechImg(cat.image)} alt={cat.gallery[0]?.alt ?? cat.title} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-700 group-hover:scale-110" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/70 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-4 grid size-10 place-items-center rounded-xl bg-white/90 text-mech shadow transition duration-500 group-hover:rotate-12">
          <Icon name={cat.icon} className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-bold">{cat.navLabel}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{cat.short}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-mech">
          View training details <ArrowUpRight className="size-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function ApiProgramGrid({ withLinks = true }: { withLinks?: boolean }) {
  return (
    <>
      <RevealGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {apiPrograms.map((p) => (
          <RevealItem key={p.code} className="group relative h-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-primary/30">
            <div aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary to-lime transition duration-500 group-hover:scale-x-100" />
            <p className="font-display text-xl font-extrabold text-primary">{p.code}</p>
            <h3 className="mt-1 font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm text-muted">{p.text}</p>
            {withLinks && (
              <Link
                href={`/contact?subject=Mechanical%20Engineering&course=${encodeURIComponent(`${p.code} – ${p.title}`)}#enquiry`}
                className="mt-4 inline-block text-sm font-semibold text-mech hover:underline"
              >
                Enquire
              </Link>
            )}
          </RevealItem>
        ))}
      </RevealGroup>
      <p className="mx-auto mt-6 max-w-3xl text-center text-xs text-muted">{apiDisclaimer}</p>
    </>
  );
}

export function TrainingSupportGrid({ dark }: { dark?: boolean }) {
  return (
    <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {trainingSupport.map((t) => (
        <RevealItem
          key={t.title}
          className={
            dark
              ? "glass group h-full rounded-3xl p-7 transition duration-500 hover:-translate-y-1.5 hover:bg-white/15"
              : "card card-hover group h-full p-7"
          }
        >
          <span className="grid size-13 size-12 place-items-center rounded-2xl bg-gradient-to-br from-mech to-lime text-white transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
            <Icon name={t.icon} className="size-6" />
          </span>
          <h3 className={`mt-5 text-lg font-bold ${dark ? "text-white" : ""}`}>{t.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-slate-300" : "text-muted"}`}>{t.text}</p>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

export function TopicList({ items, columns = 2 }: { items: readonly string[]; columns?: 1 | 2 | 3 }) {
  const cols = columns === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : columns === 2 ? "sm:grid-cols-2" : "";
  return (
    <ul className={`grid gap-3 ${cols}`}>
      {items.map((t) => (
        <li key={t} className="flex items-start gap-3 rounded-xl bg-white p-3.5 text-sm font-medium shadow-sm ring-1 ring-slate-200">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-mech" aria-hidden /> {t}
        </li>
      ))}
    </ul>
  );
}
