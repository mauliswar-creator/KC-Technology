# Test Report – KC Technology rebrand & Mechanical Engineering update

Date: 2 Dec 2026 · Build: `next build` (Next.js 15.5), served with `next start` on localhost.

How the tests were run:

- **Automated:** `node scripts/site-check.mjs` checks routes, brand names, internal links, image URLs, brochure coverage, contact links, that every form page ships the six fields and posts to Web3Forms with the key configured, and SEO files (35 checks, all pass).
- **Automated (headless Chrome):** a UI script checks scroll reveals, hover lift on revealed cards, the scroll-progress bar, the FAQ accordion, course filters, the desktop dropdown, the NDT explorer, client-side navigation and the mobile menu (15 of 15 pass; the real-send step cannot run headless).
- **Automated:** a browser-based layout scan loads 17 pages at 375, 768 and 1280 px and checks for horizontal overflow (51 loads).
- **Manual:** browser checks of the desktop dropdown, NDT explorer, mobile menu, enquiry form and visual layout.
- **Performance:** `scripts/page-weight.mjs` and `scripts/lighthouse.sh` (see Performance).

| ID | Test | Expected | Actual | Result | Issue found / fix |
|---|---|---|---|---|---|
| TC01 | Homepage loads | 200, renders | 200; hero, Mechanical section and all sections render | Pass | – |
| TC02 | Correct name everywhere | No "KCT", "KCT Technologies" or "KC Technologies" | Source grep is clean; 17 pages' HTML is clean; all `<title>`s contain "KC Technology" | Pass | 25+ occurrences replaced (nav, footer, metadata, alt text, mobile menu, email template, statistics, about) |
| TC03 | Logo and brand colours | Official logo; #21166F primary | Round logo from the brochure; primary #21166F, secondary #2455C5, teal/lime Mechanical accents | Pass | Old 120 px PNG replaced by a sharper WebP |
| TC04 | Navigation links work | All nav links resolve | 51 unique internal links return 200 or 308 | Pass | – |
| TC05 | Mechanical menu opens | Dropdown with 9 items | Desktop dropdown shows all 9; clicking "Non-Destructive Testing" navigates correctly | Pass | Desktop nav moved to the `xl` breakpoint so 7 items fit |
| TC06 | Homepage Mechanical overview | Heading, subtitle, overview, 4 highlights, 6 images, button | Present | Pass | Uneven image mosaic changed to a 3×2 grid |
| TC07 | Explore Mechanical Engineering button | Goes to `/mechanical-engineering` | Link verified in HTML | Pass | – |
| TC08 | Landing page loads | 200 with all sections | 200; 10 training areas, sections 2–11, API, training support, enquiry form | Pass | – |
| TC09 | Material Testing page | 200 | 200 | Pass | – |
| TC10 | Manufacturing & Heat Treatment page | 200 | 200 | Pass | – |
| TC11 | NDT page | 200; 6 techniques | 200; VT/PT/MT/UT/RT/ET tabs switch the diagram and text | Pass | – |
| TC12 | Welding Inspection page | 200 | 200; reached from the mobile menu | Pass | – |
| TC13 | Corrosion Engineering page | 200 | 200 | Pass | – |
| TC14 | API Certification page | 200; 8 programs; no authorised-provider claim | 200; 8 programs; disclaimer present | Pass | – |
| TC15 | PMI & Hardness page | 200 | 200 (PMI, field hardness, replica metallography) | Pass | – |
| TC16 | Failure Analysis page | 200 | 200 | Pass | – |
| TC17 | All relevant images load | No broken images | 311 image URLs (including optimised variants) return 200 | Pass | – |
| TC18 | Animations work | Hero, reveals, hovers, NDT diagram motion | Seen in the browser; respects reduced motion | Pass | Hero, page and image-reveal animations moved to CSS |
| TC19 | Form validation | Errors for empty or invalid fields | Client shows 4 field errors for an empty submit; all 12 form pages contain the six fields | Pass | – |
| TC20 | Backend submission | Enquiry delivered through Web3Forms | One real test submission from the Contact page in the in-app browser: request to `https://api.web3forms.com/submit` returned 200, the success message appeared, and the form cleared. Subject and course were pre-filled from the link. Checking the inbox for the "TEST – website check" email is left to you | Pass | Web3Forms blocks non-browser clients (curl, headless Chrome) as "server-side", so it can only be exercised from a real browser. A network or CORS failure shows an honest error with the phone and email, never a fake success |
| TC21 | Email and phone links | Correct tel:/mailto: | Both `tel:+918637405513` and `tel:+919962899770` plus `mailto:` on contact, footer, mobile menu and Mechanical pages | Pass | – |
| TC22 | Footer links | Mechanical column with 8 working links | Present; all links resolve | Pass | – |
| TC23 | Mobile navigation | Opens; Mechanical submenu; navigates; closes | Verified at 375 px: 9 Mechanical links, both phones, navigates and closes | Pass | – |
| TC24 | Tablet layout | No overflow at 768 px | 17/17 pages without overflow | Pass | – |
| TC25 | Desktop layout | No overflow at 1280 px | 17/17 pages; screenshots reviewed | Pass | – |
| TC26 | No horizontal scrolling | scrollWidth equals viewport | 51/51 page and width combinations OK (`/contact` at 375 px rechecked separately after a load timeout) | Pass | – |
| TC27 | No broken internal routes | 0 broken | 0 broken | Pass | – |
| TC28 | No missing image references | 0 missing | 0 missing | Pass | – |
| TC29 | No critical console errors | None | None on the desktop and mobile headless-Chrome runs apart from the Web3Forms CORS block that headless Chrome triggers (see TC20) | Pass | – |
| TC30 | Production build | Succeeds | `next build` succeeds (36 pages); `tsc` and ESLint clean | Pass | – |
| TC31 | Performance testing | Measured | See Performance | Pass (measured) | Lighthouse could not complete on the old build, so before/after is by page weight only; Lighthouse TBT on JS-heavy pages is an open item |
| TC32 | Existing pages still work | IT courses, PhD, IT services, about, apply, contact | All 200; course search and filters unchanged | Pass | – |
| TC33 | Mechanical pages reachable | From nav, homepage and footer | All 8 detail pages linked from the homepage nav and footer | Pass | – |

