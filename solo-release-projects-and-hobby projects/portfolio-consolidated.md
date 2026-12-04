# Portfolio — Consolidated

> Built from the four project profiles in this folder: `doctor-prescription-app-profile.md`, `keywordfix-profile.md`, `baseerah-profile.md`, `ai-rag-chatbot-profile.md`. Every claim below traces to those files; anything the profiles don't cover is marked as unknown.

---

## 1. Portfolio overview

### 30-second summary

I build and ship software end-to-end as a solo developer — four profiled projects, ~550 commits, 100% authored by me, spanning web, browser extension, mobile, and AI infrastructure. Two are live products with verified deployments: DocDesk, a prescription platform for doctors and patients, and KeywordFix, a license-gated Chrome extension for Google Ads marketers. The rest show range: an Android worship tracker engineered for alarm reliability, and a full RAG pipeline built to learn how AI chatbots actually work. I write the auth, the database schema, the CI pipeline, the dashboards, and the README — and my repos keep ADRs for the trade-offs.

### All projects

| Name | Type | Status | One-liner | Stack | Link |
|---|---|---|---|---|---|
| doctor-prescription-app (DocDesk) | Launch | Live (verified 2026-11-19) | Platform where doctors write, share, and verify prescriptions; patients book visits and view their prescriptions | NestJS, PostgreSQL, React, Next.js, Meilisearch, Docker | https://docdesk.bd |
| keywordfix (KeywordFix) | Launch | Live (verified 2026-11-19); extension store listing unknown | Extension + dashboard + AI engine: syncs search terms via the Google Ads API and adds negatives automatically or after review | Next.js, MongoDB, React, Chrome MV3, Google Ads API, Vercel | https://app.keywordfix.io |
| baseerah (Baseera) | Launch | Pre-launch, paused since May 2026 | Offline-first Islamic practice tracker for Android: prayer times with Azan alarms, Quran, worship counters, wellbeing | React Native, Expo, AsyncStorage | https://github.com/SynZora/Baseerah |
| ai-rag-chatbot | Hobby | Unfinished, not deployed | Multi-tenant "chat with your documents" platform with hybrid retrieval and an embeddable widget | NestJS, Qdrant, Gemini, BullMQ, React | https://github.com/toahabhuiyan01/chatbot-backend |

> Note: five other hobby folders exist in this directory (2d-measurement-app, ChatApplication, Chatapp-lambda-socket, lambda-websocket-client, lambda-websocket-server). They have no profiles yet, so they make no claims here. Say the word and I'll profile them too.

### Top 3 to feature

1. **doctor-prescription-app** — *impact and deployment evidence.* The strongest proof of real-world use: four repos, live domains returning HTTP 200, CI/CD to a VPS, a full Prometheus/Grafana/Loki monitoring stack, privacy/terms pages, and ADRs. It's the one that most closely resembles production engineering.
2. **keywordfix** — *product completeness and applied AI.* A complete sellable shape — extension + web app + licensing + teams + admin — that has since grown an AI engine: periodic search-term sync through the Google Ads API, relevance scoring per account, and negatives applied automatically or through an approval queue with a logged undo trail. It shows I can design a product and put automation behind a trust boundary, not just write code.
3. **ai-rag-chatbot** — *technical depth.* The most intellectually interesting work: hybrid dense/sparse retrieval with RRF, query rewriting, confidence-gated query expansion, citations, rate-limited async training jobs, and graceful degradation at every stage. Unfinished, but the pipeline goes past tutorial level.

*Runner-up:* Baseerah moves up if/when it lands on the Play Store — its notification-scheduling reliability work is its strongest card.

---

## 2. Launch projects: product stories

### DocDesk (doctor-prescription-app) — 150-word pitch

DocDesk is what happens when a prescription pad moves online. Doctors write prescriptions in a structured editor — chief complaints, history, diagnoses, medicines with dosage instructions — with typo-tolerant drug search across a Bangladeshi medicine catalogue, then share the result as a QR link anyone can verify without an account. Patients get their own portal: browse doctors, book appointments against conflict-checked schedules, and find every prescription they've ever been given. The part I'm proudest of is what you don't see. Prescriptions auto-save to the browser so a crash never loses a draft. Every API call reports business metrics into Grafana. Email and SMS run through a queued worker with retries and a dead-letter queue. I built the whole system solo — four repositories: a NestJS API, two frontends, a search microservice — deployed by GitHub Actions to a VPS with secrets in Doppler. Paper prescriptions lose to this.

