# doctor-prescription-app — Launch Profile

## Context

- **Git identities:** Toaha Bhuiyan — `67577253+toahabhuiyan01@users.noreply.github.com`, `toahabhuiyan@gmail.com`, `toahabhuiyan1968@gmail.com` (same person, config variance across repos)
- **Project:** doctor-prescription-app (4 repos under GitHub org **SynZora**: `prescription-app-backend`, `prescription-app-frontend`, `prescription-app-patient`, `prescription-medicine-app`)
- **Type:** LAUNCH
- **Team:** SOLO — 100% of commits authored by Toaha Bhuiyan in all four repos
- **Status:** Live (see below)
- **Live URLs:** https://docdesk.bd and https://app.docdesk.bd both returned HTTP 200 on 2026-11-19. `api.docdesk.bd` did not resolve from my machine — see questions.

---

## Step 1: Project snapshot

**What it is, in one sentence:** A web platform where doctors write, share, and verify patient prescriptions, with a patient portal for booking appointments and viewing prescriptions.

| | |
|---|---|
| Date range | May 7, 2026 – Aug 18, 2026 (first to last commit across all 4 repos) |
| Total commits | 249 (backend 102 · doctor frontend 131 · patient app 4 · medicine API 12) |
| My commits | 100% (all four repos, solo) |
| Current state | Partial — active development stopped ~3 months ago (last commit Aug 18, 2026), frontends still serving HTTP 200 |

**Deployment evidence:**
- Dockerfile in all 4 repos (multi-stage builds; patient app: non-root user, healthcheck, resource limits)
- GitHub Actions in all 4 repos: SSH deploy to a VPS/EC2 (push to `main` → `docker compose up --build`), plus a PR pipeline (lint → build → migrations → tests) for the backend
- Secrets managed via Doppler (`DOPPLER_TOKEN` in CI and containers)
- Domains hardcoded in config: `api.docdesk.bd`, `app.docdesk.bd`, `docdesk.bd` (patient site links to the doctor app via `NEXT_PUBLIC_DOCTOR_APP_URL`)
- Monitoring stack: `monitoring/docker-compose.yml` with Prometheus + Loki + Grafana (3 provisioned dashboards) + Uptime Kuma + node_exporter on the EC2 host

**Maturity signals:**
- Tests: Partial — 13 unit spec files in the backend (mostly config/decorator/health), an e2e harness wired into CI, but no e2e spec files found; zero tests in the three frontends
- README quality: Poor — backend README is inherited from a different company's project (see licensing flags); frontend README is untouched Vite boilerplate; two repos have no README
- Docs: Strong — `docs/DECISION_LOG.md` (4 ADRs), `BUSINESS_REQUIREMENTS.md`, `ARCHITECTURE_REFACTORING.md`, `PATIENT_PROFILE_ARCHITECTURE.md`, frontend `STANDARDS.md`
- License: No LICENSE file anywhere (`UNLICENSED` in backend package.json)
- Error monitoring (Sentry etc.): Not found
- Product analytics: Not found
- Payments: Not found (none built)
- Auth: Full (see features)
- Onboarding: Partial — registration with role toggle and CAPTCHA; no guided tour
- Scaffolding note: the backend was cloned from an earlier `hms-auth-backend` template; leftovers are called out in Step 5.

---

## Step 2: What was built

### Workstream 1 — Auth, sessions, and authorization (backend)
Email/password, phone OTP (Twilio Verify + BulkSMSBD fallback), and Google login. Access JWT (15 min) + rotating refresh tokens (uuid hashed, stored per session in Redis/Postgres), session limits and cleanup. Fine-grained authorization via **OpenFGA** (patients = OWNER of their prescriptions, doctors = VIEWER, sharing grants view rights). Cloudflare Turnstile on auth endpoints.
*Key files:* `src/auth/auth.service.ts`, `src/session/session-utils.service.ts`, `src/fga/fga.service.ts`, `scripts/dev/openfga/model.fga`
*Decision:* ReBAC (OpenFGA) over plain RBAC because prescription sharing needs per-object grants — documented as an ADR.

### Workstream 2 — Prescription domain (backend)
Clinical data modeled after a paper Rx pad: chief complaints, history, examination findings, diagnoses as `jsonb`; items with dosage instructions and special warnings; ordered investigations. Unique `rxNumber` (`RX-` + base36 timestamp). Share endpoints issue tokens for public QR verification. Role-scoped list queries (doctor/patient/admin).
*Key files:* `src/prescription/prescription.service.ts` (975 lines), `entities/Prescription.ts`
*Decision:* Denormalize patient demographics at creation time so prescriptions stay readable even if the patient record changes.

