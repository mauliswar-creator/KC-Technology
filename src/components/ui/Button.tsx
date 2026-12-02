import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "light";

const styles: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-primary to-secondary text-white shadow-glow hover:shadow-[0_14px_44px_-10px_rgb(36_85_197/0.7)]",
  secondary: "bg-white text-primary ring-1 ring-primary/20 hover:ring-primary/50 hover:bg-light",
  ghost: "text-white ring-1 ring-white/30 hover:bg-white/10 hover:ring-white/60",
  light: "bg-white text-navy hover:bg-light",
};

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", arrow, className }: Props) {
  const cls = cn(
    "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-semibold transition duration-300 active:scale-[0.97]",
    styles[variant],
    className,
  );
  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      {arrow && <ArrowRight className="relative z-10 size-4 transition-transform group-hover:translate-x-1" aria-hidden />}
      <span
        aria-hidden
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
    </>
  );
  if (/^(tel:|mailto:|https?:)/.test(href)) {
    return (
      <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
