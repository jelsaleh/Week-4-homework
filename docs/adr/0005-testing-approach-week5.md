# ADR-0005: Testing approach for Week 5 (what we check automatically, and how)

## Date and status
2026-12-07. **Accepted.**

## Context
Week 5 adds automatic checks (CI) built from our Week 2 use cases + BDD scenarios. But the app is thin: React screens that call Supabase directly, with the important rules enforced in the **database** (RLS, triggers, column defaults), not in standalone app logic. Our test runner is **Vitest**, which runs in Node — **no browser, no live database** — so it cannot directly observe "a row appears in the database" or a click-through journey.

## Options
- **A — Unit-test small pure logic lifted from the screens** (Vitest). Fast, stable, honest; needs a light refactor to give that logic a name. Can't cover browser/DB behaviour.
- **B — Component/integration tests with a mocked Supabase** (React Testing Library + jsdom + mocks). Closer to the UI, but heavy setup, more fragile, steep for a beginner; mocks can drift from reality.
- **C — Automated end-to-end browser tests** (Playwright) against the live app. Most realistic; slowest, most setup and maintenance.

## Decision
For Week 5: **Option A now.** Lift the few "build the data" steps out of the three built screens (booking → case, intake → case, sign-up metadata) into one shared `lib/domain.ts`, and Vitest-check those, each traced to a Week 2 BDD scenario. Scenarios that genuinely need a browser or live database are written as **skipped** tests (visible, each with a reason) and covered by the **two manual test cases** (Phase E). **Playwright (Option C) is deferred** as a tracked market-ready gap. Option B is not used — complexity outweighs value for this thin app right now.

## Consequences
- Real, fast checks run on every push; the refactor also improves separation of logic from UI (maintainability). App behaviour is unchanged — verified: `npm test` → 4 passed / 3 skipped, `npm run build` passes.
- Coverage is deliberately partial: browser/DB journeys are checked **by hand** this week, not automatically → tracked gap (Playwright) in `docs/status-and-gaps.md`.
- Pipeline wiring (skills gate + `npm audit` running on every push) is Phase D; this ADR is about the testing *strategy*, not the pipeline file.

**Related:** Week 5 homework; `docs/status-and-gaps.md`; ADR-0003 (Supabase).
