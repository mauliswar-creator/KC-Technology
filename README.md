# KC Technology – Website

The KC Technology (Trichy) website – *Empowering Ideas, Building Technology, Advancing Research*.
A Next.js app covering IT courses, the **Mechanical Engineering Training & Certification** department,
PhD & research assistance, and IT services.

## Tech stack

| Area | Choice | Why |
|---|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript | Every page is statically generated except the contact page (reads URL parameters) and the enquiry API |
| Styling | Tailwind CSS v4 | Design tokens live in `src/app/globals.css` (`@theme`) |
| Animation | CSS keyframes + Framer Motion | Hero headlines, page transitions, image reveals and NDT diagrams are CSS, so they paint before JavaScript loads. Framer Motion handles scroll reveals, menus, the FAQ accordion and course filters |
| 3D | three.js + @react-three/fiber | Homepage hero only, loaded lazily on the client |
| Forms | React Hook Form + Zod | One schema validates on both client and server |
| Enquiries | Web3Forms | Every form submits to `https://api.web3forms.com/submit`; enquiries arrive in the KC Technology inbox |
| Icons | lucide-react | |

No new dependencies were added for the Mechanical Engineering department.

## Brand

- Name: **KC Technology**. Tagline: *Empowering Ideas, Building Technology, Advancing Research*. Both live in `src/data/site.ts`.
- Logo: `public/images/brand/kc-logo.webp`, the round logo taken from the official brochure.
- Colours (`globals.css`):

| Token | Colour | Use |
|---|---|---|
| `primary` | #21166F | Logo blue/purple; brand headings and buttons |
| `navy` | #071B3A | Dark sections and footer |
| `secondary` | #2455C5 | Accents and button gradients |
| `electric` / `cyan` | #3B82F6 / #22D3EE | Highlights |
| `light` | #EFF6FF | Light section backgrounds |
| `mech` / `mech-2` | #0B4F45 / #0E6B5C | Mechanical Engineering accent (dark teal, from the brochure) |
| `lime` | #8BC53F | Mechanical Engineering highlight (from the brochure) |

## Getting started

Requires Node.js 18.18+ (tested on Node 22).

```bash
npm install
cp .env.example .env.local     # then add your Web3Forms access key
npm run dev                    # http://localhost:3000
```

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run optimize-images -- <folder>` | Convert original IT course photos to WebP |
| `node scripts/crop-brochure-images.mjs <folder>` | Crop the brochure page images (`p1_0.png` … `p4_0.png`) into `public/images/mechanical` |
| `bash scripts/lighthouse.sh <label> [url]` | Lighthouse (mobile) on the key pages; reports go to `perf/` |

## Environment variables

See `.env.example`. **Never commit `.env.local`.**

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production | Public URL. Defaults to `https://www.kctechnologies.in`. Used for canonical links, sitemap and Open Graph |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Yes | Your Web3Forms access key (create one at https://web3forms.com for the inbox that should receive enquiries). Web3Forms keys are designed for browser use, so it is a `NEXT_PUBLIC_` variable. It is inlined at build time, so rebuild after changing it |

If the key is missing, the form **does not** pretend to succeed: it shows an "unavailable, please call or email" message. Success is shown only when Web3Forms answers `success: true`.

## Enquiries (Web3Forms)

- All forms (Contact, Apply, every IT course page, the Mechanical Engineering landing page and every Mechanical detail page) use one component, `src/components/forms/EnquiryForm.tsx`, which submits through `src/lib/web3forms.ts` to `https://api.web3forms.com/submit`.
- Fields: name, email, phone, enquiry type (IT Courses, Mechanical Engineering, PhD Research, IT Services, Admission, General Enquiry), course or training interest, and message. Validation uses Zod in the browser; Web3Forms also checks on its side.
- Spam protection: a hidden honeypot field, a minimum time-to-submit check, and Web3Forms' own filtering.
- In the Web3Forms dashboard you can restrict the key to your domain and add auto-reply or reCAPTCHA/hCaptcha.
- Links such as `/contact?subject=Mechanical%20Engineering&course=API%20510` pre-fill the form.

## Mechanical Engineering department

Content source: *KC_Technology_Mechanical_Engineering_Brochure_4_Images_HD.pdf* (4 pages). All of it is in `src/data/mechanical.ts`.

