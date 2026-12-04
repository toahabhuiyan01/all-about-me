# Document 2 — Tech Stack & Problems Solved

> Evidence base: 2,096 non-merge commits across 6 repos. "Level of use" is derived from volume of changed lines and commit count in that technology, not from self-assessment.

---

## A) Tech stack

### Languages

| Technology | How I used it | Level of use | Example feature |
|---|---|---|---|
| **TypeScript** | Every line I wrote in all 6 repos — backend services, Next.js admin, React Native app, CI scripts. Strict typing used as a design tool (discriminated unions, mapped DTO types, `PickType`). | **Heavy** (~157k lines added) | `src/service/dto/*` DTO hierarchy; `types/aggregator.types.ts` |
| **SQL / PostgreSQL** | Hand-written migrations with data backfills, composite indexes chosen for specific query shapes, enum changes, cascade rules, unique constraints incl. per-language uniqueness. | **Heavy** (54 migrations authored in auth alone) | Translation-table migrations; `BookingSlot` composite indexes |
| **YAML** | GitHub Actions pipelines across 5 repos — PR gates, deploy gating, scheduled jobs, matrix/container config. | **Regular** (89 workflow-file commits) | `playwright.yml`, `deployment.ec2.*.yml` |
| **Bash** | Container entrypoints, iOS CI scripts, local dev bootstrap, Flyway-style migration runners. | **Light** | `ios/ci_scripts/ci_post_clone.sh`, `Dockerfile.dev` |
| **Ruby** | Fastlane lanes for iOS delivery and Teams reporting. | **Light** | `fastlane/Fastfile` |

### Frameworks

| Technology | How I used it | Level of use | Example feature |
|---|---|---|---|
| **NestJS 11** | Guards, interceptors, custom decorators, exception filters, DI modules, Swagger decorators, config service, cron scheduling, versioned routes. | **Heavy** (≈1,200 backend commits) | Session module; booking policy; review service |
| **TypeORM 0.3** | Entities with relations and cascades, QueryBuilder for joins and subqueries, transactions, migrations, `moreThan`/index-driven queries. | **Heavy** | `Session` entity; translation joins; `rescheduleBooking` transaction |
| **Next.js 15 / React 19** | App Router pages, client/server component split, providers, middleware for auth, dynamic imports, error boundaries. | **Heavy** (910 commits) | Admin dashboard; appointment wizard; session provider |
| **React Native / Expo** | Hooks-based screens, TanStack Query integration, feature-flagged UI. | **Light** | No-show appointment card |
| **Tailwind CSS + Radix/shadcn** | All admin UI. Built reusable primitives on top (multi-select, fixed-column table, status badge, image cropper). | **Regular** | `enhanced-multi-select.tsx` (1,922 lines), `fixed-columns-table.tsx` |
| **React Hook Form + Zod** | Every admin form: schema-first validation, `Controller` migration, cross-language error mapping. | **Regular** | `service-form.tsx` (4,006 lines), `machine-form.tsx` |
| **TanStack Query** | Server-state caching, query-key design, invalidation after mutations, optimistic updates. | **Regular** | `use-bookmarks.ts`; appointment slot hooks |
| **Redux Toolkit** | Slice for the OTP/2FA flow and hospital context. | **Light** | `app/login/LoginForm.tsx` |

### Databases & storage

| Technology | How I used it | Level of use | Example feature |
|---|---|---|---|
| **PostgreSQL** | Primary store for all 5 backends; schema design, index tuning, enum migrations, FK cascade policy. | **Heavy** | Patient credential table; `booking_slot` indexes |
| **Redis (ioredis)** | OTP storage with TTL, session activity cache with role-based TTLs, feature-flag cache, distributed locks, rate-limit records, booking metadata cache, cleanup crons. | **Heavy** | `SessionUtilsService` lock; `redis-cleanup.service.ts` |
| **AWS S3** | Presigned uploads, versioned URLs to avoid stale CDN cache, content-type allowlists, metadata. | **Light** | `src/dms/*` |
| **Kafka (kafkajs)** | Producer/consumer for domain events and notification jobs, DLQ handling, message validation. | **Regular** | `src/message-broker/*` in notification + booking |
| **BullMQ** | Queued email/SMS processing and outbox retries. | **Light** | `src/queue/*` (notification) |

### Cloud / DevOps

