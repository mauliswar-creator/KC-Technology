import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ light, className }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)} aria-label={`${site.name} – Home`}>
      <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200/70">
        <Image src="/images/brand/kc-logo.webp" alt="KC Technology logo" width={44} height={44} className="size-11" priority />
      </span>
      <span className="leading-tight">
        <span className={cn("block whitespace-nowrap font-display text-lg font-extrabold tracking-tight", light ? "text-white" : "text-primary")}>
          KC <span className={light ? "text-cyan" : "text-secondary"}>Technology</span>
        </span>
        <span className={cn("hidden max-w-[15rem] text-[10.5px] font-medium leading-snug sm:block", light ? "text-slate-300" : "text-muted")}>
          {site.tagline}
        </span>
      </span>
    </Link>
  );
}
