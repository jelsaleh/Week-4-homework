# Status & Gap Tracker — Week 4 build

*Live snapshot of where the build stands, and the gaps to close for a market-ready product. Last updated: 2026-12-09.*

> **Decision (2026-11-23):** prioritise **finishing the Week 4 homework** to catch up with the curriculum. The full **market-ready** product is deferred to **after the course (December)** — the gaps below are tracked so they can be closed deliberately, not forgotten.

---

## A. Week 4 homework — status

| Requirement (course definition of done) | Status |
|---|---|
| Next.js + Material UI, in the repo | ✅ Done |
| Sign up / log in works | ✅ Done |
| Data persists to Supabase & reads back | ✅ Done (auth + profiles) |
| **Each person sees only their own data (RLS)** | ✅ **Done & verified with two accounts** |
| ≥ 3 ADRs in `docs/adr/` | ✅ Done (4) |
| Database diagram in `docs/` | ✅ `docs/database-erd.md` |
| Golden thread works end to end (book → case → intake → portal) | ✅ Done & verified live (Alice/Bob) |
| Live on Vercel (public URL) | ✅ Done — tested on desktop + phone |
| Backlog tickets → Done | ✅ 10 shipped tickets in Done (Refs 1, 2, 4, 5, 11, 13, 58, 62, 79, 80); 3 remaining-scope tickets tracked (Refs 88–90) |
| Submission template + email teacher + repo submittable | ✅ Done — `Week 4 Coding Challenge/SUBMISSION.md` in repo + Notion submission page; repo public; emailed teacher |
| *(optional)* usability test | ⬜ Not yet |

## B. Homework finish — ✅ complete (2026-11-26)

1. ~~**Thin golden thread**~~ ✅ **Done** — write-side RLS added; book → case → intake → portal works and was verified live.
2. ~~**Deploy to Vercel**~~ ✅ **Done** — public URL live; tested on desktop + phone.
3. ~~**Submission**~~ ✅ **Done** — write-up (self-authored) in `Week 4 Coding Challenge/SUBMISSION.md` + a Notion submission page; repo made public; emailed to the teacher.

---

## C. Market-ready gaps to close after the course (December)

Nearly all of these are **already designed/deferred**, not missed. Grouped, with where each is tracked.

