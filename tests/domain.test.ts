import { describe, it, expect } from "vitest";
import {
  buildCaseInsert,
  buildIntakeRecord,
  buildSignupOptions,
  caseLabel,
  indexIntakesByCase,
} from "../lib/domain";

// Each test traces to a Week 2 BDD scenario. These check the plain-logic part
// (what data the app decides to send). The browser + database parts of each
// scenario are checked by hand in Phase E (manual test cases).

describe("Booking — Week 2: 'a Case is created'", () => {
  it("creates a case owned by the signed-in patient", () => {
    expect(buildCaseInsert("patient-1")).toEqual({ patient_id: "patient-1" });
  });
});

describe("Intake — Week 2: 'the pre-screen saves to my Case'", () => {
  it("ties the answers to the right case and keeps them", () => {
    const record = buildIntakeRecord("case-123", "headache", "mild fever");
    expect(record.case_id).toBe("case-123");
    expect(record.answers).toEqual({ reason: "headache", symptoms: "mild fever" });
  });
});

describe("Sign-up — Week 2: 'an account is created with the patient role'", () => {
  it("sends the full name and never lets the user choose a role", () => {
    const options = buildSignupOptions("Aisha Khan");
    expect(options.data.full_name).toBe("Aisha Khan");
    // role is set by the database (always 'patient'), never by the sign-up form.
    expect(options.data).not.toHaveProperty("role");
  });
});

describe("Case label shown on screen", () => {
  it("shortens the case id to 8 characters", () => {
    expect(caseLabel("abcd1234efgh5678")).toBe("abcd1234");
  });
});

// Regression guard for BUG-01 (found by hand in Phase E): the dashboard used to
// show "Add intake" for EVERY case because it never matched cases to intakes.
// This checks the matching logic so that bug can't silently come back.
describe("Dashboard intake status — BUG-01: a submitted intake must read as submitted", () => {
  it("marks a case that has an intake, and leaves one without it unmarked", () => {
    const byCase = indexIntakesByCase([
      { case_id: "case-with", answers: { reason: "headache", symptoms: "fever" } },
    ]);
    // Found → the dashboard shows "Intake submitted" + summary.
    expect(byCase["case-with"]).toEqual({ reason: "headache", symptoms: "fever" });
    // Not found → the dashboard still shows "Add intake" (the bug was showing it for ALL).
    expect(byCase["case-without"]).toBeUndefined();
  });

  it("treats a missing answers payload as an empty intake, not a crash", () => {
    const byCase = indexIntakesByCase([{ case_id: "c1", answers: null }]);
    expect(byCase["c1"]).toEqual({});
  });
});

// --- Honestly skipped: these NEED a real browser + live database, which Vitest
//     cannot see. They are verified by hand in Phase E, and tracked for Playwright
//     (automated browser tests) as a market-ready gap. Shown as "skipped", never faked green.
describe("Needs a real browser + database — checked by hand (Phase E)", () => {
  it.skip("a patient sees ONLY their own cases (database RLS)", () => {});
  it.skip("booking while signed out routes me to sign-up", () => {});
  it.skip("signing up with an existing email routes me to log in", () => {});
});
