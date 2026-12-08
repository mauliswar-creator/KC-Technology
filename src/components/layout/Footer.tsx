import Link from "next/link";
import { Globe, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { mapsLink, site } from "@/data/site";
import { courses } from "@/data/courses";
import { Logo } from "@/components/ui/Logo";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Training & Development", href: "/training-development" },
  { label: "Courses", href: "/courses" },
  { label: "Blog", href: "/blog" },
  { label: "KC Groups", href: "/kc-groups" },
  { label: "Contact Us", href: "/contact" },
];

const blogLinks = [
  { label: "Full Stack Development", href: "/blog/why-full-stack-development-is-a-top-career-choice" },
  { label: "Python for Beginners", href: "/blog/python-for-beginners-where-to-start" },
  { label: "Technical Interview Prep", href: "/blog/how-to-prepare-for-your-first-technical-interview" },
  { label: "AI & Machine Learning", href: "/blog/understanding-ai-and-machine-learning-basics" },
  { label: "All Articles", href: "/blog" },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white">{title}</h3>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-sm text-slate-400 transition hover:text-cyan">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy text-slate-300">
      <div aria-hidden className="grid-bg absolute inset-0 opacity-60" />
      <div aria-hidden className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-primary/40 blur-3xl" />
      <div className="container-x relative grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:py-20">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-3">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-400">
            {site.name} provides professional IT training, technical education and skill development programs –
            empowering students, graduates and professionals to build meaningful careers.
          </p>
          <p className="mt-3 text-xs text-slate-500">Part of KC Groups of Companies.</p>
          {site.social.length > 0 && (
            <ul className="mt-6 flex gap-3">
              {site.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-300 hover:text-cyan">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2">
          <Column title="Quick Links" links={quickLinks} />
        </div>

        {/* Courses */}
        <div className="lg:col-span-2">
          <Column
            title="IT Courses"
            links={[
              ...courses.filter((c) => c.popular).map((c) => ({ label: c.title, href: `/courses/${c.slug}` })),
              { label: "All IT Courses", href: "/courses" },
            ]}
          />
        </div>

        {/* Blog */}
        <div className="lg:col-span-2">
          <Column title="Blog" links={blogLinks} />
        </div>

        {/* Contact */}
        <div className="lg:col-span-3">
          <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-white">Get in touch</h3>
          <ul className="space-y-4 text-sm">
            <li>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-slate-400 hover:text-cyan">
                <MapPin className="mt-0.5 size-4 shrink-0 text-cyan" aria-hidden />
                <span>{site.address.lines.join(" ")}</span>
              </a>
            </li>
            {site.phones.map((p) => (
              <li key={p.href}>
                <a href={p.href} className="flex items-center gap-3 text-slate-400 hover:text-cyan">
                  <Phone className="size-4 shrink-0 text-cyan" aria-hidden /> {p.label}
                </a>
              </li>
            ))}
            <li>
              <a href={site.emailHref} className="flex items-center gap-3 break-all text-slate-400 hover:text-cyan">
                <Mail className="size-4 shrink-0 text-cyan" aria-hidden /> {site.email}
              </a>
            </li>
            <li>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-green-400">
                <MessageCircle className="size-4 shrink-0 text-green-400" aria-hidden /> WhatsApp Us
              </a>
            </li>
            <li>
              <a href={site.domainUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-400 hover:text-cyan">
                <Globe className="size-4 shrink-0 text-cyan" aria-hidden /> {site.domainLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved. Part of KC Groups of Companies.</p>
          <p>{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
