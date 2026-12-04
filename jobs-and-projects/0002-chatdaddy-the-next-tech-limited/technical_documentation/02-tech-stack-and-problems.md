# Document 2 — Tech Stack and Problems Solved

This document describes the technologies I used and the engineering problems I solved across the ChatDaddy platform. Levels of use are based on the volume and depth of my changes, not on a self-rating.

---

## A) Tech stack

### Languages

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| TypeScript | All services and the modern React frontends; typed handlers, entities, API contracts and React props/state. | **Heavy** — the primary language across all 1,866 substantive commits. | CRM tickets, campaigns, round-robin, custom fields. |
| JavaScript / JSX | Legacy React components, small utility scripts and a few `.jsx` notification components. | Light–regular | `src/Notifications/ConditionRow.jsx`, legacy admin components. |
| SQL | TypeORM entity/query definitions, indexes and migrations across four services. | Regular | `OrderData` indexes, campaign `accountIds` migration. |
| YAML | OpenAPI contracts, Serverless configs and GitHub Actions workflows. | Regular | `openapi.yaml` in IM/payments, NLP workflows. |
| JSON | White-label brand configs, notification templates, locale catalogs, service config. | Regular | `src/Whitelabelling/apps/*.json`, auth `templates.json`. |

### Frameworks and runtimes

| Framework / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| React | Built and refactored pages, tables, forms, drag-and-drop boards and modals. | **Heavy** — 1,051 substantive commits in the dashboard plus the admin panel. | Orders page, CRM board, Inbox panels, notification builder. |
| Material UI (MUI) | Built UI with the shared `Grid`/theme system, MUI inputs, dialogs, data grids and date pickers. | **Heavy** | Component refactors, CRM cards, filter popovers. |
| React Admin | Extended the internal admin resources, data provider and custom CSV upload screens. | Regular | Bulk subscriptions, teams, products, subscriptions. |
| Chrome Extensions (Manifest V3) | Built the popup app, content script and `chrome.*` integrations (tabs, scripting, cookies, storage). | **Heavy within `chrome-extension`** (~58% of that repo) | Shop credential bridge, extension detection marker. |
| `react-query` | Data fetching/caching for login, teams, trackings and services. | Regular | Extension hooks (`useChatDaddyLogin`, `useTrackings`). |
| `@chatdaddy/client` | Generated API client for auth, teams, trackings and services. | Regular | Extension login/tracking flows. |
| Node.js + Express + `openapi-backend` | Implemented route handlers behind an OpenAPI-first backend. | **Heavy** | Campaigns, shop/order APIs, CRM APIs, payments. |
| TypeORM | Entities, relations, migrations, indexes and query builders. | **Heavy** | `OrderData`, campaign scheduling, account assignees. |
| Serverless Framework (AWS Lambda) | Worked within the serverless deployment model and handler lifecycle. | Regular | Service route handlers and `serverless.yml` changes. |
| Formik + Yup | Built validated forms for boards and custom fields. | Regular | CRM board add/edit, custom-field editor. |
| DnD Kit / react-dnd / React Flow | Drag-and-drop ticket stages, sortable custom fields and flow-canvas work. | Regular | CRM board DnD, field ordering, flow builder. |
| Jest + Supertest + ts-jest | Wrote and maintained unit/integration tests for services. | Regular | Campaign scheduling, purchases, Pocket Pay, CRM tickets. |

### Databases

| Database | How I used it | Level of use | Example feature |
|---|---|---|---|
| PostgreSQL | Primary relational store for auth, shop, IM, payments and NLP services; indexes and migrations. | **Heavy** | Order data, payment records, CRM-adjacent tables. |
| MongoDB | Document queries and operators for IM chats, contacts and CRM boards/tickets. | Regular | `src/repository/mongodb/operators/crm-*.ts`. |
| MySQL | Campaign service persistence and migrations. | Regular | Campaign `accountIds`, broadcast-hour columns. |

### Cloud / DevOps

| Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| AWS Lambda | Runtime for the serverless services I worked in. | Regular–heavy | All backend handlers. |
| AWS S3 / SNS | File/attachment storage and event notifications. | Light–regular | Attachment fields, notifications. |
| Serverless Framework | Deployment configuration and local offline testing. | Regular | `serverless.yml`, handler setup. |
| GitHub Actions | Fixed and maintained lint/test/deploy workflows. | Regular | NLP CI repair (13 commits). |
| SendGrid | Partner-specific email notifications. | Light | Auth notification sender config. |
| Stripe | Subscription/payment flows in admin and payments service. | Regular | Admin subscriptions, payment records. |
| Pocket Pay | New payment provider integration. | Regular | Payment links and webhooks. |
| OpenAPI / Stoplight | Contract-first API design; generated TypeScript types. | Regular | 23 IM commits touched `openapi.yaml`. |
| Firebase / web-push | Notification delivery channels in auth. | Light | Notification pipeline context. |
| Chrome Web Store API (`chrome-webstore-upload`) | Automated zip/upload/publish of the extension. | Regular | `scripts/push-to-webstore.js`, `.github/workflows/deploy.yml`. |

