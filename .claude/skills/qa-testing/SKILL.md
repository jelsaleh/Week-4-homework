---
name: qa-testing
description: Apply quality-assurance and testing practices whenever writing, reviewing, or changing code, tests, or CI checks. Ensures the app does what the requirements say, keeps working as it changes, and that broken code cannot reach users.
---

# QA / Testing

Enterprise software must do what its requirements say, and keep doing it as the code changes. Build quality in continuously: write checks from the requirements, run them automatically on every change, and never let failing code reach users. Testing is not a final phase — it is part of the definition of "done".

## When this applies
Any time you write or change app logic, write or review tests, set up CI checks, or decide what to verify before shipping a feature.

## Rules
- **Test from the requirements.** Turn use cases, acceptance criteria, and BDD (Given/When/Then) scenarios into concrete tests — don't invent coverage at random.
- **Follow the testing pyramid.** Many fast **unit** tests, fewer **integration** tests, a few **end-to-end** tests. Keep the suite fast and trustworthy.
- **Make logic testable.** Keep decision logic in small, named, pure functions, separated from UI and I/O, so it can be checked on its own.
- **Tests must be deterministic.** Same input → same result, every run. No reliance on real time, network, or ordering; control or fake those.
- **Never fake a pass.** If something can't be checked automatically yet (needs a real browser/database), mark it **skipped with a reason** and cover it with a manual test — don't assert a false green.
- **Test failure, not just success.** Cover error paths, empty/invalid input, and access-control rules (e.g. a user must not reach another user's data), not only the happy path.
- **Run checks automatically on every push** (CI), and make a failing check **block** the change. Quality gates, not optional.
- **A check that should fail must actually fail.** Prove the gate works by seeing it go red on a real break.
- **Keep tests readable and traceable.** Name each test for the behaviour it protects and, where possible, the requirement it came from.
- **Record manual tests.** For by-hand checks, write the pre-conditions, steps, expected result, and actual result.

## Checklist before shipping
- [ ] Tests trace to real requirements (use cases / BDD scenarios)
- [ ] Unit / integration / e2e balance follows the pyramid; the suite runs fast
- [ ] Error paths, edge cases, and access-control rules are covered
- [ ] No fake-green: un-automatable cases are skipped-with-reason + covered manually
- [ ] Checks run in CI on every push and block on failure
- [ ] A deliberately broken check was shown to actually fail
