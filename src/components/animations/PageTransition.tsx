"use client";

import { usePathname } from "next/navigation";

/**
 * Re-plays a short CSS fade/slide on every route change. CSS-only, so the
 * server-rendered page is never hidden while JavaScript loads.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
