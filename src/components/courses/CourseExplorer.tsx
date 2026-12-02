"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, X } from "lucide-react";
import { courseCategories, courses, type CourseCategory } from "@/data/courses";
import { CourseCard } from "@/components/ui/CourseCard";
import { cn } from "@/lib/utils";

type Props = { showSearch?: boolean; initialCategory?: CourseCategory | "all" };

export function CourseExplorer({ showSearch = false, initialCategory = "all" }: Props) {
  const [category, setCategory] = useState<CourseCategory | "all">(initialCategory);
  const [query, setQuery] = useState("");
  const reduce = useReducedMotion();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      const inCat = category === "all" || c.categories.includes(category);
      const hay = [c.title, c.short, ...c.focus].join(" ").toLowerCase();
      return inCat && (!q || q.split(/\s+/).every((t) => hay.includes(t)));
    });
  }, [category, query]);

  return (
    <div>
      <div className="flex flex-col items-center gap-5">
        {showSearch && (
          <div className="relative w-full max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" aria-hidden />
            <label htmlFor="course-search" className="sr-only">Search courses</label>
            <input
              id="course-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses, e.g. Python, AI, GST…"
              className="field rounded-full py-3.5 pl-12 pr-12"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-slate-400 hover:bg-light hover:text-primary"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
        )}
        <div role="tablist" aria-label="Course categories" className="flex flex-wrap justify-center gap-2">
          {courseCategories.map((c) => {
            const active = category === c.id;
            return (
              <button
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(c.id)}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm font-medium transition",
                  active ? "text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-primary hover:ring-primary/40",
                )}
              >
                {active && (
                  <motion.span
                    layoutId={`cat-pill-${showSearch ? "page" : "home"}`}
                    className="absolute inset-0 -z-0 rounded-full bg-gradient-to-r from-primary to-secondary shadow-glow"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{c.label}</span>
              </button>
            );
          })}
        </div>
        <p className="text-sm text-muted" aria-live="polite">
          {results.length} {results.length === 1 ? "course" : "courses"} found
        </p>
      </div>

      <motion.ul layout={!reduce} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <motion.li
              key={c.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <CourseCard course={c} />
            </motion.li>
          ))}
      </motion.ul>

      {results.length === 0 && (
        <div className="mx-auto mt-6 max-w-md rounded-2xl border border-dashed border-slate-300 p-8 text-center">
          <p className="font-semibold">No courses match your search.</p>
          <p className="mt-2 text-sm text-muted">Try another keyword, or ask us about a topic you&apos;re interested in.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setCategory("all"); }}
            className="mt-4 text-sm font-semibold text-primary hover:underline"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
