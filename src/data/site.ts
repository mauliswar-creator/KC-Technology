/**
 * Central site configuration. Contact details come from the official
 * KC Technology brochure. Update values here and they change everywhere.
 */
export const site = {
  name: "KC Technology",
  tagline: "Empowering Skills. Building Knowledge. Advancing Careers.",
  description:
    "KC Technology, Trichy offers professional IT training, skill development programs, and technical education for students, graduates and working professionals.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.kctechnologies.in").replace(/\/$/, ""),
  domainLabel: "www.kctechnologies.in",
  /** Official website, shown as a link in the footer regardless of environment. */
  domainUrl: "https://www.kctechnologies.in",
  /** Primary phone number. */
  phone: "+91 9962899770",
  phoneHref: "tel:+919962899770",
  phones: [
    { label: "+91 8637405513", href: "tel:+918637405513" },
    { label: "+91 9962899770", href: "tel:+919962899770" },
  ],
  email: "kctechkctech@gmail.com",
  emailHref: "mailto:kctechkctech@gmail.com",
  /** WhatsApp – uses the primary phone number. Message is pre-filled. */
  whatsappHref:
    "https://wa.me/919962899770?text=" +
    encodeURIComponent(
      "Hello KC Technology, I would like to know more about your training programs."
    ),
  address: {
    lines: [
      "2nd Floor, 6/1704, Ragavendra Nagar Road,",
      "No. 1 Tollgate, PNB Bank Upstairs,",
      "Trichy – 621216, Tamil Nadu, India.",
    ],
    street: "2nd Floor, 6/1704, Ragavendra Nagar Road, No. 1 Tollgate, PNB Bank Upstairs",
    locality: "Tiruchirappalli",
    region: "Tamil Nadu",
    postalCode: "621216",
    country: "IN",
  },
  mapQuery: "6/1704, Ragavendra Nagar Road, No 1 Tollgate, Trichy 621216",
  /**
   * Social profiles. Add the real profile URLs here and they appear in the footer.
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
    label: "Training & Development",
    href: "/training-development",
    children: [
      { label: "Training Overview", href: "/training-development" },
      { label: "All Courses", href: "/courses" },
      { label: "Full Stack Development", href: "/courses/full-stack-development" },
      { label: "AI & Data Science", href: "/courses/ai-data-science" },
      { label: "Python Programming", href: "/courses/python" },
      { label: "Final Year Projects", href: "/courses/final-year-projects" },
    ],
  },
  { label: "Courses", href: "/courses" },
  { label: "Blog", href: "/blog" },
  { label: "KC Groups", href: "/kc-groups" },
  { label: "Contact Us", href: "/contact" },
];
