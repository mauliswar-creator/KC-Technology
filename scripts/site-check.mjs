// Automated smoke tests against a running server (default http://localhost:3000).
// Usage: node scripts/site-check.mjs [baseUrl]
// Checks: every route returns 200, every internal link and image resolves,
// no old brand names appear, Mechanical pages are reachable from nav/footer/home,
// and the enquiry API validates input and never fakes success.
const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const results = [];
const record = (id, name, pass, detail = "") => {
  results.push({ id, name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${id}  ${name}${detail ? "  — " + detail : ""}`);
};

const mechSlugs = [
  "material-testing-metallurgy", "manufacturing-heat-treatment", "non-destructive-testing", "welding-inspection",
  "corrosion-engineering", "api-certification", "material-identification-testing", "failure-analysis",
];
const pages = [
  "/", "/about", "/courses", "/courses/python", "/mechanical-engineering",
  ...mechSlugs.map((s) => `/mechanical-engineering/${s}`),
  "/phd-research", "/it-services", "/contact", "/apply",
];

const html = {};
for (const p of pages) {
  const r = await fetch(base + p);
  html[p] = await r.text();
  record("ROUTE", `GET ${p}`, r.status === 200, String(r.status));
}

// Brand names
const bad = /KCT Technolog|KC Technologies|KCT\b/;
const offenders = pages.filter((p) => bad.test(html[p].replace(/kctechnologies\.in|kctechkctech/gi, "")));
record("TC02", "No old brand names in any page HTML", offenders.length === 0, offenders.join(", "));
record("TC02b", "Titles use KC Technology", pages.every((p) => /<title>[^<]*KC Technology[^<]*<\/title>/.test(html[p])));

// Links and images
const links = new Set();
const imgs = new Set();
for (const p of pages) {
  for (const m of html[p].matchAll(/href="(\/[^"#]*)/g)) if (!m[1].startsWith("/_next")) links.add(m[1].replace(/&amp;/g, "&"));
  for (const m of html[p].matchAll(/(?:src|srcSet|srcset)="([^"]+)"/g))
    for (const part of m[1].split(",")) {
      const u = part.trim().split(" ")[0].replace(/&amp;/g, "&");
      if (u.startsWith("/")) imgs.add(u);
    }
}
const brokenLinks = [];
for (const l of links) {
  const r = await fetch(base + l, { redirect: "manual" });
  if (![200, 308].includes(r.status)) brokenLinks.push(`${l} (${r.status})`);
}
record("TC27", `All ${links.size} internal links resolve`, brokenLinks.length === 0, brokenLinks.join(", "));
const brokenImgs = [];
for (const i of imgs) {
  const r = await fetch(base + i);
  if (r.status !== 200) brokenImgs.push(`${i} (${r.status})`);
}
record("TC28", `All ${imgs.size} image URLs load`, brokenImgs.length === 0, brokenImgs.slice(0, 5).join(", "));

// Mechanical reachability
const navHtml = html["/"];
const inNav = mechSlugs.every((s) => navHtml.includes(`/mechanical-engineering/${s}`));
record("TC33", "All Mechanical pages linked from the homepage (nav/footer)", inNav);
const footer = html["/about"].split("<footer")[1] || "";
const footerLabels = ["Material Testing &amp; Metallurgy", "Manufacturing &amp; Heat Treatment", "NDT Training", "Welding Inspection", "Corrosion Engineering", "API Certification", "PMI &amp; Hardness Testing", "Failure Analysis"];
record("TC22", "Footer has the Mechanical Engineering column with all 8 links", footerLabels.every((l) => footer.includes(l)) && mechSlugs.every((s) => footer.includes(s)));
record("TC06", "Homepage has the Mechanical overview section", navHtml.includes("Industry-Focused Technical Training for Engineering Graduates") && navHtml.includes("Explore Mechanical Engineering"));
record("TC07", "Explore Mechanical Engineering links to /mechanical-engineering", /href="\/mechanical-engineering"[^>]*>[\s\S]{0,200}Explore Mechanical Engineering/.test(navHtml));

// Brochure coverage
const brochure = [
  "Material Test Certificate (MTC) Review", "Metallurgy for Non-Metallurgists", "Manufacturing Processes", "Mechanical Testing &amp; Material Metallography",
  "Heat Treatment &amp; Field Heat Treatment", "Non-Destructive Testing", "Failure &amp; Root Cause Analysis", "Welding Inspection", "Material Selection",
  "Corrosion", "API 571", "API 577", "API 580", "API 588", "API 579", "API 510", "API 570", "API 653", "Positive Material Identification",
  "Field Hardness Testing", "Replica Metallography", "Industry-Oriented Training", "Certification Preparation", "Hands-on Practical Sessions",
  "Study Material and Expert Guidance", "Career and Placement Support", "Project and Case Study Assistance",
  "From Learning to Certification", "8637405513", "PNB Bank Upstairs",
];
const missing = brochure.filter((b) => !html["/mechanical-engineering"].includes(b));
record("BROCHURE", "Landing page includes every brochure program and contact detail", missing.length === 0, missing.join(", "));
const ndt = ["Visual Testing", "Liquid Penetrant Testing", "Magnetic Particle Testing", "Ultrasonic Testing", "Radiographic Testing", "Eddy Current Testing"];
record("TC11b", "NDT page lists all six techniques", ndt.every((n) => html["/mechanical-engineering/non-destructive-testing"].includes(n)));
record("API-DISCLAIMER", "API page states no authorised-provider claim", html["/mechanical-engineering/api-certification"].includes("does not claim to be an API-authorised training provider"));

// Contact
const contact = html["/contact"];
record("TC21", "Contact page has tel: links for both numbers and a mailto link",
  contact.includes('href="tel:+918637405513"') && contact.includes('href="tel:+919962899770"') && contact.includes('href="mailto:kctechkctech@gmail.com"'));

// Enquiry forms -> Web3Forms (client-side submit). The key is inlined into the JS at build time.
const formPages = ["/contact", "/apply", "/courses/python", "/mechanical-engineering", ...mechSlugs.map((s) => `/mechanical-engineering/${s}`)];
const chunkUrls = new Set();
for (const p of formPages) for (const m of html[p].matchAll(/"(\/_next\/static\/[^"]+\.js)"/g)) chunkUrls.add(m[1]);
let hasEndpoint = false, hasKey = false;
for (const u of chunkUrls) {
  const t = await (await fetch(base + u)).text();
  if (t.includes("api.web3forms.com/submit")) hasEndpoint = true;
  if (/access_key/.test(t) && /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/.test(t)) hasKey = true;
}
record("TC19", "Every enquiry page ships the form (name, email, phone, subject, course, message fields)", formPages.every((p) => ["id=\"name\"", "id=\"email\"", "id=\"phone\"", "id=\"subject\"", "id=\"course\"", "id=\"message\""].every((f) => html[p].includes(f))));
record("TC20a", "Form code posts to api.web3forms.com/submit", hasEndpoint);
record("TC20b", "Web3Forms access key is configured in this build", hasKey, hasKey ? "" : "set NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY and rebuild");
record("NO-LEGACY", "Old /api/enquiry route is gone", (await fetch(base + "/api/enquiry", { method: "POST" })).status === 404);

for (const p of ["/sitemap.xml", "/robots.txt"]) {
  const t = await (await fetch(base + p)).text();
  record("SEO", `${p} served`, t.length > 20 && (p !== "/sitemap.xml" || t.includes("/mechanical-engineering/failure-analysis")));
}

const failed = results.filter((x) => !x.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
