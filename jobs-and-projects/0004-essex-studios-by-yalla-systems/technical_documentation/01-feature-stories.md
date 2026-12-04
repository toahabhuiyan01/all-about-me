# Document 1 — Feature Stories

> **Scope:** 2,096 non-merge commits by `Toaha Bhuiyan <67577253+toahabhuiyan01@users.noreply.github.com>` across 6 repos, 2025-06-28 → 2026-11-07. Stories are grouped by workstream, ordered by impact, not by date.

## Three-line overview

I was one of two engineers who built the Yalla HMS platform's core: I own the **auth microservice** (69% of its commits) and co-led the **admin web console** (30%, largest of 15 contributors). My work spans the full stack — Postgres/TypeORM schemas and migrations, NestJS APIs, Next.js admin UI, background jobs, and the CI pipelines that ship them. I also bootstrapped the review microservice from an empty NestJS starter into a deployed service.

---

### Session management & device limits  ·  New feature  ·  Feb 2026 – Nov 2026

- **One-liner:** Replaced ad-hoc refresh tokens with a real session table, so each login is a tracked device that can be listed and revoked.
- **Problem:** Tokens had no identity. A user could not see where they were logged in, could not revoke a stolen device, and admins had no way to force a logout. Session state was scattered across Redis keys.
- **What I did:** Designed a `Session` entity keyed on `deviceIdentifier` with a device cap (5) and role-based expiry; moved refresh tokens to hashed UUIDs in Postgres with Redis activity caching; added a cron cleanup job plus an admin API to list/revoke any user's sessions; built the matching admin UI with an expiry countdown notice.
- **Outcome:** Users and hospital admins can now see and end active devices. Impact not found, ask me (no incident or adoption numbers in the repo).
- **Evidence:** `6a15b308`, `8fb760ce` (auth); `8502c6de`, `5cf9f1bd`, `26ff065e`, `77fe4e84` (admin). Files: `src/session/session-utils.service.ts` (421 lines), `entities/Session.ts`, `components/reusable/SessionExpirationNotice.tsx`, `utils/auth/TokenRefreshService.ts` (601 lines).

### Service management module  ·  New feature  ·  Jul 2025 – Oct 2026

- **One-liner:** The core "what the hospital sells" module — the catalogue of doctor, nurse, and machine services that everything else books against.
- **Problem:** Nothing existed. Services needed to be creatable, priceable, assignable to staff and rooms, filterable, and safe from cross-hospital access.
- **What I did:** Built the module end-to-end: entities, DTOs, FGA authorization, auto-generated service IDs (`MAC`/`NURS` prefixes with roman-numeral dedupe), staff and machine association, nurse "plan B" fallbacks; then v2 paginated endpoints and a split into operations/query/utils services when the file outgrew itself; built the 4,000-line admin form and table.
- **Outcome:** Became the busiest endpoint surface in auth — 143 of 154 commits in `src/service` are mine. Impact not found, ask me.
- **Evidence:** `a1d17f77`, `f2c59c35`, `cffa5de1`, `4ce07a06`, `ff47237a` (auth); `6509e6cc`, `8301644c` (admin). Files: `src/service/services.service.ts`, `components/service/service-form.tsx`.

### Appointment creation & calendar  ·  New feature  ·  Sep 2025 – Oct 2026

- **One-liner:** The multi-step booking flow hospital staff use to put a patient in a chair, including the escape hatches for slots the algorithm refuses.
- **Problem:** Staff could only see appointments, not create them. Real reception work also breaks the rules — backdating, squeezing someone in, booking a guest with no account.
- **What I did:** Built the 5-step wizard (patient → service → resource → time → confirm) with live availability, then added "override" mode that bypasses resource validation for past or custom slots; added guest booking, phone/email patient lookup, gender-aware slot filtering, and the no-show/checked-in status set; moved the entry point onto a calendar toolbar.
- **Outcome:** 92 of 165 commits in `components/appointment` are mine — the module's foundation and most of its functionality. Impact not found, ask me.
- **Evidence:** `167bc2bc`, `787f541e`, `8a0ff107`, `df2f8a0e`, `c8eef13e`, `3a1eff48`. Files: `components/schedule/calendar/appointment/AppointmentCreate.tsx`, `components/appointment/steps/*`.

### HIS integration (external hospital system)  ·  New feature / Integration  ·  Jul 2026 – Nov 2026

