import { cn } from "@/lib/utils";
import { Reveal } from "@/components/animations/Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  /** Body text below the title. Alias: description. */
  text?: string;
  description?: string;
  /** Short subtitle shown below the title, before the description text. */
  subtitle?: string;
  /** Center-align the heading block. Shorthand for align="center". */
  center?: boolean;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionHeading({ eyebrow, title, text, description, subtitle, center, align, dark, className }: Props) {
  const bodyText = text ?? description;
  const isCentered = center || align === "center" || (!align && !center ? true : false);

  return (
    <Reveal className={cn("max-w-3xl", isCentered && "mx-auto text-center", className)}>
      <p
        className={cn(
          "eyebrow mb-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em]",
          dark ? "bg-white/10 text-cyan ring-1 ring-white/15" : "bg-light text-primary ring-1 ring-primary/10",
        )}
      >
        <span className="size-1.5 rounded-full bg-current" aria-hidden />
        {eyebrow}
      </p>
      <h2 className={cn("text-3xl font-bold sm:text-4xl lg:text-5xl", dark ? "text-white" : "text-ink")}>{title}</h2>
      {subtitle && (
        <p className={cn("mt-3 text-xl font-semibold", dark ? "text-cyan-200" : "text-secondary")}>{subtitle}</p>
      )}
      {bodyText && (
        <p className={cn("subtitle mt-5 text-base sm:text-lg", dark ? "text-slate-300" : "text-muted")}>{bodyText}</p>
      )}
    </Reveal>
  );
}