| Area | Gap to close | Tracked in |
|---|---|---|
| **Security — write-side RLS** | Full insert/update policies per table (we built read policies first) | this file · `security` skill |
| **Security — accounts** | Strong-password policy + **2FA/MFA**; re-enable **email confirmation** | build-scope §4.1 |
| **Security — platform** | DESC/ISR alignment, rate limiting, audit-log immutability | `regulatory-compliance-scope.md` §5 |
| **Data residency** | Move to **UAE-resident hosting** (re-run migrations on UAE infra) | ADR-0004, build-scope §5 |
| **Regulatory/licensing** | DHA facility license, EDE product clearance, NABIDH live integration, TDRA video vendor, compounding-pharmacy licensing | `regulatory-compliance-scope.md`, build-scope §3 |
| **Clinical governance** | Triage rules, labs gate, prescribing safety checks, clinical protocols | build-scope §2.2 |
| **Bilingual AR/EN + RTL** | Full translation + RTL pass (hooks are scaffolded) | build-scope §2.1 (T11) |
| **Accessibility (WCAG 2.2)** | Full audit (built per-screen as we go) | `accessibility` skill |
| **Payments + VAT, pharmacy dispensing, video** | Live providers wired at go-live | build-scope §3 |
| **Parked product ideas** | Pharmacy orders, reorders/follow-ups, product dosage guidance, products visibility | build-scope §4.1 |
| **Enterprise skill set** *(surfaced Week 5)* | Only 3 skills exist (security, reliability, accessibility). A market-ready app needs the full set — **privacy/PDPL**, **i18n (AR/EN + RTL)**, **QA/testing**, **observability**, **performance**, **incident response**, **API design**, **DB/migrations**, **documentation** — authored to a defined standard (use **OWASP**; compare against Morgan's skills). QA/testing fits Week 5 and can be written on-theme. | this file · skills-standard deliverable |

---

## D. Shipped thin — remaining scope tracked as tickets

Three Week-4 features shipped as a **working thin slice**; their fuller spec was deferred and is now tracked as its own backlog ticket (Status: Backlog · Type: Build · Release: MVP #1), so nothing we deferred is buried inside a "Done" card.

| New ticket | Shipped now (→ Done) | Remaining scope (new ticket) |
|---|---|---|
| **Ref 88** | Booking: *book → creates a Case* (Ref 79) | Pick a specific service/treatment. *(Time/scheduling already tracked as Ref 54.)* |
| **Ref 89** | Intake: *reason + symptoms* form (Ref 80) | Eligibility + contraindication screening — needs clinical governance |
| **Ref 90** | Intake *saved to the Case* (Ref 58) | Flag red flags to the clinician — needs clinical governance |

**Also tracked (engineering hardening, not a feature gap):**
- **Session token storage** — Supabase stores auth tokens in the browser's `localStorage` (fine for homework). Market-ready: move to httpOnly cookies / server-side auth to reduce token-theft (XSS) risk.
- **Automated browser (end-to-end) tests** *(surfaced Week 5)* — this week we test app logic automatically (Vitest) and check the live app in a browser **by hand** (the two manual test cases). Market-ready: automate those browser journeys with a tool like **Playwright** so they re-run on every push, not manually. → **ADR-0005** (accepted 2026-12-07); the browser/DB scenarios are written as visible *skipped* tests in `tests/domain.test.ts`.
- **Dependency vulnerabilities** *(surfaced Week 5)* — `npm audit` flagged **8 issues (7 moderate + 1 critical)**, all in **dev/build tooling** (ESLint's `minimatch` chain; `cross-spawn`, Windows-only), **none in the live patient app**. **Resolved 2026-12-04** via `npm audit fix` (safe, non-breaking) → **0 vulnerabilities**; tests still pass. Week 5 still adds an automatic `npm audit` **check** on every push to catch future ones (the count can rise on its own as new weaknesses are published). → `security` skill.
- **Account page data-loading** *(surfaced Week 5)* — the dashboard loads data in a `useEffect` that sets state; a strict lint rule (`react-hooks/set-state-in-effect`) flags it. Disabled for that one call with a comment (behaviour is correct). Market-ready: refactor to a cleaner data-loading approach (e.g. React Query / SWR, or a server component). → `reliability` skill.

---

## E. Manual-test findings — Week 5 Phase E (surfaced 2026-12-09)

Caught by running the two manual test cases by hand on the live app (see `docs/manual-test-cases.md`). This is the value of manual QA: defects the automated tests can't see.

| Ticket | Type | Finding | Plan |
|---|---|---|---|
| **BUG-01** | Build (defect) | **Dashboard doesn't reflect submitted intake.** After submitting intake, the case card still shows an "Add intake" button. Root cause: the dashboard reads the `cases` table only and never checks `intakes`, so it can't tell a case with intake from one without. Data saves correctly — this is a display/feedback gap. Risk: patient can't confirm submission and may submit twice. | ✅ **Fixed & verified 2026-12-09.** Dashboard now queries `intakes` (via `indexIntakesByCase`) and shows "Intake submitted" + summary instead of "Add intake"; guard test added in `tests/domain.test.ts`; verified live on localhost. |
| **UX-01** | Build (enhancement) | **Condense submit → dashboard flow.** Today it's a success screen plus a separate "Back to dashboard" button. Prefer: return straight to the dashboard with a clear, persistent success message. | Later (polish, not correctness). |
| **UX-02** | Build (enhancement) | **Show an intake summary.** After submitting, show the patient a short summary of what they submitted (reason + symptoms) on the case. | ✅ Delivered with the BUG-01 fix (summary now shown); richer formatting later. |
| **UX-03** | Product | **Require a completed intake before a case exists.** Don't let a consultation/case be created without a valid, completed intake (today booking creates an empty case up front). Needs a product + clinical decision. | Later — needs product/clinical decision. |
| **Minor** | Build (polish) | Brief visual flicker when a new case opens the intake form. | Low priority. |

---

**Bottom line:** the hardest, riskiest foundation (architecture, data model, security/RLS, auth) is **done and proven**. The Week 4 homework is **complete and submitted**. The market-ready path is **mapped and launch-gated** — ready to resume in December.
