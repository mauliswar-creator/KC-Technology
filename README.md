# KC Technology – Training & Development Website

Professional corporate website for KC Technology, the Training & Development arm of KC Groups of Companies.

**Live:** [www.kctechnologies.in](https://www.kctechnologies.in)

---

## What This Site Is

KC Technology provides professional IT training, technical education and skill development for students, graduates and working professionals in Tiruchirappalli, Tamil Nadu.

This website covers:
- Training & Development programs overview
- Individual IT course pages (13 programs)
- Blog: educational articles on programming, careers and skill-building
- KC Groups of Companies: introducing all five group entities
- Contact and enquiry (Web3Forms, WhatsApp)

---

## Pages

| Route | Description |
|---|---|
| `/` | Homepage |
| `/about` | About KC Technology |
| `/training-development` | Training overview, methodology, all courses |
| `/courses` | Course browser with search and filter |
| `/courses/[slug]` | Individual course detail pages (13 static) |
| `/blog` | Blog listing |
| `/blog/[slug]` | Individual blog articles (6 static) |
| `/kc-groups` | KC Groups of Companies |
| `/contact` | Contact page with form, WhatsApp, map |

Old URLs redirect automatically: `/phd-research` → `/training-development`, `/it-services` → `/training-development`, `/apply` → `/contact`, `/mechanical-engineering/*` → `/training-development`.

---

## Stack

- Next.js 15.5 (App Router), React 19, TypeScript 5
- Tailwind CSS v4 (custom tokens in `globals.css`)
- Lucide React icons
- CSS scroll-reveal animations (`RevealObserver`, `data-reveal` attributes)
- Web3Forms for enquiry delivery (no server required)

---

## Configuration Files

| File | Purpose |
|---|---|
| `src/data/site.ts` | Brand, contacts, navigation, WhatsApp |
| `src/data/groupCompanies.ts` | KC Groups entities and external URLs |
| `src/data/courses.ts` | IT course catalogue |
| `src/data/blog.ts` | Blog articles |
| `src/data/content.ts` | About, Why Choose, Training Areas, FAQs |
| `src/lib/enquiry-schema.ts` | Form validation and subject options |
| `src/lib/web3forms.ts` | Form submission logic |

---

## KC Groups External URLs

The `src/data/groupCompanies.ts` file contains entries for all five KC Group companies.

KC Technology links to `https://www.kctechnologies.in` (this site).

The other four companies (KC Research, KC Techtronics, KC Foods, KC Viswambara Trust) have `href: null` and `configured: false` until their official websites are confirmed. Update those entries and set `configured: true` to activate the links.

---

## Enquiry Form (Web3Forms)

Enquiries are submitted client-side to Web3Forms. No backend server is required.

**Setup:**
1. Create a free account at [web3forms.com](https://web3forms.com/).
2. Get your Access Key.
3. Add it to your `.env` (or Vercel environment variables):

```
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your-key-here
NEXT_PUBLIC_SITE_URL=https://www.kctechnologies.in
```

4. Rebuild / redeploy after changing environment variables.

The key is embedded at build time (it is a `NEXT_PUBLIC_` variable). The form uses a honeypot field and a 3-second timing check as basic bot protection.

---

## WhatsApp

The WhatsApp link in the Contact page and Footer uses the primary phone number from `site.whatsappHref`. It opens WhatsApp with a pre-filled message; the visitor sends it manually.

---

## Running Locally

```powershell
npm install
cp .env.example .env   # then add your Web3Forms key
npm run dev            # http://localhost:3000
```

For a production build:

```powershell
npm run build
npm start
```

---

## Deploying to Vercel

1. Push to GitHub (the `main` branch).
2. Import the repository in Vercel.
3. Set environment variables:
   - `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` = your Web3Forms key
   - `NEXT_PUBLIC_SITE_URL` = `https://www.kctechnologies.in`
4. Deploy. Every `git push` to `main` triggers an automatic redeploy.
5. Attach your domain in **Project → Settings → Domains**.

---

## Project Structure

```
src/
  app/           # Next.js App Router pages
  components/
    animations/  # CSS scroll reveal, page transitions
    forms/       # EnquiryForm, CourseOptions datalist
    home/        # Homepage section components
    layout/      # Navbar, Footer, MobileMenu, PageHero
    ui/          # Button, Logo, SectionHeading, CourseCard, Icon
  data/          # All content data files
  lib/           # web3forms, seo helpers, utils, schema
public/
  images/
    brand/       # KC Technology logo
    courses/     # Course card images (WebP)
```

---

## Backups

- Original HTML site: `C:\KCT\KCT_Website_legacy_backup`
- Pre-redesign Next.js build: `C:\KCT\KCT_Website_backup_2026-12-02`