- **One-liner:** Connected our booking engine to hospitals' own legacy systems (QDHealth) so a Yalla booking lands in the hospital's real appointment book.
- **Problem:** Hospitals already run their own software. Without a two-way link, staff would double-enter every appointment and availability would drift.
- **What I did:** Built the integration client (656 lines) with automatic token refresh; built patient self-registration against HIS with encrypted credential storage — credentials are decryptable, not hashed, because outbound HIS login needs the originals; added idempotent registration so a REGISTERED patient is never re-sent; built fuzzy typo-tolerant name matching for mapping our entities to theirs, then optimized it with a single Fuse index and memoized pairs.
- **Outcome:** Cross-hospital bookings and patient sync now work end-to-end, including HE/AR phone fallbacks and dynamic appointment duration. Impact not found, ask me.
- **Evidence:** `2701d2c2`, `95c07f08`, `963928c0`, `93da01b1`, `11b513a2`, `b797bcfa`, `b4460055`, `fc9ca88b` (booking); `a174b1b0`, `0a671e8a` (admin). Files: `src/integration/integration.service.ts`, `src/integration/his-patient-credential.service.ts`, `src/external-hospital-mapping/autofill.service.ts`.

### Rota, availability & leave management  ·  New feature  ·  Aug 2025 – Oct 2026

- **One-liner:** Staff shift scheduling — who works when, which machine or room they're on, and when they're on leave.
- **Problem:** Availability was a flat list of days with no notion of weeks, copies, overlaps, or machine assignment. Booking could not answer "is this nurse free at 3pm on the 14th of next month".
- **What I did:** Built the rota module with weekly scheduling, copy-to-weeks, and a normalized weekly summary endpoint; extended it to room rota and then machine rota with overlap detection; wrote utilities to merge and split recurring time ranges across weeks; built the overlap-overwrite event publishing so a rota change invalidates availability downstream; built the admin month-grid picker and leave table.
- **Outcome:** 83% of `src/rota` and 87% of `src/unavailability` commits are mine. Impact not found, ask me.
- **Evidence:** `4df67e8f`, `88251058`, `6d1b4d56`, `c99ce6ba`, `204099d9`, `80555ba8` (auth); `af5f2a29`, `709a9404`, `02f944dc`, `2a369601` (admin). Files: `src/rota/rota.service.ts`, `src/unavailability/room-rota.service.ts`, `utils/availability-overwrite-utils.ts`.

### Authentication core: OTP, 2FA, social login  ·  New feature  ·  Jun 2025 – Oct 2026