| Technology | How I used it | Level of use | Example feature |
|---|---|---|---|
| **GitHub Actions** | Authored pipelines in 5 repos: PR gates with ephemeral Postgres + Redis + OpenFGA services, semantic version bumping, EC2 deploy on merge, scheduled nightly E2E. | **Heavy** | `check-dev-pr.yml`, `deployment.ec2.*.yml` |
| **Docker / Compose** | Multi-service local stacks (`.v2` variants for CI), dev and prod Dockerfiles, Loki logging driver, Doppler secret injection. | **Regular** | `docker-compose.dev.v2.yml` in 4 repos |
| **AWS EC2** | Deployment target; SSH-based deploy steps, container restart ordering. | **Regular** | `deployment.ec2.dev.yml` |
| **Doppler** | Centralised secrets for every service and for CI jobs. | **Regular** | Workflow secret steps |
| **Grafana Loki** | Structured logging driver and Winston transport config. | **Light** | `Dockerfile`, compose logging blocks |
| **OpenFGA** | Relationship-based authorization; wrote the schema bootstrap, checks, and relationship-tuple constants. | **Regular** (30 commits) | `scripts/dev/openfga`, `FgaAuthorizationService` |
| **Playwright** | E2E suite on the admin console plus the reporting workflow. | **Regular** | `playwright.yml`, `scripts/notify-playwright.mjs` |
| **Fastlane** | iOS build/release lanes, Teams Adaptive Card reporting. | **Light** | `fastlane/Fastfile` (204 lines) |

### Testing

| Technology | How I used it | Level of use | Example feature |
|---|---|---|---|
| **Jest (unit)** | Service-level unit tests with repository and QueryBuilder mocks; config snapshot tests. | **Regular** | `src/service/spec/services.service.spec.ts` (1,228 lines) |
| **Jest + Supertest (E2E)** | Built the whole harness: bootstrap utility, per-domain seeds, registry, mocks, CI services. | **Heavy** (31 files created) | `test/utils/create-e2e-test.ts`, `test/session.e2e-spec.ts` |
| **Vitest + Testing Library** | Auth-layer unit tests on the admin app. | **Light** (7 files) | `unit/apiClientAuth.test.ts`, `unit/EffectiveSessionProvider.test.tsx` |
| **Playwright** | Auth/session E2E additions and a settings page object. | **Light** | `tests/pages/settings.page.ts` |

### Libraries (the ones that carried real design weight)

| Library | How I used it | Level | Example |
|---|---|---|---|
| `date-fns` / `date-fns-tz` | All availability, rota week math, timezone conversion. Replaced hand-rolled date code. | Regular | `utils/dateUtils.ts`, `utils/time.ts` |
| `fuse.js` | Typo-tolerant entity matching for HIS autofill; then rebuilt it around a single index + memoisation. | Regular | `external-hospital-mapping/autofill.service.ts` |
| `class-validator` / `class-transformer` | DTO validation incl. custom `IsNotPastDate`, `ValidateTimeFrames`, `SanitizedPhoneNumber` decorators. | Heavy | `decorators/*`, all DTOs |
| `@nestjs/throttler` | Per-route rate limits, especially auth. | Regular | `throttler` config |
| `i18next` | Bilingual UI, pluralisation, locale-aware number formatting (Eastern Arabic digits). | Regular | `lib/localization/*`, `messages/{en,ar}/*` |
| `@tanstack/react-table` | Sortable, filterable, column-fixed admin tables. | Regular | `fixed-columns-table.tsx` |
| `zod` | Form schemas shared with validation messages per locale. | Regular | `config/schema/*` |
| `uuid`, `crypto` | Hashed refresh tokens, encrypted credential storage, distributed lock tokens. | Regular | `utils/hash-data.ts`, `utils/secret-box.ts` |
| `winston` | Structured logging with context-aware loggers. | Light | All backends |

---

## B) Problems solved

