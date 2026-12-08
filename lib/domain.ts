// Small, pure "build the data" helpers, lifted out of the screens so they can be
// tested on their own (Vitest). Each maps to a Week 2 BDD scenario. The screens
// import these, so the tests check the SAME code the app actually runs — no drift.

// Booking — Week 2: "a Case is created" owned by the signed-in patient.
// (The DB's write-RLS `with check` then verifies patient_id = auth.uid().)
export function buildCaseInsert(patientId: string) {
  return { patient_id: patientId };
}

// Intake — Week 2: "the pre-screen saves to my Case".
// Ties the answers to the right case and keeps them.
export function buildIntakeRecord(caseId: string, reason: string, symptoms: string) {
  return { case_id: caseId, answers: { reason, symptoms } };
}

// Sign-up — Week 2: "an account is created with the patient role".
// The user never picks a role, so sign-up only ever sends the name as metadata;
// the role is set by the database (always 'patient').
export function buildSignupOptions(fullName: string) {
  return { data: { full_name: fullName } };
}

// Shared UI helper: the short, friendly case label shown on screen.
export function caseLabel(caseId: string) {
  return caseId.slice(0, 8);
}
