# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary:** non-technical and semi-technical knowledge workers (marketing, sales and RevOps, customer success, operations and HR, finance and admin, product and project management). They are curious about AI but unsure how to apply it, want to save time and improve the quality of their work, worry about their skills falling behind, prefer practical guidance to theory, and care about using AI responsibly. Their AI proficiency ranges from beginner to intermediate.

**Also served** (same site, equal-weight paths): team leads and L&D, HR and Ops buyers at software and SaaS companies (roughly 100 to 5,000 staff, a range still to validate), and founders or product owners who need a digital product built or improved.

## Product Purpose

Bullah Labs is a product and engineering team that builds "technology with conscience" and helps people use technology, including AI, with more care. The company website gives a visitor three paths of equal weight:

1. **Learn it yourself:** Conscious AI, the free self-paced learning program (Tier 1 AI Fundamentals is free; Practitioner, Role Tracks and Team tiers are paid, with no public prices).
2. **Train your team:** Conscious AI for teams (Tier 4, B2B).
3. **Hire us to build:** studio services, from product development and engineering to AI automation, integrations, architecture and optimisation, education, and improving existing products.

A visit succeeds when the visitor finds their path and takes its next step: a lesson sign-up, a team enquiry or a project enquiry or booked call.

## Positioning

Core message: *Work smarter with AI. Stay relevant. Use it responsibly.* AI literacy means knowing when, why and how to use AI well, not only how to operate the tools. The differentiator is efficiency as a matter of conscience: use the minimum computation needed for a reliable result, and prefer rules, formulas and ordinary software where they beat generative AI. Three pillars: **Conscious Use**, **Trained Teams**, **Optimized Usage**. The same studio that teaches this builds software the same way, and every case study is read through an efficiency lens (right tool for the task, only the needed context, nothing done twice, checked before trusted).

Order of emphasis: productivity and practical skills first, then career resilience, then responsible and sustainable use.

## Operating Context

- Offices in Islamabad (Pakistan) and Stuttgart (Germany). Founded 2024. Founder: Tayyab Sohail (Founder & Lead Engineer).
- Visitors evaluate the site alongside their everyday AI tools (ChatGPT, Claude, Gemini, Copilot); the program teaches inside those tools.
- Enquiries come in through the contact form (Resend, Supabase, Google Sheets) and Cal.com bookings; lesson sign-ups go to `course_signups`.

## Capabilities and Constraints

- Next.js 15 App Router site; works with zero environment variables, and email, storage, analytics and booking switch on as keys are added.
- Routes: `/`, `/conscious-ai`, `/conscious-ai/teams`, `/upskilling`, `/services`, `/approach`, `/work`, `/work/[slug]`, `/about`, `/our-dna`, `/contact`, `/legal/*`. Pricing and careers stay retired.
- Content is data-driven: `src/data/*` and `src/i18n/dictionaries/*`. Positioning and program reference: `docs/brand/positioning-and-program.md`.
- **EN + DE parity is required:** every page and string ships in English and German (cookie-based switch).
- Lessons without a published video are listed as "coming soon".
- Analytics (PostHog) sets cookies only after consent.

## Brand Commitments

- Name: **Bullah Labs**. Program: **Conscious AI** (internal name: AI Optimization Program; the source docs' "Feinwerks" is not used).
- Logo: the whirling dervish mark (`public/brand/logo-mark.svg`, `logo.svg`).
- Brand palette per the Bullah Labs brand guideline and `AGENTS.md`: Deep Plum, Soft Blush and Dusty Rose. The visual rules are in `AGENTS.md`.
- Voice: plain, jargon-free, honest; claims are grounded and modest.

## Evidence on Hand

- Case studies in `src/data/projects.ts` / `projects.de.ts` (Brickfold, Rankloom, Bidnest and others), with covers in `public/work/`. Clients are confidential.
- Testimonials in `src/data/testimonials.ts`, attributed **by role and company type only** until each client approves their name.
- Program structure: tiers, modules and role tracks in the positioning doc and `src/data/lessons*.ts`.
- **Do not fabricate:** adoption figures, savings percentages or learner numbers for the program; any project figure not already in a case study; per-prompt environmental claims (talk only about the cumulative effect of unnecessary usage).

## Product Principles

1. **Three equal doors.** Learners, team buyers and founders each get a clear path; none is buried under another.
2. **Practical before theoretical.** Lead with what someone can do at work tomorrow, in plain language.
3. **Only true claims.** Every figure traces to a real case study or source; confidentiality is kept by default.
4. **Efficiency is conscience.** The minimum computation for a reliable result, and AI only where it earns its place, both in what we teach and in what we build.
5. **Bilingual by default.** English and German are equal citizens.