- **One-liner:** Every way a user gets into the platform: email/phone password, OTP, Google, Apple, and a second factor for admins.
- **Problem:** The auth service was a NestJS skeleton. It needed registration, login, refresh, password reset, and stronger guarantees for privileged accounts.
- **What I did:** Built OTP issuance and verification on Redis with TTL and resend limits; built forgot/reset password and passwordless OTP login; integrated Google and Apple social login (including Apple's redirect flow) and later the "set password" path for social-only users; added mandatory 2FA for privileged roles; added client-platform validation so mobile and web tokens are not interchangeable.
- **Outcome:** 90 of 116 commits in `src/auth` are mine. Impact not found, ask me.
- **Evidence:** `8d60a6ca`, `c6011057`, `2d5cab7e`, `62473547`, `942f7738`, `4a2a5c7a`, `30cb2bd8`. Files: `src/auth/auth.service.ts`, `src/auth/otp.service.ts`.

### Review microservice — greenfield build  ·  New feature / Infra  ·  Nov 2025 – Dec 2025

- **One-liner:** Took an empty NestJS starter and turned it into the deployed service that stores patient reviews of doctors, nurses, and machines.
- **Problem:** The repo was `initial commit` and nothing else. It needed a database, auth, health checks, containers, pipelines, and the review domain.
- **What I did:** Built the platform layer in the first 8 days: TypeORM + Postgres, JWT/IAM guard, Redis store, health checks, Docker/Docker Compose, Doppler secrets, PR-check and EC2 deploy workflows, Swagger. Then built the review API: entities, DTOs, `ReviewStats` aggregate entity, filtering and pagination, and E2E tests wired into CI with a Postgres service.
- **Outcome:** The service shipped and other developers built on it. You wrote 55 of 130 commits (42%), all of the initial infrastructure, and remained the deployment owner. Impact not found, ask me.
- **Evidence:** `3aab32f7`, `e46866e1`, `72c749d9`, `e4933eb5`, `4870a173`, `b020ec16`, `e0ab949`. Files: `src/reviews/*`, `entities/Review.ts`, `entities/ReviewStats.ts`, `.github/workflows/*`.

### Multi-language refactor (Arabic + English)  ·  Refactor  ·  Jan 2026 – Oct 2026

- **One-liner:** Moved every user-facing name and description out of single columns into proper translation tables, so the platform is genuinely bilingual and RTL-correct.
- **Problem:** Entities had `name`, `nameAr`, `cityAr`, and similar pairs. Adding a third language was impossible, sorting broke in Arabic, and half the admin screens had no Arabic at all.
- **What I did:** Introduced eight `*Translation` entity classes (hospital, department, service, machine, machine-group, banner, user, maintenance) with per-language uniqueness; wrote the paired migrations — create table, then backfill existing English text — for each entity; converted APIs to return translation arrays and made admin forms submit them transactionally; rolled RTL and Arabic-first layout through the service, machine, staff, and leave screens.
- **Outcome:** 49 commits in auth-backend and 49 in admin-web, plus 13 dedicated translation migrations. Impact not found, ask me (no locale-usage numbers in the repo).
- **Evidence:** `68d6742d`, `e6cd54ec`, `6a8ee9c1`, `b1d30eda`, `e8ea540e`, `99cdd53a` (auth); `43ec23b7`, `9e2a7453`, `7420efee`, `0e15acbe` (admin).

### Booking policy & quotas  ·  New feature  ·  Oct 2025 – Feb 2026

- **One-liner:** The rules engine that decides whether a patient is allowed to book at all.
- **Problem:** Anyone could book unlimited appointments. Abusive or accidental no-shows had no consequence, and there was no per-role monthly cap.
- **What I did:** Built the policy module: user verification state, configurable monthly quota limits, and a "minimum completed bookings" rule that blocks new bookings until a patient actually attends some; wired it to a feature flag so it could be rolled out safely; published a `COMPLETED_MIN_BOOKINGS` event to auth so onboarding state stays in sync; added standardized error codes so the UI can react to each rejection reason.
- **Outcome:** 33 of 36 commits in `src/booking-policy` are mine. Impact not found, ask me.
- **Evidence:** `ed74942e`, `f924d315`, `c8729da0`, `8c145ff2`, `dfa76ffe`, `1b7545d2`, `60b9dacd`.

### Booking reschedule  ·  New feature  ·  Sep 2026 – Oct 2026

- **One-liner:** Moving an existing appointment to a new slot without losing or duplicating it.
- **Problem:** Rescheduling was cancel-and-rebook. Slots leaked, the old resource stayed blocked, and there was no audit trail.
- **What I did:** Added a dedicated reschedule endpoint and DTO with status checks (you can't reschedule a cancelled appointment); wrapped the swap in a transaction that always releases the old slot and re-acquires the new one; emitted reschedule events for downstream consumers; handled the HIS side where the appointment must be moved in the external system too.
- **Outcome:** Slot leaks on reschedule were removed by design — the release is now unconditional. Impact not found, ask me.
- **Evidence:** `02a8d215`, `e3ba97f1`, `abb2fbe5`, `8e76c031`, `0385303b`. Files: `src/booking/booking-slots.service.ts` (`rescheduleBooking`).

### E2E test infrastructure  ·  Testing  ·  Dec 2025 – Nov 2026

- **One-liner:** Built the integration test harness the auth service runs in CI, so that a change to booking, rota, or staff logic fails a test instead of failing in production.
- **Problem:** There was effectively no end-to-end coverage. Tests that did exist needed a human, a running stack, and manual cleanup.
- **What I did:** Created 31 test files from scratch — the bootstrap harness (`create-e2e-test.ts`), per-domain seed/cleanup utilities (hospital, staff, machine, room, service, session), a `TestDataRegistry`, a mock module set for third-party services, and spec suites covering auth, session, staff, service, rooms, machines, machine groups, hospital, department, profile, and rota; wired them into CI with ephemeral Postgres, Redis, and OpenFGA.
- **Outcome:** You are the majority author of 12 of the 16 E2E spec files (100% of `auth.e2e-spec.ts` and `medical-member-rota.e2e-spec.ts`), and contributed ~14,300 of the ~15,800 lines in `test/`. Impact not found, ask me.
- **Evidence:** `b462b976`, `121d662d`, `d1ad5c92`, `5cda1ce5`, `b5f74cd7`, `e29f214e`, `f892f822`. Files: `test/utils/create-e2e-test.ts`, `test/utils/test-data-registry.ts`, `test/*.e2e-spec.ts`.

### CI/CD & release pipelines  ·  Infra/DevOps  ·  Jul 2025 – Sep 2026

- **One-liner:** Made "it works on my machine" stop being the deployment strategy across all six repos.
- **Problem:** Deployments were manual, version numbers were hand-edited, and broken builds reached `dev`.
- **What I did:** Built the pipeline templates reused across repos: PR check (lint + build + test), automatic semantic version bump, EC2 deploy on merge, and Doppler-backed secrets; made deploy depend on a passing Playwright run rather than the push itself; built the Playwright workflow with the official container image and a nightly schedule, plus a 245-line notification script that posts Adaptive Cards to Microsoft Teams with failed/flaky spec counts and truncation; did the equivalent for iOS via Fastlane.
- **Outcome:** Every repo in the workspace has a pipeline you authored. Impact not found, ask me.
- **Evidence:** `e46866e1` (review), `9f7c9459` (auth), `4bb0fe44` + `0bd23e62` + `5c09ce2d` (admin), `8ecf25b2` (notification), `ca0495d2` + `1a9c4eb3` (mobile). Files: `.github/workflows/*`, `scripts/notify-playwright.mjs`.

### Feature flag platform  ·  New feature  ·  Aug 2025 – Sep 2026

- **One-liner:** A way to turn features on per-environment without redeploying.
- **Problem:** Shipping anything risky meant a deploy, and rolling back meant another deploy.
- **What I did:** Built the flag module (CRUD, Redis caching, value-based rather than status-based flags, parent/child hierarchy with circular-dependency detection and cascade delete); restricted writes to super admins; seeded defaults via migration; built the admin QA-tools UI consuming it; and mapped flags in booking, admin, and mobile so the same flag means the same thing everywhere (including the gender-restriction rollout and the mobile visibility toggles).
- **Outcome:** 15 of 20 commits in `src/feature-flag` are yours. Impact not found, ask me.
- **Evidence:** `d641b54a`, `61d13a1a`, `0a93b040`, `95778324` (auth); `a6870d11` (admin); `2c22ee2b` (mobile).

### Machine group module  ·  New feature  ·  Sep 2025 – Sep 2026

- **One-liner:** The grouping layer between "hospital department" and "individual machine" — e.g. a fleet of identical MRI units.
- **Problem:** Machines existed as a flat list with no way to treat like units as one bookable resource, no department binding, and no safe way to delete a group without orphaning machines.
- **What I did:** Built the module with department association enforced, grouped-by-department response shape, image upload, and brand support; later migrated brand into the translation table; made deletion safe by offering an optional "transfer existing machines to another group" path instead of failing or cascading.
- **Outcome:** 96% of `src/machine-group` commits are yours. Impact not found, ask me.
- **Evidence:** `c0513c75`, `ebbc979e`, `af4b3fee`, `7b8dae93` (auth); `b8f68fdf`, `5c275698` (admin).

### Event-driven cache invalidation  ·  Architecture  ·  Sep 2025 – Aug 2026

- **One-liner:** Stopped the booking service from serving stale availability after someone edited a rota, machine, or service.
- **Problem:** Booking cached service and resource metadata aggressively. Every edit in auth was invisible to booking until the TTL expired, so staff saw and booked slots that no longer existed.
- **What I did:** Defined domain event enums for staff, machine, service, hospital, and room changes; added publishers on the auth side for every entity mutation; built the consumer-side cache-invalidation service in booking with per-entity handlers; extended it to availability-restored events on unavailability deletion and to user-delete events; made event publishing best-effort with `Promise.allSettled` so a broker hiccup cannot fail a write.
- **Outcome:** Eliminated a whole class of "I changed it and booking didn't notice" bugs. Impact not found, ask me.
- **Evidence:** `f03f0b51`, `28ef7786`, `4aa03d38`, `979c060a`, `c4c09235` (booking); `5aff55b7`, `00147900` (auth). Files: `src/message-broker/cache-invalidation.service.ts`, `src/message-broker/rota-event-handler.service.ts`.

### Gender-based booking restrictions  ·  New feature  ·  Jun 2026 – Jul 2026

- **One-liner:** Some services must be delivered by a same-sex practitioner; this enforces that across the data model, the API, and the booking algorithm.
- **Problem:** Gender sensitivity existed as a loose field nobody enforced consistently. Booking could assign a male nurse to a female-only service.
- **What I did:** Added `isGenderSensitive` to the service entity with a migration, plus user sex in the JWT payload so the check needs no extra query; added a `getServiceGender` shared utility and access controls in the service module; propagated changes reactively — editing a nurse's sex now triggers service event updates; added the flag gate `enforce-gender-restriction`; mirrored it into booking's staff filtering and the admin appointment form's slot filter.
- **Outcome:** One policy enforced in four repos instead of one repo guessing. Impact not found, ask me.
- **Evidence:** `9a06f726`, `3b260267`, `ae91764e`, `6b64f098`, `4a7481d9` (auth); `e83323c8` (booking); `3ecbadff`, `4a18291b` (admin).

### Bookmarks / favourites  ·  New feature  ·  Aug 2026 – Oct 2026

- **One-liner:** Let hospital staff pin the services and doctors they use every day.
- **Problem:** Staff re-searched the same doctor ten times a day. There was no shortcut and no way to carry filter state.
- **What I did:** Built the backend module storing bookmarks with their original query params, enriched on read so the bookmark renders without re-querying, scoped deletions correctly to machine groups, and added hospital filtering; built the admin UI — a bookmarks page, add dialog, entity chips, and a favourites picker — and wired it into the appointment flow so bookmarked services can be booked directly.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `218f449a`, `b2b4e7a1`, `b8ec4b8d`, `579c5460` (auth); `92788ecb` (admin, 1,311 lines).

### Patient mobile contributions  ·  Improvement / Bug fix / Infra  ·  Jul 2025 – Oct 2026

- **One-liner:** Targeted fixes to the patient app: session handling, a new appointment status, and the tooling that builds and tests it.
- **Problem:** Session refresh and logout were unreliable when the session feature flag was off; the app had no way to show a missed appointment; localisation strings were being hand-copied from a Google Sheet; iOS CI could not build without the Google services plist.
- **What I did:** Refactored the auth layer to work with and without session data, hardened the logout path, and centralized feature-flag checks into one utility; added the no-show appointment status through to the card UI; wrote the Google-Sheets-to-JSON localisation scraper; added the iOS `ci_post_clone` plist fetch and Adaptive Card test notifications into Fastlane.
- **Outcome:** Only 9 of 31 commits reached `main` — most of this work is on `dev`. Impact not found, ask me.
- **Evidence:** `32546df5`, `455ec35f`, `81479c0f`, `2c22ee2b`, `ca0495d2`, `1a9c4eb3`. Files: `scripts/locale-scrapper.ts`, `hooks/useAuth.ts`, `fastlane/Fastfile`, `ios/ci_scripts/ci_post_clone.sh`.

---

## Unclear / needs my input

| Hash | Repo | Question |
|---|---|---|
| `c13f3ce2` | auth-backend | A 1,538-line commit titled just "chore" on 2025-08-27. What was it — a seed script, a generated fixture, a migration? |
| `49f33131` / `7a71bf20` / `dc41a419` | auth-backend | These are your three largest commits (2,524 / 2,089 / 1,516 lines) but are titled with PR names ("Doctor operations (#51)"). Were these squash-merges of someone else's work, or yours? Line counts alone make them look like yours. |
| `4b9c21cb` | auth-backend | You reverted "Refactor Session Management to Support Multi-Device Sessions" (1,447 lines). Was that your own refactor being backed out, and why? |
| `99039fcb`, `6708f749`, `653dcd78`, `44376ca9`, `f66cf31a`, `5f0370ec` | review / auth | Six commits titled literally `chore` with no body, all in the first week of the review service. What did they contain? |
| `9def4cd5`, `11fcbc3b`, `c37f72d1`, `3a898fc5`, `e0a99045` | review / notification / auth / mobile / booking | Five `index on <branch>: ...` commits. These are Git stash artifacts, not authored work — confirm they can be dropped from any count. |
| `d5657542`, `f4e8c930`, `d64803d6`, `e9bef626` | auth-backend | "test: if version bump works" commits on 2025-12-02. Temporary experiments you later reverted, or real changes? |
| `bf1dc84` | booking-backend | "refactor: remove caching and notification logic" (2026-10-17) — this deletes functionality. Superseded by the credential service, or a rollback? |
