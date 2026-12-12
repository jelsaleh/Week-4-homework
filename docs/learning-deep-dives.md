# Learning deep-dives — to revisit (not blocking)

*Concepts Jasmine wants to come back to for a proper, hands-on, explain-like-I'm-5 walkthrough. Parked here on purpose so we can keep momentum now without losing them. None of these block the current homework.*

*Last updated: 2026-12-12 (Week 6).*

---

## 1. The software layers — what each one actually is (HIGH interest)
Parked 2026-12-12 while building the PenTest layer-map. The map in [`security/pentest-report.md`](../security/pentest-report.md) §3 lists five layers, but the definitions and the **"In OUR app"** column aren't fully clear yet:
- **Presentation / Service / Domain / Data Source / Database** — what happens at each, in plain words.
- **Which of our real files map to which layer** — e.g. why `lib/domain.ts` is "Domain," why `lib/supabaseClient.ts` is "Data Source," why Supabase's API counts as the "Service" layer when we wrote no backend.
- Goal: a clear mental model of the layered architecture, ideally with a simple diagram, so the PenTest (and the Week 6 research report) makes full sense. *This is also the exact thing the Week 6 research report dives into for one layer — so the deep-dive and the report reinforce each other.*

## 2. npm, packages, and `npm audit` (MED interest)
Previously confusing; Jasmine submitted Week 5 HW without the hands-on npm audit pass. To cover later:
- What **npm** is (the tool that installs the prewritten code libraries your app is built from).
- What a **package / dependency** is, and why your app inherits a weakness found in one.
- What **`npm audit`** does, and how the **CI gate** (it runs on every push and fails the build) protects us.
- See also the existing parked items: env vars / publishable vs secret keys, and the testing mental model.

## 3. Client-side vs server-side — WHY domain logic runs in the browser (HIGH interest)
Parked 2026-12-12. Jasmine wants a solid mental model of: what code runs *in the user's browser* (client-side) vs *on a server we control* (server-side); why our `lib/domain.ts` rules run client-side (because we shipped no backend); and why that means client-side code can never be trusted as a security boundary (the attacker controls the browser). This underpins "never trust the user" and the whole PenTest.

## 4. Keys & the connection — anon (publishable) vs `service_role` (HIGH interest)
Parked 2026-12-12. Not clear yet: what the Supabase keys are, why the **publishable/anon** key is safe to ship to the browser (it's bounded by RLS), why the **`service_role`** key must never leave the server (it bypasses RLS entirely), and how `lib/supabaseClient.ts` (the "Data Source" layer) uses them. Ties to the earlier parked item on env vars / publishable vs secret keys.

## 5. 🎯 End-of-homework: full guided walkthrough of the whole PenTest (Jasmine's explicit ask)
When the Week 6 homework is submitted, do a proper sit-down walkthrough of the finished PenTest: the five layers, the audit table, each finding, with plain-language explainers — so Jasmine ends with a genuinely clear mental model of the whole thing, not just a completed deliverable. **(2026-12-12: she rates her current understanding ~50% and says the mental models aren't clear. Plan a from-scratch, like-I'm-5 REBUILD — layers, client vs server, the keys, how a PenTest works — not a quick recap.)**

## 6. Security headers — what each one is (MED; came up as PenTest findings F1–F3)
Parked 2026-12-12. Clarify later, plainly: **Content-Security-Policy (CSP)**, **X-Frame-Options / clickjacking**, **X-Content-Type-Options (nosniff)**, **Referrer-Policy**, **Permissions-Policy** — what each does and why it matters. These are the three gaps the PenTest found (F1–F3); all fixed via `next.config.ts` headers.

## 7. Auth-policy settings — email confirmation, password policy, brute-force/rate-limiting (MED; PenTest findings F4–F6)
Parked 2026-12-12. Clarify later, plainly: what email confirmation does, what makes a strong password policy + MFA, and how brute-force protection / rate limiting works (account lockout + edge limits). These are PenTest findings F4–F6; fixed via Supabase Auth settings + Cloudflare/Vercel. Jasmine wants to understand what the "configuration edges" are after hand-in.

## 8. (Keep adding here as things come up)

---

*How we use this file: when we hit a concept worth understanding deeply but not urgent, we add it here in one line and move on. We schedule the actual walkthroughs when the homework pressure eases.*