| Route | Covers |
|---|---|
| `/mechanical-engineering` | Overview, audience, 10 training areas, all brochure sections, interactive NDT explorer, the 8 API programs, PMI/hardness/replica, failure analysis, training support, enquiry form |
| `/mechanical-engineering/material-testing-metallurgy` | Material Testing; MTC Review & Verification; Metallurgy for Non-Metallurgists; Mechanical Testing & Material Metallography; Material Selection |
| `/mechanical-engineering/manufacturing-heat-treatment` | Manufacturing Methods; Manufacturing Processes; Heat Treatment & Field Heat Treatment |
| `/mechanical-engineering/non-destructive-testing` | NDT overview; VT, PT, MT, UT, RT and ET with interactive schematics |
| `/mechanical-engineering/welding-inspection` | Welding Inspection & Quality Control (AWS/ASME) |
| `/mechanical-engineering/corrosion-engineering` | Basics of Corrosion / Corrosion Engineering |
| `/mechanical-engineering/api-certification` | API 571, 577, 580, 588, 579, 510, 570, 653 |
| `/mechanical-engineering/material-identification-testing` | PMI using XRF; Field Hardness Testing (UCI, Leeb); In-situ Replica Metallography |
| `/mechanical-engineering/failure-analysis` | Failure & Root Cause Analysis |

- **Images** are cropped from the brochure itself, so every photo matches its topic. The brochure has no photos of radiographic, magnetic particle, penetrant or eddy current testing. Those methods use clearly labelled schematic diagrams instead of unrelated stock photos.
- **API:** the site says these are training and preparation programs, that KC Technology does not claim to be an API-authorised provider, and that certification depends on API's own examinations.
- **Placement:** described as career guidance only, with no job guarantee.

## Project structure

```
src/
  app/                      routes (App Router)
    page.tsx                home
    about/ courses/ courses/[slug]/
    mechanical-engineering/ mechanical-engineering/[slug]/
    phd-research/ it-services/ contact/ apply/
    sitemap.ts robots.ts icon.svg not-found.tsx layout.tsx globals.css
  components/
    layout/                 Navbar, MobileMenu, Footer, PageHero
    home/                   Hero, AboutSection, ServicesSection, MechanicalOverview, CoursesSection,
                            StatisticsSection (+ Counter), WhyChoose, Testimonials, FAQ, CTASection
    mechanical/             MechHero, MechCards (category/API/support cards), NdtExplorer
    courses/                CourseExplorer (search + category filter)
    forms/                  EnquiryForm, CourseOptions (server-rendered suggestions)
    ui/                     Button, SectionHeading, CourseCard, Logo, Icon
    animations/             Reveal, PageTransition, ScrollProgress, AnimatedBackground
    three/                  HeroScene (R3F), HeroVisual (lazy loader + fallbacks)
  data/                     site.ts, courses.ts, content.ts, mechanical.ts
  lib/                      enquiry-schema.ts, web3forms.ts, seo.ts, utils.ts
public/images/              brand/, courses/, mechanical/
scripts/                    optimize-images.mjs, crop-brochure-images.mjs, lighthouse.sh
TEST_REPORT.md              test cases and results for the Mechanical Engineering update
```

## Content decisions

- **No invented facts.** No fees, durations, certificates, accreditation or placement claims, because none were published. Visitors are asked to enquire instead.
- **Statistics:** only counts that follow from the site itself (IT courses, Mechanical training areas, API programs, research services). The old template's numbers were removed as unverifiable.
- **Testimonials:** hidden until genuine reviews are added to `testimonials` in `content.ts`.
- **Social media:** add real profile URLs to `site.social` and they appear in the footer.
- **Contact details:** taken from the brochure. The address is now *2nd Floor, 6/1704, Ragavendra Nagar Road, No. 1 Tollgate, PNB Bank Upstairs, Trichy – 621216* (the old site said "6/1704-A … Bikshandarkoil"), and both +91 8637405513 and +91 9962899770 are listed everywhere.

## Deployment

### Vercel (recommended)
1. Push the repository to GitHub and import it in Vercel.
2. Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and `NEXT_PUBLIC_SITE_URL` (Project → Settings → Environment Variables), then redeploy so the key is built in.
3. Add the domain `www.kctechnologies.in` under Project → Domains and update DNS as Vercel instructs.
4. Deploy. Old `.html` URLs (`/about.html`, `/service.html`, …) redirect permanently to the new routes.

### Any Node.js host (VPS, cPanel Node app, Render, Railway)
```bash
npm ci && npm run build
NODE_ENV=production npm start   # listens on PORT (default 3000)
```
Put it behind Nginx or Apache as a reverse proxy, with HTTPS.

### Shared PHP-only hosting
The site needs Node.js to run. On hosting that cannot run Node, deploy to Vercel and point the domain there with DNS. (The forms themselves need no server: they post straight to Web3Forms.)

## Backups

- `C:\KCT\KCT_Website_backup_2026-12-02` – this app before the KC Technology rebrand and the Mechanical Engineering update.
- `C:\KCT\KCT_Website_legacy_backup` – the original HTML template site.
