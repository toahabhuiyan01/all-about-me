# ai-rag-chatbot — Learning Story

## Context

- **Git identities:** Toaha Bhuiyan — `67577253+toahabhuiyan01@users.noreply.github.com` (sole identity)
- **Project:** AI-RAG-ChatBot — 2 repos: `backend` (remote `toahabhuiyan01/chatbot-backend`) and `frontend-dashboard` (remote `toahabhuiyan01/ai-chatbot-frontend-dashboard`)
- **Type:** HOBBY (built to learn RAG and how AI chatbots work)
- **Team:** SOLO — 100% of commits authored by Toaha Bhuiyan
- **Status:** Unfinished — no deployment, no live URL. Backend last commit Sep 19, 2026 (on branch `query-extender`); `main` hasn't moved in ~9 months.
- **Live URL:** none found

---

## Step 1: Project snapshot

**What it is, in one sentence:** A multi-tenant "chat with your own documents" platform — you train a chatbot on your text, PDFs, or website, embed it on your site, and it answers questions only from your content with citations.

| | |
|---|---|
| Date range | Nov 2, 2025 – Sep 19, 2026 (backend); frontend Nov 9 – Dec 20, 2025 |
| Total commits | 62 (backend 42 · frontend 20) |
| My commits | 100% (solo) |
| Current state | Partial/stale — flagship RAG features sit unmerged on `query-extender`; no deployment anywhere |

**Deployment evidence:** None for the app itself — no Dockerfile for the Node apps, no CI/CD, no hosting config. The only Docker artifact is `docker-compose.infrastructure2.yml` (local Qdrant + Postgres 17 + Redis 8 + Adminer), plus a commented-out OpenTelemetry/Elasticsearch stack from an abandoned experiment.

**Maturity signals:**
- Tests: Not found — the single scaffold e2e test targets a controller that doesn't exist (it would fail); no unit tests; frontend has no test script
- README quality: backend README is genuinely good (stack, env vars, migrations, troubleshooting); frontend README is untouched Vite boilerplate
- License: No LICENSE (`UNLICENSED`, "private, internal use")
- Design notes: `what-next.md` (RAG context strategies), `prompt.md` (roadmap) — thoughtful
- Error monitoring / analytics / payments: Not found
- Auth: Full backend (register creates org, refresh rotation, email OTP, Google/Apple login) — frontend ships only email/OTP
- Onboarding: Partial — auth pages work; dashboard home is a template stub

---

## Step 2: What was built

### 1. The RAG pipeline (the point of the project)
- **Ingestion:** text paste, PDF extraction (`pdf-parse` + page-number/noise heuristics), website crawling (sitemap-first, then landing-page fallback, cheerio, same-origin + binary filters, batches of 5 with 10s timeouts)
- **Chunking:** fully custom — paragraphs → sentences → grouping (≥100 chars, ≥2 sentences), plus an optional semantic mode that embeds sentences and groups by cosine similarity ≥ 0.75; produces parent-child chunks with a context header
- **Embeddings:** Gemini `gemini-embedding-001`, 768-dim, Redis-cached 1h, retry wrapper
- **Storage:** Qdrant with named `dense` + `sparse` vectors, payload index on `chatbotId` for tenant filtering
- **Hybrid search:** custom hashed sparse vectors (FNV1a into 2¹⁶ vocab, `1 + log(tf)`) fused with dense vectors via Qdrant's native **RRF** — dense-only fallback if it fails
- **Retrieval orchestration** (`chat.service.ts`, ~620 lines): history trimmed to a 4k-token budget → LLM rewrites follow-ups into standalone queries → search topK=20 → if the top score is below 0.7, an LLM generates 3 expanded queries and re-searches → parent-chunk dedup → strict prompt with an explicit "no relevant information found" fallback → Gemini 2.5 Flash reply + citations
*Key files:* `backend/src/chat/chat.service.ts`, `backend/src/qdrant/qdrant.service.ts`, `backend/src/text-splitter/text-splitter.service.ts`, `backend/utils/sparse-vector.ts`

### 2. Async training jobs
BullMQ `training-queue` with a processor that persists `TrainingJob`/`TrainingChunk` rows, embeds in batches of 10 with deliberate rate limiting (60 chunks/min, 10s between batches), tracks progress, and records failures — so large uploads never block the API.
*Key files:* `backend/src/message-queue/training-job.processor.ts`

### 3. Multi-tenant platform plumbing
Register → creates an organization; every chatbot operation re-checks `chatbot.organizationId === user.organizationId`; Qdrant searches filtered by indexed `chatbotId`. Refresh-token rotation, email OTP with attempt/resend caps, Google/Apple social login, roles (Owner/Admin/member). Ops basics: pino logs with redaction + request IDs, Terminus health checks on all three stores, throttler, Helmet, validation whitelist, Swagger.
*Key files:* `backend/src/auth/`, `backend/src/iam/`, `backend/src/app.module.ts`

