/**
 * Central site configuration. Contact details come from the official
 * KC Technology Mechanical Engineering brochure (Dec 2026). Update values
 * here and they change everywhere.
 */
export const site = {
  name: "KC Technology",
  tagline: "Empowering Ideas, Building Technology, Advancing Research",
  description:
    "KC Technology, Trichy offers IT courses, Mechanical Engineering training & certification preparation (NDT, welding inspection, API, corrosion, metallurgy), PhD & research assistance and IT services.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kctechnologies.in").replace(/\/$/, ""),
  domainLabel: "www.kctechnologies.in",
  /** Official website, shown as a link in the footer regardless of environment. */
  domainUrl: "https://www.kctechnologies.in",
  /** Primary number (listed on both the old website and the brochure). */
  phone: "+91 9962899770",
  phoneHref: "tel:+919962899770",
  phones: [
    { label: "+91 8637405513", href: "tel:+918637405513" },
    { label: "+91 9962899770", href: "tel:+919962899770" },
  ],
  email: "kctechkctech@gmail.com",
  emailHref: "mailto:kctechkctech@gmail.com",
  address: {
    lines: ["2nd Floor, 6/1704, Ragavendra Nagar Road,", "No. 1 Tollgate, PNB Bank Upstairs,", "Trichy – 621216, Tamil Nadu, India."],
    street: "2nd Floor, 6/1704, Ragavendra Nagar Road, No. 1 Tollgate, PNB Bank Upstairs",
    locality: "Tiruchirappalli",
    region: "Tamil Nadu",
    postalCode: "621216",
    country: "IN",
  },
  mapQuery: "6/1704, Ragavendra Nagar Road, No 1 Tollgate, Trichy 621216",
  /**
   * Social profiles. The old site only linked to generic placeholders
   * (facebook.com/, instagram.com/ ...), so none are verified. Add the real
   * profile URLs here and they appear in the footer.
   */
  social: [] as { label: "Facebook" | "Instagram" | "LinkedIn" | "YouTube"; href: string }[],
};

export const mapsLink = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}`;
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "IT Courses",
    href: "/courses",
    children: [
      { label: "All IT Courses", href: "/courses" },
      { label: "Full Stack Development", href: "/courses/full-stack-development" },
      { label: "AI & Data Science", href: "/courses/ai-data-science" },
      { label: "Python", href: "/courses/python" },
      { label: "Final Year Projects", href: "/courses/final-year-projects" },
    ],
  },
  {
    label: "Mechanical Engineering",
    href: "/mechanical-engineering",
    children: [
      { label: "Mechanical Engineering Overview", href: "/mechanical-engineering" },
      { label: "Material Testing & Metallurgy", href: "/mechanical-engineering/material-testing-metallurgy" },
      { label: "Manufacturing & Heat Treatment", href: "/mechanical-engineering/manufacturing-heat-treatment" },
      { label: "Non-Destructive Testing", href: "/mechanical-engineering/non-destructive-testing" },
      { label: "Welding Inspection", href: "/mechanical-engineering/welding-inspection" },
      { label: "Corrosion Engineering", href: "/mechanical-engineering/corrosion-engineering" },
      { label: "API Certification Training", href: "/mechanical-engineering/api-certification" },
      { label: "Material Identification & Testing", href: "/mechanical-engineering/material-identification-testing" },
      { label: "Failure Analysis", href: "/mechanical-engineering/failure-analysis" },
    ],
  },
  {
    label: "PhD & Research",
    href: "/phd-research",
    children: [
      { label: "PhD Assistance", href: "/phd-research#phd-assistance" },
      { label: "Journal Writing", href: "/phd-research#journal-writing" },
      { label: "Synopsis & Thesis Writing", href: "/phd-research#synopsis-thesis-writing" },
      { label: "Journal Paper Publications", href: "/phd-research#journal-paper-publications" },
    ],
  },
  { label: "IT Services", href: "/it-services" },
  { label: "Contact Us", href: "/contact" },
];
