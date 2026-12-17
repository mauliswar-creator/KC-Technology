/**
 * KC Groups of Companies configuration.
 *
 * HOW TO ADD OFFICIAL URLs:
 * Replace the `href` values below with the real external website URL for each
 * group entity once those domains are confirmed.  Until then each entry has
 * `configured: false` so the site renders the card but does not create a
 * broken / misleading external link.
 *
 * The KC Technology card always points to the current website.
 */

export type GroupCompany = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  sector: string;
  icon: string; // lucide-react icon name
  /** Official external URL.  Set to null until confirmed. */
  href: string | null;
  /** true = this is the current website (KC Technology). */
  current?: boolean;
  /** true = URL has been verified and may be shown as an external link. */
  configured: boolean;
};

export const groupCompanies: GroupCompany[] = [
  {
    id: "kc-research",
    name: "KC Research",
    tagline: "Research & Innovation",
    description: "Driving innovation and knowledge across the KC Groups ecosystem.",
    sector: "Research",
    icon: "FlaskConical",
    href: null,
    configured: false,
  },
  {
    id: "kc-technology",
    name: "KC Technology",
    tagline: "Training & Development",
    description: "Professional IT training and skill development for the next generation.",
    sector: "Education",
    icon: "GraduationCap",
    href: "https://www.kctechnologies.in",
    current: true,
    configured: true,
  },
  {
    id: "kc-techtronics",
    name: "KC Techtronics",
    tagline: "Electronics & Tech",
    description: "Advancing technology and electronics solutions for tomorrow.",
    sector: "Electronics",
    icon: "Cpu",
    href: null,
    configured: false,
  },
  {
    id: "kc-foods",
    name: "KC Foods",
    tagline: "Food & Nutrition",
    description: "Quality food products and nutrition initiatives for communities.",
    sector: "Food",
    icon: "UtensilsCrossed",
    href: null,
    configured: false,
  },
  {
    id: "kc-viswambara-trust",
    name: "KC Viswambara Trust",
    tagline: "Community & Welfare",
    description: "Building a better society through trust and social initiatives.",
    sector: "Social",
    icon: "HeartHandshake",
    href: null,
    configured: false,
  },
];

/** Returns the group intro for section headings. */
export const groupIntro = {
  heading: "KC Groups of Companies",
  subheading: "One Group. Multiple Sectors. A Shared Vision.",
  body: "A growing multi-sector ecosystem bringing together research, education, technology, food and social welfare — united by a shared vision of progress.",
};
