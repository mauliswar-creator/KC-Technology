"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { enquirySchema, enquirySubjects, type EnquiryInput } from "@/lib/enquiry-schema";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

type Props = {
  defaultSubject?: EnquiryInput["subject"];
  defaultCourse?: string;
  submitLabel?: string;
  courseLabel?: string;
  coursePlaceholder?: string;
};

type Status = { type: "idle" } | { type: "success" } | { type: "error"; message: string };

function Field({ id, label, error, children, className }: { id: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({ defaultSubject = "General Enquiry", defaultCourse = "", submitLabel = "Send Enquiry", courseLabel = "Course / Service (optional)", coursePlaceholder = "e.g. Python, PhD Assistance, NDT" }: Props) {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", email: "", phone: "", subject: defaultSubject, course: defaultCourse, message: "", website: "", startedAt: 0 },
  });

  // Record when the form became interactive (server rejects sub-3-second bot submissions).
  useEffect(() => {
    setValue("startedAt", Date.now());
  }, [setValue]);

  const onSubmit = async (data: EnquiryInput) => {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fields?: Record<string, string[]> };
      if (res.ok && json.ok) {
        setStatus({ type: "success" });
        reset({ name: "", email: "", phone: "", subject: defaultSubject, course: defaultCourse, message: "", website: "", startedAt: Date.now() });
        return;
      }
      if (json.fields) {
        for (const [k, v] of Object.entries(json.fields)) {
          if (v?.[0]) setError(k as keyof EnquiryInput, { message: v[0] });
        }
      }
      setStatus({ type: "error", message: json.error || "Something went wrong. Please try again." });
    } catch {
      setStatus({ type: "error", message: "Network error – please check your connection and try again." });
    }
  };

  const aria = (k: keyof EnquiryInput) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-error` : undefined,
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <input type="hidden" {...register("startedAt", { valueAsNumber: true })} />

      <Field id="name" label="Full name *" error={errors.name?.message}>
        <input id="name" autoComplete="name" className="field" placeholder="Your name" {...register("name")} {...aria("name")} />
      </Field>
      <Field id="phone" label="Phone number *" error={errors.phone?.message}>
        <input id="phone" type="tel" autoComplete="tel" className="field" placeholder="+91 98765 43210" {...register("phone")} {...aria("phone")} />
      </Field>
      <Field id="email" label="Email address *" error={errors.email?.message} className="sm:col-span-2">
        <input id="email" type="email" autoComplete="email" className="field" placeholder="you@example.com" {...register("email")} {...aria("email")} />
      </Field>
      <Field id="subject" label="Subject *" error={errors.subject?.message}>
        <select id="subject" className="field" {...register("subject")} {...aria("subject")}>
          {enquirySubjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </Field>
      <Field id="course" label={courseLabel} error={errors.course?.message}>
        <input id="course" list="course-options" className="field" placeholder={coursePlaceholder} {...register("course")} {...aria("course")} />
      </Field>
      <Field id="message" label="Message *" error={errors.message?.message} className="sm:col-span-2">
        <textarea id="message" rows={5} className="field resize-y" placeholder="Tell us how we can help…" {...register("message")} {...aria("message")} />
      </Field>

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            "group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-8 py-3 font-semibold text-white shadow-glow transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto",
          )}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              {submitLabel} <Send className="size-4 transition group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
        <p className="mt-3 text-xs text-muted">We only use your details to respond to this enquiry.</p>
      </div>

      <div className="sm:col-span-2" aria-live="polite">
        <AnimatePresence>
          {status.type === "success" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-800 ring-1 ring-emerald-200">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0" aria-hidden />
              <p>Thank you! Your enquiry has been sent. Our team will get back to you soon.</p>
            </motion.div>
          )}
          {status.type === "error" && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-3 rounded-2xl bg-red-50 p-4 text-red-800 ring-1 ring-red-200">
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
              <p>
                {status.message} You can also call{" "}
                <a href={site.phoneHref} className="font-semibold underline">{site.phone}</a> or email{" "}
                <a href={site.emailHref} className="font-semibold underline">{site.email}</a>.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}