Brochure coverage (automated): every brochure program (MTC review, metallurgy for non-metallurgists, manufacturing processes, mechanical testing & metallography, heat treatment & field heat treatment, NDT, failure & root cause analysis, welding inspection, material selection, corrosion, API 571/577/580/588/579/510/570/653, PMI with XRF, field hardness testing, in-situ replica metallography), all six training-support items, the tagline and the brochure contact details appear on `/mechanical-engineering`.

## Performance

**Page weight** (gzip, HTML + JS + CSS, first visit, images excluded; measured with `scripts/page-weight.mjs`):

| Page | Before | After | Change |
|---|---|---|---|
| / | 260.0 KB (JS 227.5) | 258.1 KB (JS 216.5) | JS −11.0 KB, even with the new Mechanical section |
| /about | 237.9 KB (JS 209.7) | 241.4 KB (JS 208.4) | JS −1.3 KB |
| /courses | 251.9 KB (JS 228.7) | 244.1 KB (JS 217.2) | −7.8 KB |
| /courses/python | 274.1 KB (JS 251.1) | 275.1 KB (JS 248.7) | JS −2.4 KB |
| /contact | 291.0 KB (JS 269.4) | 283.1 KB (JS 257.5) | −7.9 KB |
| /mechanical-engineering | – | 298.4 KB | new |

**Lighthouse 12, mobile, default throttling** (new build, localhost):

| Page | Perf | A11y | Best practices | SEO | FCP | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| / | 77 | 96 | 75 | 100 | 2.1 s | 2.5 s | 620 ms | 0 |
| /courses | 86 | 95 | 75 | 100 | 1.7 s | 1.8 s | 500 ms | 0 |
| /mechanical-engineering | 82 | 97 | 71 | 100 | 1.9 s | 2.4 s | 570 ms | 0 |
| /contact | 74 | 96 | 79 | 92 | 3.4 s | 3.6 s | 120 ms | 0 |

Baseline Lighthouse on the old build could not be collected: Lighthouse runs take about 3 minutes per page on this machine, and the old build's runs failed. So no Lighthouse before/after claim is made.

Optimisations made:
- The hero, page transitions and internal-page headings use CSS animations, so the LCP text is visible in the HTML before JavaScript loads. Previously it was hidden until hydration.
- The statistics section is server-rendered, with a tiny counter that no longer uses Framer Motion.
- Course suggestions for the form are rendered on the server instead of shipping in the form bundle.
- Brochure images are cropped to WebP (3–42 KB each) and served through next/image as AVIF/WebP with lazy loading.
- The 3D scene stays homepage-only and dynamically imported.
- Every page is static except /contact.
- CLS is 0 on every page tested.

Open items:
- Total Blocking Time is 500–620 ms on JS-heavy pages (mostly framer-motion and React hydration under 4× CPU throttling).
- The next step would be replacing the remaining Framer Motion reveals with CSS/IntersectionObserver.
- /contact's lower score comes from the Google Maps iframe and the dynamic render.
- Best-practices scores of 71–79 come from the third-party map iframe and the localhost (no HTTPS) test.