### KeywordFix (keywordfix) — 150-word pitch

KeywordFix removes the spreadsheet from Google Ads optimization — first in the browser, now on a schedule. My Chrome extension closes the manual loop: highlight text or check rows right on ads.google.com, and it captures, formats, and exports a ready-to-paste `.txt`. Then the AI engine automates it. Connected accounts sync search terms through the Google Ads API periodically; an AI pass scores each new term against that account's preferences and flags the wasteful ones with the reason they were flagged. Depending on the account's mode, flagged terms are added as negatives immediately — with a logged, reversible trail — or held in an approval queue for one-click review. The web dashboard makes it a product: teams with invitations, per-member license keys bound to a device and validated server-side so the extension can't self-authorize, roles, OTP-hardened auth with Google sign-in, and an admin console for user management. I built it solo across two repos — a Next.js app live on Vercel and a Manifest V3 extension. Search-term mining shouldn't need Excel, and it shouldn't need me remembering to check.

### Baseera (baseerah) — 150-word pitch

Baseera is an offline-first Islamic practice tracker for Android. One app replaces a prayer-time app, a Quran app, a paper zikir counter, and a habit tracker: prayer times for your location with per-prayer tracking and weekly progress, a real Azan that rings at each prayer time even after the phone reboots, a Quran reader with search, translations and downloadable audio, counters for duas and good deeds, plus wellbeing extras like steps and water. Everything lives on the phone — no account, no server, no tracking — and validated JSON backup puts the user in charge of their data. The engineering centerpiece is the notification scheduler: a five-day buffer of exact alarms, reboot detection against the OS queue, hourly background refill, and retry/backoff on timing fetches. I wrote it solo in React Native and Expo, now at version 4.1.2 with EAS build profiles ready. Play Store submission is the remaining step.

### Launch lessons (drawn only from the profiles)

- **Deployment evidence is what makes "live" believable.** DocDesk has domains, Dockerfiles, GitHub Actions, and monitoring; KeywordFix went live on Vercel with no CI at all. The gap shows: shipping fast and shipping verifiably are different bars — I've now done both.
- **Docs ship with the code, or they rot.** Three of four profiles flag README problems: DocDesk's backend README belongs to another company's project, KeywordFix's README documents payments that no longer exist in the code, and Baseerah's real feature doc is gitignored behind `create-expo-app` boilerplate. A stale README is worse than none.
- **Sequencing scope decides what survives.** KeywordFix built Stripe subscriptions and a coupon system, then shelved both onto branches — real work stranded because billing came before the workflow was final. DocDesk split patient features across two frontends mid-migration and ended up copy-pasting the API client twice. Migrations need an exit point or they fork the codebase.
- **Launch blockers are small and fatal.** Baseerah is missing `versionCode` and a privacy policy; KeywordFix has a typo'd domain in its manifest (`keywrodfix.io`) and an install button pointing at `#`. None are hard to fix — all stop a launch. Checklists catch these; heroics don't.
- **If you can't measure it, you can't improve it.** All four profiles record "analytics: Not found" and "error monitoring: Not found." Even the two live products have no way to see usage or failures. Instrumenting before launch is now on my list, not after.
- **Automation needs a trust boundary before it needs a better model.** KeywordFix's negative-keyword engine could have shipped as a one-click "apply everything" button. The parts that make it usable are the boring ones: explicit per-account preferences, a reason recorded with every flag, an undo trail, and an approval queue so a team can adopt automation gradually instead of betting their ad spend on it.

---

## 3. Hobby projects: learning stories

### AI experiments

**ai-rag-chatbot** — A multi-tenant "chat with your documents" platform: ingest text/PDF/websites, chunk and embed into Qdrant, retrieve with hybrid dense+sparse RRF search, answer with citations strictly from retrieved context, all behind a NestJS API and embeddable iframe widget.
Built to learn RAG end-to-end; the deepest lesson was retrieval quality itself — query rewriting for follow-ups, confidence-gated query expansion, and graceful fallbacks at every stage — plus the honesty lesson of checking my own claims against the code.

> The other five hobby projects in this directory (2d-measurement-app, ChatApplication, Chatapp-lambda-socket, lambda-websocket-client, lambda-websocket-server) have no profiles yet, so there's nothing verified to say about them here.

### What this shows about me