### Workstream 3 — Team-centric scheduling and appointments (backend)
Doctor registration auto-creates a Team; roles live on `TeamMember`. Master schedules + rules generate slots on the fly, with overlap-based conflict detection (`StartA < EndB AND EndA < StartB`). Hospital approval gates bookings; guest bookings allowed.
*Key files:* `src/schedule`, `src/appointment`, `docs/DECISION_LOG.md`
*Decision:* Dynamic slot generation over pre-materialized slots — fewer rows, no sync job; trade-off is query-time computation (ADR documents this).

### Workstream 4 — Doctor's prescription editor with offline drafts (frontend)
React SPA: prescription form (react-hook-form + zod), medicine search from the separate medicine API, print via `react-to-print`. An **IndexedDB "local DB"** (v6: templates, input history, medicines, drafts, layouts) auto-saves unfinished prescriptions so a refresh or crash loses nothing; input history learns ranked suggestions for autocomplete. A visual customizer lets doctors drag/resize Rx sections, stored locally.
*Key files:* `src/lib/db.ts`, `src/lib/drafts-db.ts`, `src/hooks/useDraftAutosave.ts`, `src/components/PrescriptionForm.tsx`, `src/components/customization/`
*Decision:* All draft/template data stays in the browser (IndexedDB), not the server — works offline, no sync conflicts, but drafts don't follow the doctor across devices.

### Workstream 5 — Patient portal and marketing site (Next.js)
Landing/marketing module (self-contained), public doctor/hospital browsing, appointment booking, "my prescriptions", profile/security, `/privacy` and `/terms`. This repo extracts the patient routes that still also exist in the Vite app — migration in progress.
*Key files:* `src/components/landing/`, `src/app/(app)/prescriptions/`, `src/components/PatientAuthGuard.tsx`
*Trade-off:* patient features are duplicated (copy-pasted `apiClient.ts`, print/crop components) across both frontends — no shared package.

### Workstream 6 — Medicine search microservice (Express)
Separate service: PostgreSQL as source of truth, Meilisearch as search index (dual-write on every change). Seeded by scraping the Bangladeshi drug directory `medex.com.bd` (~800+ brands, Bengali + English). Weighted search attributes and Elasticsearch-style typo tolerance (1 typo for 4+ chars, 2 for 7+). Verifies the same JWT secret issued by the main backend.
*Key files:* `services/MedicineService.ts`, `config/meilisearch.ts`, `scripts/seed-postgres.ts`
*Decision:* Extracted into its own service because search load and seed cadence differ from the main API.

### Workstream 7 — Observability and reliable async work (backend)
~14 Prometheus metrics across business (prescriptions, appointments, sessions, OTP), infrastructure (Redis, queues), and security (auth/CAPTCHA failures) families; HTTP interceptor with cardinality-safe route labels. BullMQ mail queue with retries, exponential backoff, and a dead-letter queue; pino → Loki structured logging.
*Key files:* `src/metrics/metrics.service.ts`, `interceptor/metrics.interceptor.ts`, `src/mailer/processor.service.ts`

### Architecture overview

```
Doctors/staff ──► prescription-app-frontend (Vite SPA → nginx)   app.docdesk.bd
Patients      ──► prescription-app-patient-next (Next.js)        docdesk.bd
                        │  HTTPS REST /v1/* (JWT Bearer)
        ┌───────────────┴──────────────────┐
        ▼                                  ▼
prescription-app-backend (NestJS)   medicine-app-backend (Express)
  auth · sessions · OpenFGA · Rx ·   JWT verify (shared secret),
  teams · schedules · appointments ·  CRUD + search
  mail queue · metrics · R2 uploads        │
        │                                 ├──────────►
   ┌────┴─────┬─────────┐          PostgreSQL      Meilisearch
PostgreSQL  Redis    BullMQ
(TypeORM) (sessions, (mailer → Brevo email,
           refresh)   Twilio/BulkSMSBD SMS, DLQ)
        │
        ├──► Cloudflare R2 (images, S3 SDK)
        ├──► OpenFGA (prescription sharing rights)
        ├──► Cloudflare Turnstile (auth CAPTCHA)
        └──► Google OAuth

Deploy: GitHub Actions ─SSH─► single VPS/EC2, Docker Compose, secrets via Doppler
Observe: Prometheus + Grafana + Loki + Uptime Kuma + node_exporter (EC2:9100)
```

**Attribution:** All work is Toaha Bhuiyan's (solo). No co-authors or contributors appear in any repo's history. Some commit messages say "Changes from Command Code" (an AI coding tool) — decide whether to disclose AI-assisted commits; see questions.

---

## Step 3: Launch profile

