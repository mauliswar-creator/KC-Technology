"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, Mail, MessageCircle, Phone, X } from "lucide-react";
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

  if (!open) return null;

  return (
    <div className="anim-fade-in fixed inset-0 z-[70] xl:hidden">
      <button aria-label="Close menu" className="absolute inset-0 bg-navy/60 backdrop-blur-sm" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="anim-slide-in absolute right-0 top-0 flex h-dvh w-[88%] max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-2xl"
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
          {nav.map((item, i) => {
            const isExpanded = expanded === item.label;
            return (
              <li key={item.label} className="anim-slide-x" style={{ animationDelay: `${0.05 * i + 0.1}s` }}>
                <div className="flex items-center">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn("flex-1 rounded-xl px-4 py-3 text-base font-medium", isActive(item.href) ? "bg-light text-primary" : "text-slate-700")}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      aria-label={`Toggle ${item.label} submenu`}
                      aria-expanded={isExpanded}
                      onClick={() => setExpanded(isExpanded ? null : item.label)}
                      className="grid size-11 place-items-center rounded-xl text-slate-500"
                    >
                      <ChevronDown className={cn("size-5 transition-transform", isExpanded && "rotate-180")} />
                    </button>
                  )}
                </div>
                {item.children && (
                  <div
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300",
                      isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <ul className="min-h-0 overflow-hidden pl-4" inert={!isExpanded}>
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={onClose} className="block rounded-lg px-4 py-2.5 text-sm text-slate-600">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        <div className="mt-auto space-y-3 pt-8">
          <Button href="/contact#enquiry" className="w-full">Enquire Now</Button>
          {site.phones.map((p) => (
            <a key={p.href} href={p.href} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
              <Phone className="size-4 text-primary" aria-hidden /> {p.label}
            </a>
          ))}
          <a href={site.emailHref} className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 ring-1 ring-slate-200">
            <Mail className="size-4 text-primary" aria-hidden /> {site.email}
          </a>
          <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-slate-600 ring-1 ring-green-200 bg-green-50">
            <MessageCircle className="size-4 text-green-600" aria-hidden /> WhatsApp Us
          </a>
        </div>
      </aside>
    </div>
  );
}
