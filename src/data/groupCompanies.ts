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
    tagline: "The Research Backbone",
    description:
      "Research forms the foundation of the KC Groups ecosystem, supporting innovation, knowledge development and research-oriented activities across all group entities.",
    sector: "Research & Innovation",
    icon: "FlaskConical",
    href: null, // Replace with the official KC Research website URL
    configured: false,
  },
  {
    id: "kc-technology",
    name: "KC Technology",
    tagline: "Training & Development",
    description:
      "Focused on professional Training and Development, technical education and skill enhancement for students, graduates and aspiring professionals.",
    sector: "Training & Education",
    icon: "GraduationCap",
    href: "https://www.kctechnologies.in",
    current: true,
    configured: true,
  },
  {
    id: "kc-techtronics",
    name: "KC Techtronics",
    tagline: "Technology & Electronics",
    description:
      "An emerging group initiative focused on technology and electronics, currently in progress and being developed.",
    sector: "Electronics & Technology",
    icon: "Cpu",
    href: null, // Replace with the official KC Techtronics website URL when available
    configured: false,
  },
  {
    id: "kc-foods",
    name: "KC Foods",
    tagline: "Food Sector",
    description:
      "A dedicated group entity representing the food sector within the KC Groups of Companies ecosystem.",
    sector: "Food & Nutrition",
    icon: "UtensilsCrossed",
    href: null, // Replace with the official KC Foods website URL when available
    configured: false,
  },
  {
    id: "kc-viswambara-trust",
    name: "KC Viswambara Trust",
    tagline: "Social Development",
    description:
      "A group initiative being developed under the trust and social development sector, working towards community and social welfare.",
    sector: "Trust & Social Initiatives",
    icon: "HeartHandshake",
    href: null, // Replace with the official KC Viswambara Trust website URL when available
    configured: false,
  },
];

/** Returns the group intro for section headings. */
export const groupIntro = {
  heading: "KC Groups of Companies",
  subheading: "One Group. Multiple Sectors. A Shared Vision.",
  body: "KC Groups of Companies represents a growing multi-sector business ecosystem, bringing together research, technology, training, electronics, food and social initiatives under a shared vision. KC Research serves as the backbone supporting the group's operations, while each organisation focuses on its respective sector and development goals.",
};