**1. Elevator pitch**
DocDesk is a web platform where doctors write prescriptions in a structured digital Rx editor, share them with patients via verifiable QR links, and manage schedules and appointments — and patients book visits and view their prescriptions from a phone browser. It replaces paper prescription pads and WhatsApp-photo workflows for small clinics.

**2. Problem and target user** *(inferred from code and landing copy)*
Target users: individual doctors and small clinics in Bangladesh (Bangla font support, `medex.com.bd` drug data, local SMS provider BulkSMSBD). Today they write prescriptions on paper, and patients lose them or photo them into chat threads. Inferred: the product aims to make prescriptions structured, searchable, shareable, and verifiable.

**3. Core features shipped**
- Write prescriptions with medicine search (fuzzy, typo-tolerant), dosage templates, and printable output
- Share a prescription by QR/link; anyone can verify it via a public token page
- Book appointments against doctors' dynamic schedules with conflict detection
- Patient portal: view your own prescriptions, book visits, manage profile
- Offline draft auto-save — a browser crash or refresh never loses a prescription
- Doctor teams: invite staff, assign roles, hospitals with moderation

**4. What I personally built**
Everything — I was the sole author. My decisions: team-centric org model over hospital-centric (documented refactor), OpenFGA for object-level prescription sharing, IndexedDB for offline drafts, a separate medicine microservice with Postgres + Meilisearch dual-write, full Prometheus/Grafana/Loki observability, and Doppler-managed secrets with branch-based CI/CD deploys.

**5. Tech stack and architecture**
See diagram above. Backend: NestJS 11, PostgreSQL + TypeORM, Redis, BullMQ. Frontends: React 19 + Vite (doctor app), Next.js 15 (patient app). Medicine API: Express 5 + Meilisearch. Infra: Docker, GitHub Actions, nginx, Doppler, Prometheus/Grafana/Loki.

**6. Hard problems solved**

| Problem | Root cause | My solution | Skill shown |
|---|---|---|---|
| A refresh or crash wiped an unfinished prescription | SPA state lived only in memory | IndexedDB store with autosave hook and a drafts bar to resume; input history for autocomplete | Offline-first UX design |
| Concurrent 401s triggered a refresh stampede | Each request refreshed the JWT independently | Single-flight refresh queue in axios: first 401 pauses the rest, replays after token refresh | Auth plumbing |
| Sharing prescriptions without giving patients full access | Role-based permissions too coarse for per-object sharing | OpenFGA ReBAC: patient OWNER, doctor VIEWER, share tokens with public verify endpoints | Authorization modeling |
| Appointment double-bookings | Static slot arrays could drift and race | On-the-fly slot generation plus interval-overlap predicate; wrote an ADR explaining the trade-off | Domain modeling |
| Drug-name search failed on typos and Bengali/English mixing | Exact-match search | Meilisearch with weighted attributes and Elasticsearch-style typo tolerance; Postgres stays source of truth | Search engineering |
| Production blind spots (no metrics, no dashboards) | Logs only | 14 Prometheus metrics (business/infra/security), cardinality-safe HTTP interceptor, Grafana + Loki + Uptime Kuma, node_exporter on the host | Observability |
| Slow SMTP/SMS blocked auth flows | Synchronous provider calls | BullMQ queue with retries, backoff, and dead-letter queue | Reliability |

**7. Launch readiness checklist**

| Item | Evidence | Status |
|---|---|---|
| Auth | Email/password, OTP (email+SMS), Google, rotating refresh, Turnstile, OpenFGA | Present |
| Payments | None in repo | Not found |
| Deployment | 4 Dockerfiles, GH Actions SSH deploys, Doppler | Present |
| Monitoring | Prometheus + Grafana + Loki + Uptime Kuma + node_exporter | Present |
| Analytics | No GA/Sentry/PostHog anywhere | Not found |
| SEO / landing page | Marketing module in patient-next with `/about` | Present |
| Legal pages | `/privacy` and `/terms` in patient-next | Present |
| Onboarding | Registration with role toggle; no guided tour | Partial |
| Error handling | Global handlers, axios refresh queue, DLQ, pino logging | Present |
| Tests | 13 backend unit specs + empty e2e harness; zero frontend tests | Partial |

**8. Launch status and traction**
Live: `docdesk.bd` and `app.docdesk.bd` returned HTTP 200 on 2026-11-19; CI/CD and domains confirm deployment. `api.docdesk.bd` did not resolve — the API may sit behind a different address now. Traction not found, ask me.

