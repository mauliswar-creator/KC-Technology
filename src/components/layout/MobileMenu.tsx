"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Mail, Phone, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Props = { open: boolean; onClose: () => void; isActive: (href: string) => boolean };

export function MobileMenu({ open, onClose, isActive }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label="Close menu" className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
            className="absolute right-0 top-0 flex h-dvh w-[88%] max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-2xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <span className="font-display text-lg font-extrabold text-navy">
                KC <span className="text-secondary">Technology</span>
              </span>
              <button onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-full ring-1 ring-slate-200">
                <X className="size-5" />
              </button>
            </div>
            <ul className="space-y-1">
              {nav.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i + 0.1 }}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className={cn(
                        "flex-1 rounded-xl px-4 py-3 text-base font-medium",
                        isActive(item.href) ? "bg-light text-primary" : "text-slate-700",
                      )}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <button
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-expanded={expanded === item.label}
                        onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                        className="grid size-11 place-items-center rounded-xl text-slate-500"
                      >
                        <ChevronDown className={cn("size-5 transition-transform", expanded === item.label && "rotate-180")} />
                      </button>
                    )}
                  </div>
                  <AnimatePresence initial={false}>
                    {item.children && expanded === item.label && (
                      <motion.ul
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pl-4"
                      >
                        {item.children?.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} onClick={onClose} className="block rounded-lg px-4 py-2.5 text-sm text-slate-600">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </motion.li>
              ))}
            </ul>
            <div className="mt-auto space-y-3 pt-8">
              <Button href="/apply" className="w-full">Apply Now</Button>
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                  <Phone className="size-4 text-primary" aria-hidden /> {p.label}
                </a>
              ))}
              <a href={site.emailHref} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
                <Mail className="size-4 text-primary" /> {site.email}
              </a>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
