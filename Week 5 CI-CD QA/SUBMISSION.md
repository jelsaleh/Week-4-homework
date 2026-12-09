# Week 5 — CI/CD & QA: Submission

<!--
  HOW TO USE THIS FILE (Phase F — your reflection, no AI):
  - [VERIFIED 2026-12-09] Checked against the Week 5 homework page
    ("Week 5 Coding Challenge - Build a CI/CD Pipeline"). It asks for a filled-out
    Submission Template: Links + Documents + What I Did + What I Learned.
  - The "Links" section is pre-filled with facts. Click each one to confirm it opens.
  - Write the "What I Did" and "What I Learned" sections YOURSELF, in your own words.
  - The bullet prompts under each section are just memory-joggers — delete them as you write.
  - HOW TO SUBMIT: save this file in the repo (done) AND email it, with the links
    filled in, to mdenner@techfleet.org.
-->

## Links
- **GitHub repository:** https://github.com/jelsaleh/Week-4-homework
- **Live app (Vercel):** https://week-4-homework.vercel.app
- **CI/CD pipeline (the workflow file):** https://github.com/jelsaleh/Week-4-homework/blob/main/.github/workflows/ci.yml
- **CI runs (GitHub Actions):** https://github.com/jelsaleh/Week-4-homework/actions
- **Automated tests:** https://github.com/jelsaleh/Week-4-homework/tree/main/tests
- **Testing-approach decision (ADR-0005):** https://github.com/jelsaleh/Week-4-homework/blob/main/docs/adr/0005-testing-approach-week5.md
- **Manual test cases:** https://github.com/jelsaleh/Week-4-homework/blob/main/docs/manual-test-cases.md
- **Status & gap tracker:** https://github.com/jelsaleh/Week-4-homework/blob/main/docs/status-and-gaps.md

## Documents
- **Notion Product Backlog:** https://app.notion.com/p/ac250c9e70674746a0c80497a647d0db?v=5c91db9edabb4456b7e5435dcd8fbb3d
- **Any other document links:** <!-- optional -->

## What I Did

I gave Claude Week 5 lecture, homework, and also connected it to my Week 4 repo in a new chat, and also the backlog in Notion (that stores the BDD scenarios). We decided the pipeline checks - taken from the BDDs in the backlog - so it would run lint, typecheck, test and security audit. This was done on a local branch. Claude decided against Playwright and we went with Vitest to create the unit tests to test the logic, rather than have automated browser testing. To create the unit tests, and to avoid testing the screens and the database calls, the decision-logic was put into testable files, and tested that logic. The BDDs that required a browser and live database were skipped since it would require Playwright which didn't seem appropriate for this point of the project. This decision was also recorded in ADR-0005.

Then the Claude skills that were created in Week 1 were tested and gate-checked to make sure that if a skill was broken it would trigger an error in the CI. Claude did this by messing up the front matter, which did trigger a CI error. We also created a new QA skill, and logged the full enterprise skill set as a tracked gap.

We then ran 2 test cases on the live app manually. The sign up should take me to the dashboard, there was an issue here and we ended up troubleshooting via the console and network tabs, and realized it was because Supabase had paused the database, so it was triggering a no response. Resuming the Supabase database fixed the issue. The second test case was the book consultation button should create a case and intake form. This worked however, we encountered an issue that even though the user had filled out an intake form, the dashboard still showed "Add intake" in that particular case. So that was fixed and we made a few UX changes too. Claude added a regression guard test - something that stays on guard for this particular bug and makes sure it is flagged in the future.

Everything was committed, pulled from the local branch to main and merged.


## What I Learned

CI/CD helps move agile along, to continuously test and deliver and iterate. Having automatic checks helps to catch errors before they reach the users.

There's a time for manual tests too and that should always be part of the process. Even if logic passes, there may be an undesirable UX experience still present in the interface

Working in local branches is helpful to have a sandbox and safe space to work an experiment in before merging the final result to main