The hobby work is small in count but honest in shape: I pick problems that pull me past tutorials — a retrieval pipeline where every failure mode is real, "what happens after a reboot" rather than a happy-path demo — and I keep notes (`what-next.md`, ADRs, `docs/notifications.md`) while I learn. Experiments are visible rather than hidden: a LangChain chunking branch was tried, judged, and replaced by custom code; an OpenTelemetry stack was built and abandoned cleanly. The range (browser extension internals, mobile scheduling, vector search) comes from the same instinct — curiosity about how things actually work — and the initiative is self-directed: no assignment pushed me to any of these. Where something overstated its own results, I found it myself and corrected it. That's the pattern I'd want visible: finish the thinking, even when the project doesn't finish.

---

## 4. Tech & skills (consolidated)

### Deduplicated stack, sorted by how much I used it

| Tech | Projects | Depth | Where |
|---|---|---|---|
| TypeScript | 4 of 4 | Heavy | Every repo |
| React (incl. React Native) | 4 of 4 | Heavy | DocDesk frontend, KeywordFix web+extension, AI-RAG dashboard, Baseerah |
| TanStack Query | 4 of 4 | Regular–Heavy | DocDesk, KeywordFix, AI-RAG dashboard, Baseerah (persisted cache) |
| Zustand | 4 of 4 | Regular | KeywordFix extension, AI-RAG dashboard, Baseerah, patient app |
| NestJS | 2 | Heavy | DocDesk API (25+ modules), AI-RAG backend (17 modules) |
| PostgreSQL + TypeORM | 2 | Heavy | DocDesk (19 entities), AI-RAG (13 entities, migrations) |
| Next.js | 2 | Heavy / Regular | KeywordFix (App Router, API routes), DocDesk patient app |
| Redis + BullMQ | 2 | Heavy / Regular | DocDesk (sessions, mail queue + DLQ), AI-RAG (training/analytics queues) |
| Tailwind CSS | 3 | Regular | DocDesk, KeywordFix, AI-RAG |
| Docker + GitHub Actions | 1 (4 repos) | Regular | DocDesk: Dockerfiles, SSH deploys, PR CI |
| Express | 1 | Regular | DocDesk medicine microservice |
| Meilisearch | 1 | Regular | Medicine search with typo tolerance |
| MongoDB + Mongoose | 1 | Regular | KeywordFix |
| Chrome Extension MV3 | 1 | Regular | KeywordFix extension (content script, service worker) |
| React Native + Expo (EAS) | 1 | Heavy (one project) | Baseerah |
| Qdrant (dense/sparse, RRF) | 1 | Heavy | AI-RAG retrieval |
| Gemini API | 1 | Heavy | AI-RAG chat, embeddings, query expansion |
| Prometheus / Grafana / Loki | 1 | Regular | DocDesk observability |
| Custom JWT auth (RS256, rotating refresh) | 2 | Regular | KeywordFix, shared pattern in DocDesk |
| OpenFGA (ReBAC) | 1 | Regular | DocDesk prescription sharing |
| Nodemailer / SMTP | 1 | Regular | KeywordFix invites, OTP, bulk email |
| Cloudflare R2 + Turnstile | 1 | Light | DocDesk uploads, CAPTCHA |
| Doppler | 1 | Light | DocDesk secrets |
| Vercel | 1 | Light | KeywordFix hosting |
| Stripe | 1 | Light (built, then shelved to branches) | KeywordFix |
| Cohere / LangChain | 1 | Light | AI-RAG (rerank gated; LangChain unused leftover) |

### Skills that show mainly in personal projects

⚠️ **Caveat: the profiles contain nothing about your employer work, so I can't actually diff the two.** These are the skills the profiles prove you have — check off which ones your day job already covers:

- **End-to-end ownership** — solo author of 100% of ~550 commits across 9 repos: schema, API, frontend, extension, mobile, CI, monitoring, docs.
- **Product design** — license/device-binding model, onboarding funnels, offline-draft UX, backup conflict-resolution modal (overwrite/keep/merge).
- **Deployment & DevOps** — VPS deploys via GitHub Actions, Docker hardening (non-root, healthchecks), Vercel, EAS Build, Doppler secrets, branch-based feature deploys.
- **Observability** — Prometheus metrics (business/infra/security families), Grafana/Loki/Uptime Kuma, cardinality-safe HTTP instrumentation.
- **Monetization mechanics** — server-side license validation with device binding; Stripe subscriptions and coupons built (then shelved) in KeywordFix.
- **Browser extension engineering** — MV3 content-script DOM integration against Google Ads' Angular tables.
- **Mobile engineering** — Expo notifications with reboot recovery, background tasks, Google Fit/HealthKit adapters.
- **Technical documentation** — ADRs, architecture docs with industry comparisons, a notifications debugging playbook.

