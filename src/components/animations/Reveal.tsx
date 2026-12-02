import type { ComponentPropsWithoutRef, CSSProperties } from "react";

/**
 * Scroll-reveal wrappers. They are plain server components: the markup carries
 * data attributes, the animation is CSS (globals.css), and <RevealObserver />
 * adds `.is-visible` when the element scrolls into view. No animation library
 * ships to the browser for this.
 */
type Props = ComponentPropsWithoutRef<"div"> & { delay?: number; y?: number };

export function Reveal({ delay = 0, y, className, style, children, ...rest }: Props) {
  const s = { ...style, ...(delay ? { "--d": `${delay}s` } : null), ...(y ? { "--ry": `${y}px` } : null) } as CSSProperties;
  return (
    <div data-reveal className={className} style={s} {...rest}>
      {children}
    </div>
  );
}

/** Staggers the entrance of its <RevealItem> children. */
export function RevealGroup({ children, className, stagger = 0.08 }: { children: React.ReactNode; className?: string; stagger?: number }) {
  return (
    <div data-reveal-group className={className} style={{ "--stagger": `${stagger}s` } as CSSProperties}>
      {children}
    </div>
  );
}

export function RevealItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div data-reveal-item className={className}>
      {children}
    </div>
  );
}