### Testing

| Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| Jest | Service unit/integration tests. | Regular | Campaign scheduling, CRM, Pocket Pay. |
| Supertest | HTTP-level route tests. | Regular | Shop/order and IM route tests. |
| `chance` | Fixture/data generation in tests. | Light | Test setup utilities. |
| `ChromeInterface` mocks | Replaced `chrome.*` APIs when running the popup in a normal browser. | Light | `src/chrome-interface/mock.ts`. |

### Libraries

| Library | How I used it | Level of use | Example feature |
|---|---|---|---|
| `libphonenumber-js` | Phone parsing, country-code normalization and validation. | Regular | Default country code in the shop service. |
| `pino` | Structured logging in service handlers. | Regular | Payment/order/CRM logging. |
| `mustache` | Variable substitution in message text and attachments. | Light–regular | Templated attachments. |
| `date-fns` / `moment` | Date formatting, timezones and scheduling. | Regular | Broadcast windows, ticket timers. |
| `csv-string`, `react-csv`, `csvtojson` | CSV import/export. | Regular | Admin bulk subscriptions, order CSV export. |
| `jsonwebtoken` | Token handling in service/auth code. | Light | Auth/token paths. |
| `dagre` / React Flow | Flow layout and graph rendering. | Light–regular | Message-flow builder. |
| `react-joyride` / Product Fruits | Onboarding tours and product hints. | Light | Onboarding/white-label. |

---

## B) Problems solved

| Problem | Root cause | My solution | Skills demonstrated |
|---|---|---|---|
| Broadcasts could be sent at the wrong time | Campaigns had no activation window; scheduling was fixed. | Added broadcast-hour/time-range fields, next-schedule calculation and rescheduling logic, with tests and dashboard time pickers. | Domain modeling, scheduling, test design |
| Bulk campaigns could hit provider limits | No pacing option; fixed inter-message delay. | Added a turbo-mode/pacing option wired through to the send scheduler; capped a broadcast at 5,000 recipients. | Backend scheduling, rate-limit awareness |
| Delay-based bot flows could loop forever | Actions formed a graph; no cycle validation. | Built an adjacency-list + DFS cycle detector that rejects loops with a 400 error; added tests. | Graph algorithms, validation, defensive design |
| Order lists could not scale or sort reliably | Offset pagination and fixed ordering. | Cursor pagination keyed to the sort field, nulls-last ordering, DB indexes and stable column config. | API design, DB performance, pagination |
| Orders were not first-class data | The shop service only tracked external events. | Added the `OrderData` entity/migrations, indexes, order create/fetch routes and tracking IDs. | Schema design, migrations, data modeling |
| Phone numbers were inconsistent | No default country code; mixed formats. | Added default country code with `libphonenumber-js`, validation and repeated edge-case fixes/tests. | Data normalization, edge-case handling |
| Partners needed separate branding | Hardcoded ChatDaddy assets and copy. | JSON-driven white-label configs, theme overrides, conditional pages, partner-specific billing and notification templates. | Multi-tenancy, config design, UX |
| Notification rules were inflexible | Fixed templates; no conditions or schedules. | Built a trigger builder with service/event selection, condition rows, delays, limits and schedules. | Complex UI state, API modeling |
| Agents could not tell who owns a chat | No channel/account assignees or scoping. | Added account assignees, `ACCOUNT_READ` scope checks, assignee-aware queries and dashboard controls. | Access control, data modeling, security |
| Assignment was unfair/manual | One account or random assignment. | Persisted per-account `nextAssignee` and rotated across accounts/teammates. | Stateful scheduling, concurrency awareness |
| Contact PII was exposed broadly | Queries returned phone/email to all users. | Stripped sensitive fields unless authorised; added filters, indexes and tests. | Privacy, query design |
| Admin subscription setup was manual | One-at-a-time UI. | CSV bulk upload with validation, progress and per-row errors; full-list export beyond 1,000 rows. | UX, CSV parsing, error handling |
| Excluded products still counted | Purchase query ignored exclusions; promo codes stacked with discounts. | Filtered excluded products in purchase queries; blocked promotion codes when a discount applied; extended tests. | Business logic, testing |
| Attachments could not be personalised | Static URLs only. | Mustache-based substitution from custom fields/variables, with validation and tests. | Templating, safe URL handling |
| CRM lacked lifecycle data | Tickets had no stage history or timers. | Added `prevStageId`, `minResponseTime`/`minCloseTime`, last-ticket date and activity log. | Event-driven data, analytics |
| Custom fields were text-only | Rigid schema. | Typed fields (number, link, attachment, single-select), validation, DnD ordering, pin/unpin. | Schema design, extensibility |
| CI/CD was broken in the NLP service | Outdated Node/toolchain and broken deploy config. | Fixed workflow Node version, install steps, token wiring and deploy script. | DevOps, CI debugging |
| Duplicated UI primitives slowed changes | Ad-hoc buttons/dialogs/text fields per page. | Moved to shared components; mass-migrated `MUIComponents` to `Components`. | Refactoring, design systems |
| Shop platforms blocked integrations with captcha/2FA | No API login path; manual credential sharing. | Built a Chrome extension that reuses the logged-in browser session's cookies/tokens and creates a ChatDaddy tracking. | Browser extension APIs, security/privacy, UX |
| Chrome APIs made the app hard to run outside Chrome | Direct `chrome.*` calls everywhere. | Introduced a `ChromeInterface` repository abstraction with real and mock implementations. | Abstraction, testability |
| Every reseller brand needed a separate extension build | Hardcoded manifest, name and icons. | Template-driven `prepare:visuals` plus CI that builds and publishes each brand. | Build tooling, DevOps, multi-tenancy |
| Users didn't know why an integration failed | No scope/permission feedback; rigid credential form. | Validated user scopes, surfaced missing permissions and rendered optional params from the service schema. | API validation, UX |
| The web app couldn't detect the extension | Separate extension and web contexts. | Content script injects a marker; the dashboard polls it and advances the setup flow. | Cross-context integration |