---

## 5. How to talk about these

### For a recruiter
"I shipped two live products solo — a prescription platform for doctors with full CI/CD and monitoring, and a license-gated Chrome extension on Vercel — plus an Android app and a from-scratch RAG pipeline. My strongest ground is backend and full-stack TypeScript: NestJS, PostgreSQL, queues, auth, and the deployment pipeline underneath it."

### For an engineering manager
"The DocDesk repos are the closest to my production standards: ADRs for trade-offs, a PR pipeline that runs migrations and tests, queued email with a dead-letter queue, and Prometheus/Grafana dashboards. Where they're weak — frontend test coverage, a `synchronize: true` I'd turn off — I can point at the exact fix, because I wrote the gap and the plan."

### For a potential co-founder or investor
"I build the whole product alone, from database to store listing. KeywordFix shows I can shape a business, not just code: licensing, device binding, teams, admin, an onboarding funnel — and I know when to shelve payments until the core workflow earns them. Baseerah shows I finish hard, unglamorous problems like reliable alarms. Two products are live; traction numbers are the missing proof point."

### For a non-technical friend
"I've got two websites actually running — one helps doctors write prescriptions properly, the other saves Google Ads people from spreadsheet misery — an Android prayer app that rings the Azan even if the phone restarts, and a chatbot that reads your documents and answers from them. All of it, I made by myself."

### Answers to likely questions

**"Why did you build it?"**
- ai-rag-chatbot: directly — to learn the RAG process and how AI chatbots work (stated goal).
- keywordfix: to remove the spreadsheet round-trip from Google Ads keyword work *(inferred from landing copy)*.
- doctor-prescription-app: to replace paper prescriptions and lost-photo workflows for small clinics *(inferred from code/landing copy)*.
- baseerah: one offline companion instead of juggling a prayer app, Quran app, paper counter, and habit tracker *(inferred from feature set)*.

**"What would you do differently?"**
From the profiles: write real READMEs before shipping (three projects led with boilerplate or inherited docs); instrument analytics and error tracking from day one (none of the four have any); sequence scope so built work doesn't get stranded (payments shelved to branches, duplicated patient frontends); and run a launch checklist earlier — privacy policy, versionCode, domain typos, and dead buttons are small things that block launches.

**"What happened to it?"**
Honest status: DocDesk and KeywordFix are live (verified HTTP 200 on 2026-11-19) but quiet — DocDesk's last commit was August 2026, KeywordFix's July 2026. Baseerah is feature-complete-ish at v4.1.2 but never submitted to the Play Store, paused since May 2026. The AI-RAG chatbot was a learning project, never deployed, with its best work sitting on an unmerged branch. No profile records user or revenue numbers — that's a question I should answer myself.

**"What was the hardest part?"**
- Baseerah: making the Azan ring after a reboot — the OS wipes scheduled notifications, so I built a five-day alarm buffer with OS-queue comparison, background refill, and retry/backoff.
- ai-rag-chatbot: retrieval quality — follow-up questions retrieve the wrong chunks, solved with query rewriting, confidence-gated expansion, and parent-chunk dedup, each failing gracefully.
- doctor-prescription-app: prescription sharing that gives patients access without full accounts — solved with OpenFGA relationship-based permissions (patient = owner, doctor = viewer), documented as an ADR.
- keywordfix: making licensing survive user-controlled code — checks run server-side with device binding, and capturing keywords from Google Ads' dynamic Angular tables needed a MutationObserver-based content script.

---

## 6. Website-ready data

