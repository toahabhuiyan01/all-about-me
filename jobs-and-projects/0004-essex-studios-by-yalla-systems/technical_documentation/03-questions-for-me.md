# Questions that would make these docs stronger

Answer these and the documents go from "evidence-backed" to "convincing". Grouped by what they unlock.

---

## A) Numbers that turn "impact not found" into real outcomes

Every feature story ends with "Impact not found, ask me". Any of these would fix that:

1. **How many hospitals and staff use the admin console?** Per-feature: how many hospitals actively use appointment creation, rota scheduling, HIS integration?
2. **How many appointments are created per month?** And what share go through the override/guest paths you built?
3. **How many patients are on the mobile app?** Needed to size the no-show status work.
4. **Did the booking policy (`minimum completed bookings`) measurably reduce no-shows?** Any before/after number, even a rough one from a dashboard.
5. **Did session management reduce support tickets** of the "I'm locked out / logged in somewhere weird" kind?
6. **How many HIS-connected hospitals** are live, and what share of bookings now flow through the integration?
7. **What was the deploy frequency and failure rate before vs. after your CI/CD work?** Even "we went from manual weekly deploys to deploy-on-merge" is a strong line.
8. **How much of the nightly Playwright suite's flakiness was removed** by the Qatar timezone fix? Any reduction in false-alarm pages?
9. **Team size and your formal role.** Were you the auth-service owner, a senior engineer, a tech lead? This changes how the numbers read.
10. **Any incident you prevented?** Debugging stories with a real blast radius ("this would have double-booked X patients") are worth more than any line count.

## B) Verification of ambiguous commits

11. **`Doctor operations (#51)`, `Doctor and Nurse availability (#54)`, `Doctor or nurse unavailability (#55)`** — 2,524 / 2,089 / 1,516 lines, dated 2025-08-02. Yours, or squash-merges of teammates' work? These are your three biggest commits; if they're yours, they deserve their own story.
12. **`c13f3ce2`** — 1,538 lines titled only "chore" (2025-08-27). What was it?
13. **`4b9c21cb`** — you reverted "Refactor Session Management to Support Multi-Device Sessions" (1,447 lines). Was that your refactor? Why was it backed out, and what did you learn?
14. **The six bare `chore` commits** in the review service's first week (`99039fcb`, `6708f749`, `653dcd78`, `44376ca9`, `f66cf31a`, `5f0370ec`). Infrastructure, or something else?
15. **`bf1dc84`** "refactor: remove caching and notification logic" in booking (2026-10-17). Deleted functionality — superseded, or rolled back?
16. **Commit `49f33131` and the 2025-08-02 cluster** look like a single large delivery day. Was that one sprint push? What was the deadline?

## C) Collaboration and ownership

17. **Which of the 348 merged PRs did you actually author vs. merge on someone's behalf?** Git attributes merge commits to whoever clicked merge.
18. **How many PRs did you review?** Not visible in git history but often the single most impressive number for a senior role.
19. **Did you mentor or onboard anyone?** The E2E harness and CI templates you built across 5 repos look like platform work that other developers consumed — confirm that it was adopted, and by whom.
20. **The `hms-review-backend` handover** — you built the infrastructure then `askeelad` took over the reviews domain. Was that a deliberate handoff, and did you own deployment/reliability afterwards?
21. **Who owned the admin-web shell** (`app/dashboard`, shared UI, the Playwright suite)? You built the modules inside it, not the shell. Confirm the split so the docs don't overclaim.
22. **Did you write any design docs or RFCs** outside the repo — Notion, Confluence, Jira? The `pr-changes.md` file in auth-backend suggests you worked from acceptance criteria; if there are design docs, they are strong evidence.

## D) Architecture decisions worth explaining in interviews

23. **Why Postgres-backed sessions instead of pure Redis?** What did you trade away (latency, ops burden) and why was it worth it?
24. **Why Kafka plus Redis plus BullMQ** in the same platform? Was that a deliberate choice or inherited?
25. **The translation-table refactor** — was there a migration outage, or did you do it zero-downtime? How did you verify no data was lost across 25 paired migrations?
26. **The gender-restriction rollout** — it shipped with a feature flag and a default of `true`. Was that a customer requirement, a regulatory one, or a product decision?
27. **HIS credential encryption** — who chose the key management approach, and was it reviewed by anyone security-focused?
28. **What was the hardest bug you fixed on this platform?** The repos contain the fix but not the story — e.g. the stale-availability bugs, the slot-leak on reschedule, the midnight flake.
29. **What would you do differently?** Interviewers ask this. Anything in here you'd redesign — the event schema, the translation approach, the v1/v2 split?

## E) Context for framing

30. **What is the product actually called** and does it have public marketing? "Yalla HMS" / "Qatar Health" — a one-line description beats inferring from READMEs.
31. **Were the SCRUM-XXXX ticket numbers Jira?** Only 7 tickets appear in commit messages out of 2,096 commits — if there's a Jira board with your assigned tickets, that's a much better work inventory than commit messages.
32. **What's the timeline story?** 17 months continuous, peaking at 214 commits in Oct 2025. Was that a platform build-out phase followed by a maintenance phase? Recruiters read that curve and will ask.