### 4. LLM-driven conversation analytics
Every minute, a cron picks due conversations and runs an LLM analysis (sentiment, satisfaction, topics, intent distribution, resolution status, auto-generated chat name) through a second BullMQ queue, then aggregates per chatbot. Dashboard shows the stats; users can thumbs-up/down replies.

### 5. Dashboard and embeddable widget (React + Vite)
Chatbot CRUD, training dialogs (text/file/website/jobs with progress polling), conversation review with cursor pagination, analytics cards, admin test-chat with markdown + citation scores. A second Vite config builds `widget.js` (IIFE) whose loader injects a fixed-position **iframe** and resizes it via `postMessage`; sessions persist in `localStorage`.
*Key files:* `frontend-dashboard/src/widget/embed.ts`, `src/lib/http.ts` (401-refresh request queueing), `src/pages/bots/ChatbotDetailsPage.tsx`

### Architecture overview

```
Customer website                          frontend-dashboard (Vite/React)
 <script data-bot-id> ──► widget.js ──►      dashboard SPA: auth, training,
                          iframe             chat review, analytics
                                  │ HTTPS REST /v1
                                  ▼
                       backend (NestJS, 17 modules)
             auth · iam · chat · chatbot-training · analytics
             BullMQ: training-queue / analytics-queue / main-queue
              │            │            │             │
        PostgreSQL      Redis       Qdrant        Gemini APIs
        (TypeORM,      (cache,    (dense+sparse   (chat, rewrite,
         13 entities)   OTP,      vectors,         embeddings)
                        queues)    chatbotId index)      +
                                                     Cohere rerank (gated)
Deploy: none (local docker-compose for infra only)
```

**Attribution:** All work is Toaha Bhuiyan's (solo).

---

## Step 3: Learning story

**1. One-liner:** A multi-tenant "chat with your documents" platform — train a chatbot on your own content, embed it anywhere, get cited answers that stay inside your content.

**2. Why it's interesting:** The idea is the honest fix for LLM hallucination on private data: retrieve the relevant text first, then make the model answer only from it. The technical itch was the whole RAG stack — chunking strategy, embeddings, vector search, hybrid retrieval, prompt boundaries — plus the boring-but-real parts (queues, tenancy, rate limits) that tutorials skip.

**3. What I built**
- A full ingestion pipeline: PDFs, pasted text, and sitemap-driven website crawling, with custom chunking (including an experimental semantic mode) and rate-limited async embedding jobs in BullMQ
- A hybrid retrieval layer in Qdrant: dense + custom sparse vectors fused with RRF, query rewriting for follow-ups, confidence-gated query expansion, parent-chunk dedup, and citations on every answer
- A multi-tenant NestJS backend: org-scoped authorization, refresh-token auth with OTP, health checks, structured logging, LLM-generated conversation analytics
- A React dashboard plus an embeddable iframe chat widget with a 401-refresh request queue

**4. What I learned**
- RAG failure modes are retrieval problems: coreference ("what about the second one?"), off-topic chunks polluting context, and models answering from memory when context is empty — each needs its own mechanism (query rewrite, confidence threshold, hard prompt boundary)
- Hybrid search: pure embeddings miss rare terms/acronyms, so I built sparse vectors myself and let RRF fuse them
- Feature flags and graceful degradation: every retrieval stage falls back (hybrid → dense → original query) instead of failing the request
- Production shape: queues with persisted job state and rate limits separate a demo from a system
- **Also learned what my own claims were worth:** the portfolio summary in this folder overstates three things (see Step 5) — checking claims against code was itself the lesson

**5. Tech stack used (depth)**
| Tech | Depth | How |
|---|---|---|
| NestJS 11 / TypeScript | Heavy | 17-module backend, DI, guards, Swagger |
| Qdrant | Heavy | Named dense/sparse vectors, RRF hybrid, tenant filters |
| Gemini (`@google/genai`) | Heavy | Chat, embeddings (768-d, Redis-cached), query expansion |
| BullMQ + Redis | Regular | Training and analytics queues with rate limiting |
| PostgreSQL + TypeORM | Regular | 13 entities, migrations-only |
| React 19 + Vite + TanStack Query + Zustand | Regular | Dashboard, widget, refresh-queue axios layer |
| Cohere rerank | Light | REST client, feature-flagged — effectively dead code today |
| LangChain / okapibm25 | Light | Declared as dependencies but unused (experiment leftovers) |
| Cheerio + pdf-parse | Regular | Website crawling and PDF extraction |

