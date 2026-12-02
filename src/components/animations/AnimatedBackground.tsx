import { cn } from "@/lib/utils";

/** Dark navy backdrop with drifting gradient orbs, a masked grid and floating geometric outlines. Pure CSS. */
export function AnimatedBackground({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div
        className="absolute inset-0 animate-gradient bg-[linear-gradient(120deg,#071B3A_0%,#0B2550_35%,#0E3A8A_60%,#071B3A_100%)]"
        style={{ backgroundSize: "300% 300%" }}
      />
      <div className="grid-bg absolute inset-0" />
      <div className="absolute -left-32 top-10 size-[28rem] rounded-full bg-primary/40 blur-[110px]" />
      <div className="absolute -right-24 bottom-0 size-[26rem] rounded-full bg-cyan/25 blur-[120px]" />
      <span className="absolute left-[8%] top-[22%] size-10 animate-float rounded-lg border border-cyan/40" />
      <span className="absolute right-[12%] top-[16%] size-6 animate-float rounded-full border border-electric/60 [animation-delay:-2s]" />
      <span className="absolute bottom-[18%] left-[18%] size-8 rotate-45 animate-float border border-white/20 [animation-delay:-4s]" />
      <span className="absolute bottom-[26%] right-[30%] size-3 animate-float rounded-full bg-cyan/70 [animation-delay:-1s]" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/60 to-transparent" />
    </div>
  );
}
