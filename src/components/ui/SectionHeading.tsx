import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, text, align = "center", dark, className }: Props) {
  return (
    <Reveal className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      <p
        className={cn(
          "mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
          dark ? "bg-white/10 text-cyan ring-1 ring-white/15" : "bg-light text-primary ring-1 ring-primary/10",
        )}
      >
        <span className="size-1.5 rounded-full bg-current" aria-hidden />
        {eyebrow}
      </p>
      <h2 className={cn("text-3xl font-bold sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-ink")}>{title}</h2>
      {text && <p className={cn("mt-5 text-base sm:text-lg", dark ? "text-slate-300" : "text-muted")}>{text}</p>}
    </Reveal>
  );
}