---

## C) Engineering practices shown (with evidence)

**Testing.** Backend work includes substantial test changes: 79 commits in `chatdaddy-service-im` included test files, 48 in `chatdaddy-service-easysend`, 28 in campaigns, 15 in NLP, 11 each in auth and bots, and 8 in payments. I touched 9 unique test files in IM, 8 in the shop service, 7 in NLP, 5 in campaigns, 4 in bots and 11 in auth. Examples: `src/tests/test.payments-pocketpay.ts`, `src/tests/test.purchaseCorrectness.ts`, `src/tests/test.crm-board.ts`, `src/tests/test.CampaignRun.ts`, `src/tests/test.botsRun.ts`.
**Honest gap:** none of my dashboard commits touched `src/Tests`; the frontend work relied on manual/QA verification rather than automated tests.

**OpenAPI-first API design.** 23 of my IM commits touched `openapi.yaml`, plus 4 in payments, 2 in the shop service and 1 each in campaigns and bots. I edited schemas and regenerated `src/types/gen.ts` before implementing handlers (`src/routes/*`, `src/types/*`).

**Database migrations.** 27 commits in the shop service and 15 in campaigns included migrations (plus 5 in IM, 4 in auth, 3 in payments, 2 in NLP, 1 in bots). Examples: `src/migrations/*OrderData*`, `src/migrations/*accountIds*`, `src/migrations/*cancelIfReplyReceived*`, `src/migrations/*AddAssigneeAccount*`.

**Code review iteration.** 67 committed subjects explicitly mention "review" (44 in the dashboard alone), showing an iterative review-and-rework loop rather than one-shot merges. Shared directories show the same: many of my commits are small follow-ups on review feedback.

**Refactoring.** I repeatedly consolidated duplicated UI and logic: shared Button/Dialog/TextField/Grid components, the ~350-file `MUIComponents` → `Components` move, and state extraction into stores (`OrderStore`, `CRMBoardStore`, `CrmTicketStore`).

**CI/CD.** 13 commits in NLP plus 2 each in campaigns and auth fixed workflows, Node versions, install steps, tokens and deploy scripts (`.github/workflows/*`). In `chrome-extension` I set up GitHub Actions that builds, zips and publishes branded extensions to the Chrome Web Store (`.github/workflows/deploy.yml`, `scripts/push-to-webstore.js`).

**Testability through abstraction.** The extension's `ChromeInterface` wraps every `chrome.*` call behind an interface with a mock implementation, so the popup UI can run and be developed in a normal browser (`src/chrome-interface/{index,chrome,mock}.ts`).

