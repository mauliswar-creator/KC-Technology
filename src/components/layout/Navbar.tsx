"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu } from "lucide-react";
import { nav } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/utils";

/** Pages whose top section is dark, so the nav starts transparent with light text. */
const DARK_HERO = true;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const light = DARK_HERO && !scrolled;

  const openMenu = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 120);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "border-b border-slate-200/70 bg-white/85 py-2 shadow-soft backdrop-blur-xl" : "bg-transparent py-4",
      )}
    >
      <nav className="container-x flex items-center justify-between gap-6" aria-label="Main">
        <Logo light={light} />

        <ul className="hidden items-center gap-0.5 xl:flex">
          {nav.map((item) => {
            const active = isActive(item.href);
            const hasChildren = !!item.children?.length;
            return (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() => hasChildren && openMenu(item.label)}
                onMouseLeave={() => hasChildren && scheduleClose()}
              >
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap rounded-full px-3 py-2 text-[13.5px] font-medium transition-colors",
                      light ? "text-slate-200 hover:text-white" : "text-slate-600 hover:text-primary",
                      active && (light ? "text-white" : "text-primary"),
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className={cn("absolute inset-0 -z-10 rounded-full", light ? "bg-white/12" : "bg-light")}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </Link>
                  {hasChildren && (
                    <button
                      type="button"
                      aria-label={`Open ${item.label} menu`}
                      aria-expanded={open === item.label}
                      aria-haspopup="true"
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                      className={cn("-ml-2 rounded-full p-1", light ? "text-slate-300" : "text-slate-500")}
                    >
                      <ChevronDown className={cn("size-4 transition-transform", open === item.label && "rotate-180")} />
                    </button>
                  )}
                </div>
                <AnimatePresence>
                  {hasChildren && open === item.label && (
                    <motion.ul
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl"
                      onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
                    >
                      {item.children?.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            className="block rounded-xl px-3.5 py-2.5 text-sm text-slate-700 transition hover:bg-light hover:text-primary"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
          <Button href="/apply" className="min-h-10 whitespace-nowrap px-5 py-2">
            Apply Now
          </Button>
          </span>
          <button
            type="button"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
            aria-expanded={mobile}
            className={cn(
              "grid size-11 place-items-center rounded-full ring-1 transition xl:hidden",
              light ? "text-white ring-white/30" : "text-navy ring-slate-200",
            )}
          >
            <Menu className="size-5" />
          </button>
        </div>
      </nav>
      <MobileMenu open={mobile} onClose={() => setMobile(false)} isActive={isActive} />
    </header>
  );
}