**6. The most interesting problem I solved**
A user asks "does it cover that too?" and a naive RAG system retrieves chunks about *that* without knowing what "that" is. I solved it in three layers: an LLM rewrites the follow-up into a standalone question using chat history; if retrieval still scores below a confidence threshold (0.7), a cheaper model generates three alternative phrasings, re-searches, and merges deduped results; and sibling chunks sharing a parent are collapsed so context space isn't wasted on repetition. Every stage degrades gracefully — rewrite failure falls back to the original query, expansion failure keeps the first results — and the prompt ends with an explicit "no relevant information found" branch so the model declines instead of inventing.

**7. Evidence**
- Key commits: `71a1182` (backend init), `e8ffffd` (last: "add Cohere reranking and native hybrid search with sparse vectors", Sep 19, 2026), branches `llm-exp`, `langchain-intro`, `website-training`, `open-telemetry` (abandoned), `query-extender` (current, unmerged)
- Key files: `backend/src/chat/chat.service.ts` (the pipeline), `backend/src/qdrant/qdrant.service.ts`, `backend/src/text-splitter/text-splitter.service.ts`, `backend/src/message-queue/training-job.processor.ts`, `frontend-dashboard/src/lib/http.ts`, `frontend-dashboard/src/widget/embed.ts`
- Design notes: `backend/what-next.md`, `backend/prompt.md`, `Product_Portfolio_RAG_Chatbot.md`
- Demo link: none

---

## Step 4: Tech & problems summary

| Tech | How I used it | Depth | Where |
|---|---|---|---|
| TypeScript | Both repos | Heavy | Everywhere |
| NestJS | Modular RAG backend | Heavy | backend |
| Qdrant | Hybrid vector search | Heavy | backend |
| Gemini API | Chat + embeddings + expansion | Heavy | backend |
| BullMQ/Redis | Rate-limited training jobs, analytics | Regular | backend |
| PostgreSQL/TypeORM | Entities, migrations | Regular | backend |
| React 19 + Vite | Dashboard + iframe widget (two builds) | Regular | frontend-dashboard |
| TanStack Query / Zustand / Formik | Data, state, forms | Regular | frontend-dashboard |
| Cheerio / pdf-parse | Web + PDF ingestion | Regular | backend |
| Cohere | Rerank API client (flag-gated) | Light | backend |
| LangChain / okapibm25 | Unused dependency leftovers | Light | backend |
| Docker Compose | Local infra only (Qdrant/Postgres/Redis) | Light | backend |

**Skills demonstrated beyond code (with evidence):**
- **Self-correction:** experiments visible as branches — LangChain chunking was tried, judged, and replaced by custom code; the OpenTelemetry stack was built and abandoned cleanly.
- **Honest technical writing (to apply going forward):** the repo's own portfolio file claims Shadow DOM, SSE streaming, and BM25 — the code has an iframe, no streaming, and custom hashed sparse vectors. The corrected claims are in Step 5.
- **Systems thinking:** persisted job state, rate limiting, and graceful degradation at every retrieval stage.

---

## Step 5: Honesty and safety

**Security scan:** No committed secrets. Backend `.env` is gitignored. `frontend-dashboard/.env` is tracked but contains only a backend URL — no rotation needed. Local docker-compose carries dev-infra credentials (typical for local-only compose files); don't reuse them anywhere real.

**Claims that don't match the code** (from `Product_Portfolio_RAG_Chatbot.md` — fix or drop before showing it):
- "Shadow DOM widget" → it's an **iframe** loader (similar benefit, different thing)
- "Server-sent events streaming" → **not implemented**; chat is a blocking POST with a simulated typing indicator
- "okapibm25 keyword matching" → the dependency is never imported; sparse vectors are a **custom** hashed TF scheme
- "LangChain recursive character splitters" → chunking is **custom**; LangChain is an unused dependency
- "Production-ready" → no deployment, no CI, no tests; avoid this word
- Cohere reranking exists but sits behind an apparently unreachable condition — treat as dead code until fixed

**Licensing / ownership flags:** No LICENSE file; dependencies unused-but-declared (LangChain, okapibm25) should be cleaned up. No third-party content was copied.

**Unclear / needs my input:** Is this purely a learning project, or do you intend to productize it?

**Questions that would make the write-up stronger:**
1. Did you demo it to anyone — what did they ask it that it got wrong?
2. Do you want to keep this as a learning story, or finish and deploy it?
3. Should the flagship work be merged from `query-extender` before anyone reviews the repo?
4. Any measured numbers (retrieval latency, answer quality before/after hybrid search)?
5. Which parts did an AI coding tool write vs. you — and how do you want to present that?
