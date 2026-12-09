# Manual Test Cases — Week 5 QA

*Two test case scenarios, written and run by hand on the live app
(https://week-4-homework.vercel.app). Run date: 2026-12-09.*

These cover the end-to-end journeys that the automatic (Vitest) tests can't see,
because they need a real browser + live database.

---

## TC-01 — Sign up and reach the dashboard

- **Maps to:** Week 2 BDD — account creation ("an account is created with the patient role").
- **Pre-conditions:**
  - Not signed in.
  - On the live site.
  - Using a fresh email that isn't already registered.
- **Steps:**
  1. Open the live site and go to "Sign up".
  2. Enter a full name, a fresh email, and a password (at least 6 characters).
  3. Click "Sign up".
- **Expected result:** The account is created, I'm signed in, and I land on my
  dashboard showing "Welcome, &lt;name&gt;" with no cases yet.
- **Actual result:** Account created and signed in; landed on the dashboard
  showing "Welcome, thoms macaroni" with "No consultations yet." Confirmed in the
  browser Network tab: the `signup` fetch to Supabase returned data (1.93 KB) and
  the follow-up `profiles` and `cases` fetches succeeded.
- **Status:** Pass
- **Note:** First attempt failed with "Load failed" / no HTTP status because the
  free-tier Supabase database had auto-paused after inactivity. Resuming the
  database fixed it — this was an environment/hosting state, not an app bug.

---

## TC-02 — Book a consultation creates a case and opens intake

- **Maps to:** Week 2 BDD — booking ("a Case is created in the starting stage") +
  intake ("the pre-screen saves to my Case").
- **Pre-conditions:**
  - Signed in (continuing from TC-01), on the dashboard.
- **Steps:**
  1. On the dashboard, click "Book a consultation".
  2. Check that the intake form opens for the new case.
  3. Enter a reason for visit and current symptoms, then click "Submit intake".
  4. Go back to the dashboard.
- **Expected result:** A new case is created and listed under "Your cases"; the
  intake form opens for it; submitting shows an "Intake submitted" confirmation.
- **Actual result:** The scripted flow works: "Book a consultation" creates a new
  case and goes straight to its intake form; the form fills and submits; an "Intake
  submitted" success screen shows; and the new case is listed under "Your cases."
- **Status:** Pass (scripted steps) — with findings logged below.

### Findings surfaced during TC-02 (what manual testing caught)

- **BUG-01 (defect) — Dashboard doesn't reflect that intake was submitted.**
  After submitting intake, the case card on the dashboard still shows an "Add
  intake" button, as if no intake exists. Root cause: the dashboard loads from the
  `cases` table only and never checks the `intakes` table, so it can't tell a case
  with intake from one without. The data *is* saved correctly (the intake row
  exists) — this is a display/feedback gap, not data loss. Impact: a patient can't
  tell whether their intake went through, and could submit it twice.
  **Status:** ✅ Fixed & verified live on 2026-12-09 — the dashboard now shows an
  "Intake submitted" chip + a reason/symptoms summary, and an automated guard test
  was added in `tests/domain.test.ts` so the bug can't silently return.
- **UX-01 (enhancement) — Condense the submit → dashboard flow.** Today it's a
  success screen plus a separate "Back to dashboard" button (two steps). Prefer:
  go straight back to the dashboard with a clear, persistent success message.
- **UX-02 (enhancement) — Show an intake summary.** After submitting, the patient
  should see a short summary of what they submitted (reason + symptoms) on the case.
  **Delivered** as part of the BUG-01 fix (the submitted case now shows reason +
  symptoms); any richer formatting is later polish.
- **UX-03 (product) — Require a completed intake before a case exists.** Raised
  during re-test: don't allow a consultation/case to be created without a valid,
  completed intake (today, booking creates an empty case up front and intake is a
  separate step). Needs a product + clinical decision — e.g. create the case only
  on intake submit, or block "Book" until intake is done. Logged for later.
- **Minor — Brief visual glitch** when the new case opens the intake form (the page
  flickers once before settling). Low priority; note for later.
