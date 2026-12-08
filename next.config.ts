import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    // Keep old .html URLs working after the migration.
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/about", permanent: true },
      { source: "/service.html", destination: "/courses", permanent: true },
      { source: "/phd.html", destination: "/training-development", permanent: true },
      { source: "/phd-research", destination: "/training-development", permanent: true },
      { source: "/it-services", destination: "/training-development", permanent: true },
      { source: "/apply", destination: "/contact", permanent: true },
      { source: "/mechanical-engineering/:path*", destination: "/training-development", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
      { source: "/team.html", destination: "/about", permanent: true },
      { source: "/team-details.html", destination: "/about", permanent: true },
    ];
  },
};

export default nextConfig;