**9. What I'd improve or do differently**
- Replace the inherited backend README (it describes another company's auth microservice) and unhide the stale Swagger title.
- Turn off `synchronize: true` — the code has it enabled while the README claims migrations-only, with just 2 migrations. That combination can silently alter production tables.
- Delete leftovers: Kafka config pointing at a nonexistent booking service, duplicate `medex_batches/` in both backends, committed `dist/` folders, the stale `department` module.
- Share code between the two frontends (copy-pasted API client, print/crop components) via a package instead of duplication.
- Add real e2e coverage (the harness exists, the tests don't) and frontend tests for the prescription editor.
- Add error tracking (Sentry) and product analytics — there is no way to see if users succeed or churn.

**10. Evidence**
- Key commits: `9126abd` (backend architecture init), the prescription-revamp branch, `5ccdc11` (final UI alignment), `d101359` (node_exporter monitoring)
- Key files: `src/prescription/prescription.service.ts`, `src/lib/db.ts` (frontend), `docs/DECISION_LOG.md`, `monitoring/docker-compose.yml`, `.github/workflows/pipeline.ec2.prod.yml`
- Live: https://docdesk.bd, https://app.docdesk.bd (both HTTP 200, checked 2026-11-19)

---

## Step 4: Tech & problems summary

| Tech | How I used it | Depth | Where |
|---|---|---|---|
| TypeScript | All four repos | Heavy | Everywhere |
| NestJS | Main API: modules, guards, DI, Swagger | Heavy | prescription-app-backend |
| PostgreSQL + TypeORM | 19 entities, jsonb clinical data, migrations | Heavy | both backends |
| Redis + BullMQ | Sessions, refresh tokens, throttling, mail queue + DLQ | Heavy | prescription-app-backend |
| React 19 + Vite | Doctor dashboard SPA, IndexedDB local DB | Heavy | prescription-app-frontend |
| Next.js 15 | Patient portal + landing site | Regular | prescription-app-patient-next |
| Express 5 + Meilisearch | Medicine CRUD + fuzzy search | Regular | medicine-app-backend |
| OpenFGA | Object-level prescription sharing rights | Regular | prescription-app-backend |
| Docker + GitHub Actions + nginx | 4 Dockerfiles, SSH deploys, PR CI | Regular | all repos |
| Prometheus/Grafana/Loki | Business + infra + security metrics, dashboards | Regular | backend + monitoring/ |
| Doppler | Secrets in CI and containers | Light | all repos |
| Cloudflare R2 + Turnstile | File storage, CAPTCHA | Light | backend |
| OTP/SMS (Twilio, BulkSMSBD) | Phone verification | Light | backend |

**Skills demonstrated beyond code (with evidence):**
- **Product thinking:** patient-profile architecture doc compares Epic/MyChart/Zocdoc/Apple Health before proposing a design (`docs/PATIENT_PROFILE_ARCHITECTURE.md`).
- **Shipping:** production domains, CI/CD to a VPS, branch-based feature deploys, Docker hardening (non-root, healthchecks).
- **DevOps/observability:** full metrics + logging + uptime stack, not just app code.
- **Documentation discipline:** ADRs with trade-offs, a refactoring migration doc, frontend standards doc.
- **Security awareness:** rotating refresh tokens, hashed OTPs with attempt limits, CAPTCHA, ReBAC authorization, Doppler-managed secrets.

---

## Step 5: Honesty and safety

**Security scan:** No committed secrets found. All four repos scanned for API keys/tokens/private keys: clean. `prescription-app-patient-next/.env.production` is committed but contains only public `NEXT_PUBLIC_*` values and a public Turnstile site key — no rotation needed.

**Licensing / ownership flags:**
- The backend README and Swagger title reference **another company's project** (`YallaSystems/hms-auth-backend`, with Jira/Confluence links and dev-tool passwords in plaintext). Remove it and confirm you're not carrying over internal material.
- No LICENSE file in any repo (`UNLICENSED`). Decide on a license if you plan to open-source or show code to clients.
- The medicine catalogue is scraped from `medex.com.bd` — check their terms before commercial use.
- Committed `medex_batches/` data appears in two repos (your own duplication, not third-party code).

**Unclear / needs my input:** Is this used by real clinics/doctors today, or is it your own deployment for demos?

**Questions that would make the write-up stronger:**
1. What does `api.docdesk.bd` resolve to now — did the API move domains or is it down?
2. Any users, prescriptions written, or appointments booked? (Traction not found in repo.)
3. Launch date, and why did commits stop in August 2026?
4. Did you deploy this alone, or is anyone else (client, co-founder) involved or owning part of it?
5. Should I disclose that some commits were AI-assisted ("Changes from Command Code")?
6. Is `medex.com.bd` data licensed for your use?
7. What feedback did you get from any doctor who tried it?