| Problem | Root cause | My solution | Skills demonstrated |
|---|---|---|---|
| Users could not see or revoke other logged-in devices; stolen tokens were unrevocable | Refresh tokens were stateless UUIDs in Redis with no user↔device relationship | `Session` entity keyed on `deviceIdentifier`, hashed refresh tokens, device cap, role-based expiry, cleanup cron, admin list/revoke API + UI | Data modelling, security, schema migration, full-stack delivery |
| Login could create duplicate sessions under concurrent requests | Two parallel login calls both passed the "count active sessions" check | Redis `SET NX PX` distributed lock per user around session creation | Concurrency, distributed systems |
| Booking served stale availability after rota/machine/service edits | Booking cached metadata with a TTL and had no invalidation signal | Domain event enums + publishers in auth, consumer-side invalidation handlers in booking, `Promise.allSettled` for best-effort publishing | Event-driven architecture, cross-service consistency |
| Rescheduling leaked slots and sometimes left the old resource blocked | Reschedule was implemented as cancel + create with a conditional release | Dedicated transactional `rescheduleBooking` that always releases old resources, validates status, and moves the HIS appointment | Transactions, state machines, data integrity |
| Admin tables took seconds to render with large hospital datasets | Multi-selects and service lists filtered client-side over full result sets | Moved filtering/pagination/sorting server-side (v2 endpoints), debounced search, query-key discipline, cache TTLs | Performance tuning, API design |
| HIS autofill scoring was slow on large mappings | Each candidate pair was tokenised and scored independently; a new Fuse index per comparison | Built one Fuse index per candidate list, memoised scores by name pair, pruned with a mathematically-derived threshold bound | Algorithmic performance, profiling, correctness-preserving optimisation |
| Arabic text broke sorting, search, and layout | Arabic stored in parallel columns (`nameAr`) rather than translations; number formatting assumed Western digits | Translation tables with per-language uniqueness, paired backfill migrations, locale-aware number formatting, RTL-aware layouts | Schema design, data migration, i18n |
| External system credentials were stored in plaintext | Outbound HIS login needs the original secret, so hashing was impossible | Envelope encryption with an application key; ciphertext in both Postgres and Redis; decryption only at the call site; idempotent registration | Security, secrets handling |
| Password/nurse sex changes silently left services invalid | Service gender eligibility was computed once and cached | Reactive updates: nurse sex edit triggers service event republish; deferred after cache invalidation to avoid a stale-read race | Caching, event ordering |
| Every deploy risked a broken `dev` | No gate between merge and deploy | PR workflows running lint/build/test against ephemeral Postgres + Redis + OpenFGA; deploy triggered by workflow success, not push | CI/CD, test infrastructure |
| Nightly E2E flaked every night around midnight | Runners ran in UTC while the product runs on Qatar time | Pinned `TZ: Asia/Qatar` in the workflow and documented why | Debugging, environment correctness |
| Rule changes could not be rolled out safely | Feature behaviour was hardcoded | Feature flag module with Redis caching, parent/child hierarchy with cycle detection, super-admin-only writes, seeded defaults | API design, staged rollout |
| Service IDs collided on repeated names | IDs derived from names without a uniqueness strategy | Type-prefixed IDs (`MAC`/`NURS`) with roman-numeral suffix dedupe, later made optional and auto-generated | Domain modelling |
| A user deletion left dangling staff/machine relations | Deletes cascaded inconsistently across hospitals, groups, and machines | Cascade policies set at the FK level per relationship, plus explicit delete handlers where cascade was wrong | Database design, referential integrity |
| Session cleanup ran concurrently and double-published events | Two cron replicas could pick up the same batch | Distributed lock key shared as a constant, batch sizing, and event publishing during cleanup | Concurrency, observability |
| Admin console went blank after sign-out or a token refresh race | Client refreshed tokens independently in several places | Single-flight `TokenRefreshService` singleton with a failed-request queue and short memoisation; outage-aware `EffectiveSessionProvider`; explicit reconciliation with server state | Frontend architecture, race conditions |

---

## C) Engineering practices evidenced in the diffs

**Testing — strong, and mostly self-initiated.**
- Created 31 E2E test files in auth-backend from nothing, including the harness, seed utilities, and mock modules. Wired them to CI with real Postgres/Redis/OpenFGA service containers (`d1ad5c92`).
- 113 commits in auth-backend and 22 in booking-backend involve tests. You touched 45 of the 46 test files in auth and are the majority author of 12 of the 16 E2E specs.
- Added Vitest + Testing Library to the admin app specifically for the auth layer (7 files) at a time when the app had almost no unit tests.
- Wrote a 1,228-line-churn unit spec for the services module (later trimmed when `selectionBase` was removed) and a 514-line spec for the availability-overwrite utilities.
- Recurring pattern: fix a bug → add the regression test in the same commit.

**Refactoring — sustained, not one-off.**
- Split `services.service.ts` into `services-operations` / `services-query` / `services-utils` (`ff47237a`, 693+/556−), separating write logic, read logic, and shared helpers.
- Extracted `ResourceDependencyService` so deletion logic stopped being duplicated across machines, nurses, and rooms.
- Repeatedly replaced hardcoded strings with enums (`ServiceType`, `MachineStatus`, `Weekday`, `DeviceType`, `PaymentStatus`).
- Consolidated three separate availability implementations (staff, room, machine) into shared utilities with merge/split helpers.