**Documentation.** Limited: a few `doc:`/comment commits and explanatory comments in complex logic (e.g., the delay-loop finder and country-code rules). I did not write READMEs or runbooks; that is a gap to acknowledge.

**Performance and data access.** Cursor pagination, nulls-last ordering, composite indexes (`teamId`/`orderId`, `paymentOrderId`), subqueries instead of multiple round-trips, and btree-vs-brin index choices.

**Security and privacy.** Scope checks (`ACCOUNT_READ`), PII stripping on contact queries, validation at API boundaries (`Boom` errors, OpenAPI schemas) and safe URL/attachment handling.

**Localization and responsive UI.** Frequent locale-catalog integration and responsive/mobile layout fixes (e.g., side-panel behaviour, text wrapping, tables), following the dashboard's Grid/flex and MUI spacing conventions.

---

## D) Ownership calibration (what I authored vs what I touched)

The platform is a large shared codebase. These are the honest boundaries:

**Predominantly mine**
- `frontend-dashboard/src/CRM` — 127 commits from me vs 13 from everyone else combined. I built the board and ticket UI.
- `frontend-dashboard/src/CustomFields` — only my commits. I built the typed custom-field feature.
- `frontend-dashboard/src/Notifications` — 111 commits from me vs ~80 from all other authors combined. I was the primary contributor.
- `chatdaddy-service-easysend/src/payment-systems` — 30 commits from me (largest), including Pocket Pay.
- `chatdaddy-service-easysend` routes — 84 commits from me (largest single contributor).

**Shared — I made a significant but not sole contribution**
- `frontend-dashboard/src/Orders` — 82 commits from me, then Dylan Mahony (24), Abhijeet Varma (15) and Ammar Sura (14). I built the original page and much of the 2022–2023 iteration, but do not claim the whole module.
- `frontend-dashboard/src/Inbox` — 162 commits from me; Adhiraj Singh (460) and Dylan Mahony (355+) are the main owners. I added bulk actions, profile/panel work, attachments and ticket integration.
- `frontend-dashboard/src/Whitelabelling` — 30 commits from me, Noman Baig 27, Adhiraj Singh 20. I added several partner configs and theme/conditional-UI changes.
- `frontend-dashboard/src/FlowBuilder` and `src/BotBuilder` — primarily Dylan Mahony, Evan Igwilo, Adhiraj Singh and Vivek Chauhan. I contributed delay actions, the duration picker and dynamic-flow changes.
- `chatdaddy-service-im` — Adhiraj Singh dominates the repository/routes/utils (600 route commits, 194 repository commits). My 199 commits are concentrated in specific features: account assignees, contact filters/privacy, round-robin, attachments and CRM ticket endpoints.
- `chrome-extension` — 56 non-merge commits from me (69 raw including merges), about 58% of the repo's 97 non-merge commits. I built the core popup app, Shopline/Shopee/Tokopedia integrations, the credential schema, white-label builds, Web Store CI and the late-2023 redesign. The TikTok Shop / TikTok Inbox integrations are primarily Ammar Sura, Raj Vaya and Adhiraj Singh's work; I only touched shared config/team-detail code in those paths.

**Mostly mechanical (authored by me, but low design ownership)**
- `MUIComponents` → `Components` move (~350 files), Dialog/TextField/Button/ProgressButton refactors, directory renames, locale formatting and lockfile updates. These are real work but are bulk edits, not feature design.

**Excluded from counts**
- 601 merge/PR-integration commits authored by my identities.
- 77 noise-only commits (lockfiles, locale catalogs, generated `gen.ts`, `index.template.html`).
- `index.template.html` appears in 310 dashboard commits because it is a template/build-adjacent file; it is not feature work.

**Branch caveat**
- Dashboard `master` is the staging branch; `production` serves users. 1,002 of my 1,106 dashboard commits are on `origin/production`.
- The shop service used squash merges: many original feature-branch commits are represented on `master` by one squashed PR commit (e.g., #87, #95, #101), so original hashes are not ancestors of `master` even though the work shipped.

---

## E) Questions to make this document stronger

1. What were the real usage numbers for CRM, custom fields, notifications and orders?
2. What is your exact job title and team size, and who reviewed your work?
3. Which service deploys/releases corresponded to these features, and when?
4. What measurable outcomes can be attached (tickets reduced, time saved, conversion, latency, revenue)?
5. Which partner brands were live in production during your tenure?
6. Did Pocket Pay process real transactions, and at what volume?
7. For shared modules, can you confirm which specific pieces were yours?
8. Were the NLP CI fixes permanent or a stopgap?