```ts
export type ProjectType = "launch" | "hobby";
export type ProjectStatus = "live" | "pre-launch" | "unfinished";

export interface Project {
  slug: string;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  oneLiner: string;
  problem: string;
  whatIDid: string[];
  techStack: string[];
  outcome: string;
  links: { live?: string; repo?: string };
  featured: boolean;
  dateRange: string;
}

export const projects: Project[] = [
  {
    slug: "doctor-prescription-app",
    title: "DocDesk — Doctor Prescription Platform",
    type: "launch",
    status: "live",
    oneLiner:
      "Web platform where doctors write, share, and verify prescriptions; patients book visits and view their prescriptions.",
    problem:
      "Doctors write on paper and patients lose prescriptions or photo them into chat threads (inferred from landing copy and code).",
    whatIDid: [
      "Sole author of 4 repos: NestJS API, React doctor dashboard, Next.js patient app, Express medicine search microservice",
      "Structured prescription domain with QR share/verify tokens and role-scoped queries",
      "Auth with OTP (email+SMS), Google login, rotating refresh tokens, Cloudflare Turnstile, and OpenFGA relationship-based prescription sharing (patient=owner, doctor=viewer)",
      "Offline prescription drafts auto-saved to IndexedDB with resume UI and learned input suggestions",
      "Medicine search: Postgres source of truth with Meilisearch dual-write, weighted fields, typo tolerance",
      "Observability: 14 Prometheus metrics, Grafana + Loki + Uptime Kuma dashboards, node_exporter on the host",
      "CI/CD: GitHub Actions SSH deploys to a VPS, PR pipeline (lint/build/migrate/test), Doppler-managed secrets",
      "ADRs and architecture docs for scheduling slots, conflict math, Rx numbering, and authorization",
    ],
    techStack: [
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "TypeORM",
      "Redis",
      "BullMQ",
      "React 19",
      "Vite",
      "Next.js 15",
      "Express",
      "Meilisearch",
      "OpenFGA",
      "Docker",
      "GitHub Actions",
      "nginx",
      "Prometheus",
      "Grafana",
      "Loki",
      "Doppler",
      "Cloudflare R2",
      "Cloudflare Turnstile",
    ],
    outcome:
      "Live at docdesk.bd and app.docdesk.bd (HTTP 200 verified 2026-11-19). 249 commits, solo, May–Aug 2026. Traction not recorded in the repo.",
    links: {
      live: "https://docdesk.bd",
      repo: "https://github.com/SynZora/prescription-app-backend",
    },
    featured: true,
    dateRange: "May 2026 – Aug 2026",
  },
  {
    slug: "keywordfix",
    title: "KeywordFix — AI Negative-Keyword Engine for Google Ads",
    type: "launch",
    status: "live",
    oneLiner:
      "Chrome extension, dashboard, and AI engine that syncs search terms from the Google Ads API, detects wasted-spend queries, and adds them as negatives — automatically or after review.",
    problem:
      "PPC marketers export search-term reports to spreadsheets, filter them by hand, and paste negatives back into Google Ads — a loop that runs weekly and still misses queries while the budget leaks. KeywordFix closes that loop in the browser, then automates it through the Google Ads API (inferred from landing copy; engine owner-confirmed).",
    whatIDid: [
      "Sole author of both repos: Next.js 16 web app and Manifest V3 Chrome extension",
      "Google Ads API integration: OAuth-connected accounts with periodic search-term sync, no manual exports",
      "AI detection layer: scores each term for relevance against per-account preferences and campaign context, flagging negative candidates with a stated reason",
      "Two application modes per account: automatic (applied immediately with an undo trail) or approval queue (one-click review before applying)",
      "Every AI decision logged with term, matched preference, reason, and resulting negative — reviewable and reversible",
      "Content script that captures keywords from Google Ads via text selection and row checkboxes, re-attaching to dynamic rows with a MutationObserver",
      "Match-type formatting (broad/phrase/exact) with copy and .txt export — all keyword data stays local to the browser",
      "Server-side license keys with 32-byte device binding, one-device activation, and a switch-device flow so the extension can't self-authorize",
      "Team accounts: organizations, invitations with expiring tokens, per-member licenses, org/system admin roles",
      "Auth with email/password, Google sign-in, hashed OTPs with attempt/resend caps, RS256 JWT",
      "Admin console: paginated user search, tagging, single and bulk email sent sequentially to avoid SMTP throttling",
    ],
    techStack: [
      "TypeScript",
      "Next.js 16",
      "React 19",
      "React 18",
      "Vite",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "shadcn/Radix",
      "TanStack Query",
      "TanStack Table",
      "Zustand",
      "Chrome Extension MV3",
      "Google Ads API",
      "OAuth 2.0",
      "LLM classification",
      "JWT (RS256)",
      "Nodemailer",
      "Vercel",
    ],
    outcome:
      "Live at app.keywordfix.io on Vercel (HTTP 200 verified 2026-11-19). The AI negative-keyword engine is built and running — connected accounts sync search terms on a schedule and apply negatives automatically or through the review queue. 159 commits, solo, Jun 2025 – Jul 2026. Stripe payments and coupons were built, then shelved to branches; Chrome Web Store listing status unknown; traction not recorded.",
    links: {
      live: "https://app.keywordfix.io",
      repo: "https://github.com/toahabhuiyan/keyword-fix",
    },
    featured: true,
    dateRange: "Jun 2025 – Jul 2026",
  },
  {
    slug: "baseerah",
    title: "Baseera — Offline Islamic Practice Tracker",
    type: "launch",
    status: "pre-launch",
    oneLiner:
      "Offline-first Android app: prayer times with reliable Azan alarms, Quran reader with audio, worship counters, and wellbeing tracking — all on-device.",
    problem:
      "Users juggle a prayer-time app, a Quran app, a paper zikir counter, and a habit tracker; most apps require accounts and leave the phone (inferred from feature set).",
    whatIDid: [
      "Sole author (80 commits, React Native + Expo)",
      "Local notification scheduler: 5-day exact-alarm buffer, reboot detection by comparing saved schedule to the OS queue, hourly background-task refill, settings-hash rescheduling, retry/backoff",
      "Prayer tracking with weekly progress from Aladhan API, GPS location with a fallback ladder (saved → permission states → Mecca default)",
      "Quran reader with bundled base edition, on-demand edition downloads, favorites/last-read, and a resumable per-surah audio download state machine",
      "Ibadah counters (duas, ayats, zikir with haptics, good deeds) on a date-keyed AsyncStorage pattern",
      "Wellbeing: Google Fit/HealthKit adapter behind a feature flag with permission-nag guards, MET-based exercise calories",
      "Validated JSON backup export/import with per-key conflict resolution (overwrite/keep/merge)",
    ],
    techStack: [
      "TypeScript",
      "React Native 0.81",
      "Expo SDK 54",
      "Expo Router",
      "expo-notifications",
      "expo-background-task",
      "expo-location",
      "TanStack Query",
      "Zustand",
      "AsyncStorage",
      "Google Fit",
      "HealthKit",
      "EAS Build",
    ],
    outcome:
      "Never launched. Version 4.1.2 with EAS dev/preview/production build profiles ready; Play Store submission blocked on privacy policy, versionCode, and store listing assets. Paused since May 2026. Traction not recorded.",
    links: {
      repo: "https://github.com/SynZora/Baseerah",
    },
    featured: false,
    dateRange: "Jan 2026 – May 2026",
  },
  {
    slug: "ai-rag-chatbot",
    title: "AI RAG Chatbot — Chat With Your Documents",
    type: "hobby",
    status: "unfinished",
    oneLiner:
      "Multi-tenant platform that trains a chatbot on your text, PDFs, or website and answers questions only from that content, with citations.",
    problem:
      "LLMs hallucinate on private documentation; built to learn the RAG process end-to-end (stated goal).",
    whatIDid: [
      "Ingestion pipeline: PDF extraction, text paste, sitemap-first website crawling, custom chunking with an experimental semantic mode",
      "Hybrid retrieval in Qdrant: dense + custom hashed sparse vectors fused via RRF, tenant-filtered by chatbotId",
      "Retrieval orchestration: history trimming, LLM query rewriting for follow-ups, confidence-gated multi-query expansion, parent-chunk dedup, strict prompt boundary, citations on every answer",
      "Rate-limited BullMQ training jobs with persisted progress and failure state (batches of 10, 60 chunks/min)",
      "Multi-tenant NestJS backend: org-scoped authorization, refresh-token auth with OTP, health checks, structured logging, LLM-generated conversation analytics",
      "React dashboard plus embeddable iframe chat widget; axios layer with queued 401 refresh",
    ],
    techStack: [
      "TypeScript",
      "NestJS",
      "Qdrant",
      "Gemini API",
      "BullMQ",
      "Redis",
      "PostgreSQL",
      "TypeORM",
      "React 19",
      "Vite",
      "TanStack Query",
      "Zustand",
      "Cheerio",
      "pdf-parse",
      "Docker Compose",
    ],
    outcome:
      "Not deployed; built as a learning project. Backend last commit Sep 2026 (flagship work unmerged on `query-extender` branch); no tests, no CI. Portfolio claims in the repo's summary file were checked against code and corrected (iframe, not Shadow DOM; no streaming; custom sparse vectors, not BM25).",
    links: {
      repo: "https://github.com/toahabhuiyan01/chatbot-backend",
    },
    featured: true,
    dateRange: "Nov 2025 – Sep 2026",
  },
];
```