**Documentation — present but uneven.**
- Wrote `pr-changes.md` in auth-backend documenting the `inactiveInApp` feature against its acceptance criteria.
- Added the database-migrations section to the auth README (`b2a6a30`).
- Heavy inline JSDoc on the new modules I authored — `his-patient-credential.service.ts`, `SessionUtilsService`, `rescheduleBooking`, the autofill matcher, image-crop utilities. Written as "why", not "what".
- **Gap:** the admin-web `docs/` folder (localization, RTL, mobile-preview) was written by others, not you. You documented in code and PRs, not in that folder.

**CI/CD — this is a genuine strength, not a footnote.**
- Pipelines you authored exist in every repo: PR gates, auto version bump, EC2 deploy for dev/stage/prod, Doppler secrets, EC2 container restart ordering.
- Made deployment gate on the E2E workflow result rather than the merge itself (`c3ecde07`, `f21d597b`).
- Built the Teams reporting layer — 245-line script with Adaptive Cards, failed/flaky counts, truncation — so failures were visible without reading CI logs.

**Database migrations — disciplined.**
- 54 migrations authored in auth-backend, 21 in booking, 2 in review. Almost every schema change that needed data movement was done as a pair: create the new table, then backfill from the old column, then drop.
- Rollbacks considered: `d97471b1` restores brand data in the migration rollback rather than leaving a broken down-migration.

**Code review — participated but not measurable from this data.**
- 348 merge commits authored means you merged 348 PRs, most of them your own branches. Whether you reviewed others' PRs is not visible in git history. **Impact not found — ask me for PR review counts from GitHub.**

**API design — consistent and deliberate.**
- Swagger decorators extracted into separate files per endpoint (`src/*/swagger/*.decorator.ts`) across auth, booking, and review.
- Versioned routes (`/v1`, `/v2`) introduced when response shapes changed rather than breaking clients (`9900ab2c`, `4ce07a06`).
- Pagination metadata standardised into `PaginationMetaDto` and `totalCount` → `total` (`243b109e`).
- Standardised error codes (`ERROR_CODE_MAP`) added specifically so the mobile and admin clients could branch on machine-readable codes instead of strings.

**Observability — moderate.**
- Structured `Logger` usage with named contexts throughout.
- Loki logging driver configured in Docker; Prometheus config in auth.
- Debug logging added deliberately during investigation, then removed in dedicated `wipe: console log` commits — a consistent cleanup habit (19 such commits in auth-backend alone).

---

## Honesty notes — read before using these documents

1. **`hms-admin-web` "co-lead" needs a caveat.** You are the second-largest contributor (910 commits vs. 1,248 for `rahadkc`). You own the appointment, service, machine, rota, HIS-management, and bookmark modules outright. You are **not** the owner of the app as a whole — `app/dashboard` shell, shared UI, and the test suite are dominated by others. Say "built and owned the core operational modules", not "led the frontend".

2. **The three largest auth-backend commits are unverified.** `Doctor operations (#51)` (2,524 lines), `Doctor and Nurse availability (#54)` (2,089), `Doctor or nurse unavailability (#55)` (1,516) carry PR-style titles, which usually means squash-merged work. They are attributed to you, but confirm before claiming them.

3. **`hms-review-backend` splits cleanly in two phases, and both matter.** You wrote commit #2 onward and built 100% of the platform layer (DB, IAM, health, Docker, CI, Swagger) plus the initial reviews API between 2025-11-30 and 2025-12-09. You then continued as infrastructure owner (EC2 staging, deploy pipeline reworks, booking-URL fix) and returned to the reviews domain in Jun–Jul 2026 (owner-level update/delete/statistics permissions, a centralised `canWriteReview` authorization helper, and a stable-pagination fix — 40 lines added, 24 removed). `askeelad` started 2026-01-12 and owns the bulk of routine feature work (41 commits in `src/reviews` vs your 12). Claim "bootstrapped the service, owned its deployment, and built owner-level authorization" — not "built the review feature".

4. **`hms-notification-backend` is not your workstream.** 10 commits (10% of the repo). You built the notification-preference module and the Kafka consumer scaffold early on, then moved on. `mdjamilkashemporosh` owns that service. Do not present it as a major contribution.

5. **`hms-patient-mobile` is minor and partly unreleased.** 31 commits out of 2,892 (1%), and only 9 reached `main`. Present it as "cross-cutting fixes and CI work across the mobile app", not as an app contribution.

6. **Line counts are inflated by migrations and generated files.** The +157k figure includes migration backfills, seed data, and Swagger decorators. It is defensible but a reviewer will discount it. Lead with commit count, module ownership percentages, and PR count instead.

7. **No metrics anywhere in the repos.** There are no benchmarks, no user counts, no error-rate improvements, no load-test results. Every "Outcome" line says "Impact not found, ask me" because that is the truth. Do not invent numbers.
