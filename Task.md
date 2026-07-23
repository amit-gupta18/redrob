# Task: Accredian Enterprise Page Clone — Robylon FSD Intern Assignment

**Deadline:** 48 hours from receipt
**Reference:** https://enterprise.accredian.com/
**Submission form:** Google Form (link in email)

---

## 0. Setup (Hour 0–1)

- [ ] `npx create-next-app@latest accredian-clone` — App Router, TypeScript, Tailwind
- [ ] Init git repo, push empty scaffold to GitHub immediately (so commit history shows real progress, not one dump)
- [ ] Connect repo to Vercel (deploy the scaffold first — confirms pipeline works before you've built anything)
- [ ] Set up folder structure: `components/`, `components/sections/`, `lib/`, `app/api/`

---

## 1. Sections to Build (based on reference site content)

Reference site is a B2B enterprise-learning landing page. Sections observed:

- [ ] **Navbar** — logo, nav links, CTA button ("Book a Demo" / "Talk to us"), mobile hamburger menu
- [ ] **Hero** — headline ("Upskill Your Workforce at Scale"), subtext, primary CTA
- [ ] **Value props / feature grid** — curated programs, live mentorship, real-time analytics (3–4 cards)
- [ ] **"Why Accredian Enterprise" / differentiators** — IIT/IIM partnerships, custom curriculum, certifications
- [ ] **Process / how it works** — map skill gaps → co-create journey → onboard teams → track ROI (likely a 4-step horizontal or vertical stepper)
- [ ] **Analytics/dashboard showcase** — completion rates, ROI reporting (can mock with a static image or simple chart component)
- [ ] **Testimonials** — 2–3 quotes from L&D leaders/CHROs, carousel or grid
- [ ] **Global reach** — distributed teams, multi-timezone support (stat/badge row)
- [ ] **Final CTA banner** — "Talk to us" / lead capture
- [ ] **Footer** — links, social, contact

> Don't chase pixel-perfect — the brief explicitly says structure and clarity matter more than exact matching.

---

## 2. Component Architecture (reusability is graded)

- [ ] `Navbar.tsx`
- [ ] `Footer.tsx`
- [ ] `Hero.tsx`
- [ ] `FeatureCard.tsx` (reused across value-props and differentiators sections)
- [ ] `StepItem.tsx` (reused in process/how-it-works)
- [ ] `TestimonialCard.tsx`
- [ ] `StatBadge.tsx`
- [ ] `CTASection.tsx`
- [ ] `Button.tsx` (shared primary/secondary variants)
- [ ] Keep content (headlines, testimonial text, feature copy) in a `lib/content.ts` data file, map over it in components — this is what "reusable components" actually means to evaluators, not just visual repetition

---

## 3. Functional Requirements

- [ ] Responsive breakpoints: mobile (<640px), tablet, desktop — test at 375px and 1440px minimum
- [ ] Smooth scroll navigation from navbar links to sections (`scroll-behavior: smooth` or `next/link` with anchor + `scroll-margin-top`)
- [ ] Mobile nav menu (slide-in or dropdown), closes on link click

---

## 4. API Integration (mandatory) + Bonus Lead Form

- [ ] Build `app/api/lead/route.ts` — POST endpoint accepting name/email/company
- [ ] For now: log to console / write to a local JSON or in-memory store (real DB is bonus, not required)
- [ ] Lead capture form component wired to this route — covers both the mandatory API requirement and the bonus point in one build
- [ ] Basic client-side validation (required fields, email format)

---

## 5. AI Usage Log (fill in as you go — required in README)

Keep a running note of:
- Which sections/components AI helped scaffold vs. which you wrote/restructured yourself
- Any AI-suggested code you rejected or rewrote, and why
- This should read as genuine, specific — not a generic "AI helped me code faster" line

---

## 6. README.md — Final Deliverable Structure

- [ ] Setup instructions (clone, install, run dev, env vars if any)
- [ ] Approach taken (section breakdown, component decisions, why you structured it this way)
- [ ] AI usage explanation (pull from your running log in step 5)
- [ ] What you'd improve with more time (be specific: e.g. "add Framer Motion scroll animations", "real DB instead of in-memory store", "CMS-driven content instead of static data file")

---

## 7. Pre-Submission Checklist

- [ ] Live Vercel link loads correctly, no console errors
- [ ] Test on an actual mobile device or Chrome device toolbar, not just resizing desktop window
- [ ] GitHub repo is public (or invite the reviewer if private)
- [ ] README complete
- [ ] Submit via the Google Form
- [ ] Submissions are reviewed on a rolling basis — don't sit on a finished build, submit as soon as it's ready rather than polishing until the deadline