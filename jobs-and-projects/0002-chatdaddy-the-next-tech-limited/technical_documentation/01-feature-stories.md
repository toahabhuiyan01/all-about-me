# Document 1 — Feature Stories

I worked across the ChatDaddy platform from June 2022 to June 2024, building customer-facing React features and the TypeScript services behind them.
My deepest ownership is in CRM/ticketing, typed custom fields, the shop/orders experience, campaign scheduling and account routing, and notification tooling.
I also shipped white-label partner configuration, admin bulk operations, and backend plumbing for chat assignment, contact privacy, payments, attachments and CI.

> Dates are author dates from git. Types: New feature · Improvement · Bug fix · Refactor · Performance · Infra/DevOps · Testing · Docs.
> "Impact not found, ask me" means no metric exists in the code, commits or PR text — I did not invent one.

---

### CRM boards and ticketing · New feature · Apr–Jun 2024
- **One-liner:** A Trello-style CRM where teams drag customer tickets across stages and manage them from the Inbox.
- **Problem:** ChatDaddy had chats and contacts but no sales/support pipeline — no ticket stages, ownership or response-time visibility.
- **What I did:**
  - Built the board UI: boards, configurable stages, drag-and-drop tickets, cards/details, activity log and filters.
  - Built the backing APIs and MongoDB repository: board/ticket CRUD, stage transitions, `prevStageId`, response/close timers, last-ticket date.
  - Wired tickets into Inbox rows and custom fields.
- **Outcome:** Teams can run a full ticket lifecycle inside ChatDaddy. Impact not found, ask me.
- **Evidence:** `15bfb0d32`, `9c8c642c4`, `53339af2d`, `cce0b587d`, `49aff0892`; backend `eb62dcc45`, `3848f88a6`, `bf3a5d06c`, `976cab39d`. Files: `src/CRM/*`, `src/routes/crm-board-*`, `src/repository/mongodb/operators/crm-*`.

### Typed custom fields · New feature · May–Jun 2024
- **One-liner:** Configurable contact and ticket fields with text, number, link, attachment and single-choice types.
- **Problem:** Custom data was plain text only, so teams could not capture structured values, reorder fields or pin the important ones.
- **What I did:**
  - Built a field manager with type-specific validation (`text`, `number`, `uri`, `attachment`, `single-select`).
  - Added drag-and-drop ordering, pin/unpin, attachment upload/download and validation.
  - Rendered fields in CRM cards, ticket details and Inbox profiles; added backend count/total support.
- **Outcome:** Structured customer data can be captured without schema changes. Impact not found, ask me.
- **Evidence:** `d4e2c7b50`, `1ade40a95`, `5d7bc5ea1`, `ec223041c`, `e6146363f`, `815f3ca50`; backend `09b9ceeea`, `b860cd737`. Files: `src/CustomFields/*`, `src/Inbox/ProfileView/CustomFields.tsx`.

### Orders dashboard · New feature · Jun 2022 – Apr 2023
- **One-liner:** The merchant-facing order table for ChatDaddy's shop/EasySend product: filter, sort, inspect, export and update orders.
- **Problem:** Orders placed through WhatsApp and shop integrations had no usable management screen.
- **What I did:**
  - Built the page from scratch: table, row and bulk actions, and a details view.
  - Added a filter drawer, configurable/sortable columns, cursor pagination, CSV export and inline status updates.
  - Extracted order state into a dedicated store shared with EasySend screens.
- **Outcome:** Merchants can manage order history end to end. No performance or adoption numbers in the repo.
- **Evidence:** `853343e89`, `b8d8e76ff`, `da00cd7fe`, `47fd5a67c`, `e2970cfde`, `c80c1bf88`, `d8f44e09c`. Files: `src/Orders/*`, `src/Controllers/OrderStore.ts`.

### Shop order-data model and tracking API · New feature · Oct 2022 – May 2023
- **One-liner:** Backend storage, querying and tracking for shop orders, plus the API the orders dashboard consumes.
- **Problem:** The shop service tracked external events but did not store orders as first-class records, so they could not be filtered, sorted or joined to tracking data.
- **What I did:**
  - Added the `OrderData` entity and migrations with `teamId`/`orderId`/date indexes.
  - Added order create/fetch routes, tracking IDs and WhatsApp order URLs.
  - Added server-side filtering, sorting, cursor pagination and nulls-last ordering.
- **Outcome:** Orders became queryable through indexed queries. No latency numbers recorded; ask me.
- **Evidence:** `04ef93b97`, `ad0c2010c`, `a1cb77a59`, `00e1e32cf`, `e7f7b52bd`, `ebcc5db80`, `32f1ef9bf`. Files: `src/entity/OrderData.ts`, `src/routes/order-data-get.ts`, `src/migrations/*OrderData*`.

### Pocket Pay payment integration · New feature · Feb–May 2024
- **One-liner:** A pluggable payment provider so merchants can create Pocket Pay links and receive payment webhooks.
- **Problem:** The shop service supported Stripe and PayEx but not Pocket Pay, limiting payment options in some markets.
- **What I did:**
  - Implemented the provider: auth, payment-link generation, webhook handling and status mapping.
  - Mapped cart totals into the provider's five product slots; added indexes and logging.
  - Wrote a payment test suite and added the dashboard registration/logo flow.
- **Outcome:** Pocket Pay works end to end for merchants. Transaction volumes not found, ask me.
- **Evidence:** `6d76dde59`, `5a02ab4c6` (PR #87), `d7c155c36` (#95), `385b94a51` (#101), `3b4489962` (#102); `src/payment-systems/pocket/*`, `src/tests/test.payments-pocketpay.ts`; dashboard `686f907a4`.

### Broadcast scheduling, activation windows and turbo mode · New feature · Jul 2022 – May 2023
- **One-liner:** Campaigns can be scheduled, restricted to allowed hours and paced for bulk delivery.
- **Problem:** Broadcasts had no time-window control or pacing, so teams risked sending at the wrong time or hitting provider rate limits.
- **What I did:**
  - Added `turboMode`, activation/broadcast-hour windows and next-schedule calculation with rescheduling and tests.
  - Built the dashboard time pickers, validation and campaign-detail display.
  - Capped a single broadcast at 5,000 recipients.
- **Outcome:** Sends respect configured windows and pacing. Delivery metrics not found, ask me.
- **Evidence:** `38a8a01b7`, `52a9f3e96`, `e90ecac5e`, `24f89310d`, `04f3d177c`, `8100a0637`; dashboard `27b89c3ff`, `5d3a60915`, `023779fe7`, `632acec82`. Files: `src/functions/send-messages.ts`, `src/Broadcasts/TimePicker.tsx`.

### Campaign account selection and round-robin delivery · New feature · Jul–Nov 2023
- **One-liner:** Campaigns can send from a pool of WhatsApp accounts, rotating fairly instead of pinning one number.
- **Problem:** A campaign used a single account; teams wanted to spread volume and avoid throttling one number.
- **What I did:**
  - Added `accountIds` to the campaign entity, migration and API.
  - Selected accounts round-robin and spread sends across them.
  - Added the same rotation to IM contact assignment, persisting `nextAssignee` per account and message direction.
- **Outcome:** Volume can be distributed across accounts. Throughput metrics not found, ask me.
- **Evidence:** `ab4dc0e3f`, `b7ff016c0`, `f1a1bb700`, `17930253c`, `f184e69ca`; IM `868ca43d9`, `7f95db8c1`. Files: `src/utils/fire-bot.ts`, `src/utils/smart-assign.ts`.

### Cancel scheduled messages on customer reply · New feature · Mar–Jun 2023
- **One-liner:** Automated campaigns, keyword replies and bot messages stop when the customer replies.
- **Problem:** Follow-up messages could be sent after a customer had already responded, making automations feel robotic.
- **What I did:**
  - Added `cancelIfReplyReceived` to campaigns and message flows.
  - Detected replies in IM's event handler.
  - Cancelled pending scheduled messages.
- **Outcome:** Fewer redundant follow-ups after a reply. Impact not measured, ask me.
- **Evidence:** `ac11902ac`, `3fb0faa7e`, `765a5ca33`, `88a15bfdf`, `8f40450d8`.

### Notification trigger builder · New feature · Mar 2023 – Feb 2024
- **One-liner:** A UI for turning shop and order events into conditional WhatsApp notifications.
- **Problem:** Notifications used fixed templates; teams could not define conditions, delays, limits or schedules per event.
- **What I did:**
  - Built the trigger builder: service/event selection and condition rows with include/exclude tests.
  - Added delay, limit and schedule options, plus credential setup.
  - Added list/detail layouts and test-trigger handling.
- **Outcome:** Non-engineering users can configure event notifications. Adoption data not found, ask me.
- **Evidence:** `920180548`, `6cc9ef14d`, `b221eddf3`, `cb8845fa3`, `00af1692c`, `4420161fa`. Files: `src/Notifications/*`.

### ChatDaddy Chrome Helper extension · New feature · Jan–Oct 2023
- **One-liner:** A Chrome extension that connects captcha/2FA-protected shops by reusing the browser's login cookies.
- **Problem:** Many shop platforms block API access with captcha/2FA, so ChatDaddy could not create tracking or notifications for them.
- **What I did:**
  - Built the popup app and a `ChromeInterface` abstraction (chrome APIs plus mocks) for cookie/token access.
  - Built the shared shop flow: detect login, extract cookies, map credentials and create/update a ChatDaddy tracking.
  - Added Shopline, Shopline Global, Shopee (later removed) and Tokopedia integrations plus the external credential schema.
- **Outcome:** Shops with captcha/2FA can be connected without storing passwords. Impact not found, ask me.
- **Evidence:** `63404bb`, `88a3caa`, `e15a3cf`, `4c51acc`, `0b53c2d`, `b48a578`, `a6662aa`, `856f1b6`. Files: `src/chrome-interface/*`, `src/pages/{ShopView,Home}.tsx`, `src/pages/shops/*`.

### Extension white-label builds and Web Store CI · Infra/DevOps · Jul–Aug 2023
- **One-liner:** One codebase publishes branded extension listings for ChatDaddy, MiniChat Pro and TwoWay.ai automatically.
- **Problem:** Each reseller brand needed its own extension name, icons and manifest, and manual Web Store uploads were slow and error-prone.
- **What I did:**
  - Added manifest/index/whitelabel templates and an `APP`-driven `prepare:visuals` script.
  - Added brand configs and assets for ChatDaddy, miniChatPro, TwoWay.ai and TrickTok.
  - Set up GitHub Actions to build, zip and publish each brand, plus the content-script marker the dashboard polls.
- **Outcome:** Branded builds publish from CI. Release metrics not recorded, ask me.
- **Evidence:** `3b33c27`, `9c52656`, `14ebee8`, `c251ec8`, `ac7fbba`. Files: `.github/workflows/deploy.yml`, `scripts/push-to-webstore.js`, `public/manifest.template.json`, `src/Whitelabelling/*`; dashboard handshake `b221eddf3`, `cf39e27c1`.

### Channel assignment and account access control · New feature · Dec 2022 – Jul 2023
- **One-liner:** Assign WhatsApp channels to team members and enforce who can read which chats and contacts.
- **Problem:** All team members could see all channels; there was no ownership or per-channel access control.
- **What I did:**
  - Added assignees to accounts, migrations and `ACCOUNT_READ` scope checks.
  - Made chat/contact queries and filters assignee-aware.
  - Added the dashboard channel-access UI and a "toggle all" control.
- **Outcome:** Teams can restrict channel/chat visibility by assignee. Impact not measured, ask me.
- **Evidence:** `5001989db`, `b5b508f11`, `f050d697e`, `43c5c5d19`; dashboard `192d7259b`, `c6e5aeef7`. Files: `src/utils/account-access-util.ts`.

### Contact filtering and PII protection · Improvement · Mar–Jul 2023
- **One-liner:** Richer contact filters (assignee, last contact, date range) with phone/email hidden unless permitted.
- **Problem:** Contact search was limited, and sensitive fields were returned to every user.
- **What I did:**
  - Added exclude-assignee, last-contact and date-range search with indexes.
  - Stripped phone/email unless the user was authorised.
  - Added the Audience filters and tests.
- **Outcome:** Faster, safer contact lookup. No query-time metrics; ask me.
- **Evidence:** `43c2aa5ba`, `15ac22e9a`, `9e5754e19`, `822767668`, `d176229bd`; dashboard `d38c9336d`, `6b40962f3`. Files: `src/repository/*`.

### Message-flow delays and loop prevention · New feature + Bug fix · Sep 2022 – Jun 2023
- **One-liner:** Delay actions in bot flows, plus validation that rejects impossible delay loops.
- **Problem:** Bots could not wait between messages, and once delays existed, flows could loop back into themselves indefinitely.
- **What I did:**
  - Implemented delay execution in the bot runner and a reusable duration picker in the dashboard.
  - Built an adjacency-list + DFS cycle detector that rejects delay loops at save time with a 400 error.
  - Added loop and success-path tests.
- **Outcome:** Invalid looping flows cannot be saved. Runtime metrics not found, ask me.
- **Evidence:** `97f028265`, `6808c28c9`, `d10727bdb`, `046ca290a`, `56b385471`, `6b89277a2`, `f738f04e8`. Files: `src/utils/action-delay-loop-finder.ts`.

### Partner and white-label branding · New feature · May 2023 – May 2024
- **One-liner:** Per-partner branding, billing, templates and notifications for ChatDaddy's reseller brands.
- **Problem:** ChatDaddy white-labels the product; each partner needed its own logos, theme, hidden pages, plans and notification identity.
- **What I did:**
  - Added brand configs/assets for miniChatPro, LalaChat, sendApi, myTwowayAi and TrickTok (themes, hidden pages, billing, legal links).
  - Fixed partner-specific email/WhatsApp senders and OTP templates in the auth service.
  - Added the ChatDaddy-HK partnership migration and events.
- **Outcome:** New brands launch from configuration rather than code branches. Impact not measured, ask me.
- **Evidence:** `f8b46cf6c`, `7e46fd872`, `18b1120fa`, `bd9b90a5a`, `1d384be63`, `fa573fdfb`; auth `5c384530b`, `8a04e9563`, `7dc643fc2`, `3c092451f`, `9df3b678d`. Files: `src/Whitelabelling/apps/*`.

### Admin bulk subscriptions and exports · New feature · Aug 2022 – Mar 2023
- **One-liner:** Internal ops can upload subscriptions in bulk and export the full subscription list.
- **Problem:** Support staff created subscriptions one at a time, and exports stopped at the first 1,000 rows.
- **What I did:**
  - Built a CSV upload flow with validation, progress and per-row error reporting.
  - Added a downloadable example template.
  - Replaced the capped exporter with a paged export that fetches all matching rows.
- **Outcome:** Bulk onboarding and complete exports. Time saved not measured, ask me.
- **Evidence:** `fdf1ee8a5`, `a633dbe3c`, `093458b28`, `3fe7f0d7e`. Files: `src/components/AddSubscriptions.tsx`, `src/utilities/useDataProvider.ts`.

### Admin payment-refactor migration · Improvement · Jun–Jul 2023
- **One-liner:** Migrated the admin panel to the new payments API (products, teams, subscriptions, auto-charge, referrals).
- **Problem:** The payments service was refactored; the admin UI still used old subscription and product endpoints.
- **What I did:**
  - Reworked the team, product, subscription and auto-charge screens and the data provider.
  - Added cancel/void subscription actions and payment-link creation.
  - Added product editing and referral support.
- **Outcome:** Admin operations kept working after the payments refactor. Downtime data not found, ask me.
- **Evidence:** `1d6df3e19`, `6f11864c6`, `f4af39aac`, `ba83864da`, `c6146fbff`. Files: `src/modules/{Team,Product,Subscription,AutoChargeProduct}.tsx`.

### Inbox bulk actions and chat experience · Improvement · Aug 2022 – May 2024
- **One-liner:** Bulk chat actions, richer contact panels, attachments and clearer send errors in the Inbox.
- **Problem:** Agents handled chats one at a time and had limited feedback when sends failed.
- **What I did:**
  - Added bulk selection/actions with progress.
  - Redesigned the contact/profile panel and enabled group-chat keyword replies and attachments.
  - Surfaced real send errors and added the CRM ticket timer/filter to the Inbox row.
- **Outcome:** Faster triage and clearer failures. Agent metrics not found, ask me.
- **Evidence:** `635378a61`, `6f1a7b7f5`, `567b776db`, `8dfff397f`, `fdee78612`, `9f9b5ef93`. Files: `src/Inbox/*`.

### Onboarding flow redesign · Improvement · Jan–May 2023
- **One-liner:** A shorter, branded onboarding flow for new users.
- **Problem:** Signup required too many steps (phone/OTP) and looked inconsistent across white-label brands.
- **What I did:**
  - Rebuilt the onboarding steps and layout.
  - Removed the phone-number/OTP steps.
  - Added branded assets/videos, QR-scan handling and skip logic.
- **Outcome:** Fewer signup steps; conversion data not found, ask me.
- **Evidence:** `5463448e5`, `63b987205`, `af476556f`, `62f19674e`, `d82e681a0`, `412a37d3a`. Files: `src/MoreInformation/*`.

### Templated message attachments · New feature · Aug 2023 – Jan 2024
- **One-liner:** Attachment URLs in messages can contain per-contact variables.
- **Problem:** Attachments were static URLs, so personalised files could not be sent automatically.
- **What I did:**
  - Added mustache rendering for attachment fields from custom fields/variables.
  - Added validation with a skip flag and safe URL handling.
  - Added tests asserting the exact rendered URL.
- **Outcome:** Personalised attachments work in automations. Impact not measured, ask me.
- **Evidence:** `c91decbf3`, `a289e5fd9`, `22efdc233`, `01dd53333`, `3f04673aa`, `31401a746`. Files: `src/routes/messages-post.ts`, `src/utils/*`.

### Purchase and promotion rules · Improvement · Mar 2023
- **One-liner:** Purchases exclude excluded products and enforce promotion-code rules.
- **Problem:** Excluded products were still counted in purchase totals, and promotion codes could stack with discounts.
- **What I did:**
  - Added excluded-product filtering to purchase queries.
  - Blocked promotion codes when a discount applies.
  - Extended the purchase-correctness tests.
- **Outcome:** Correct billing and entitlement calculations. Impact not measured, ask me.
- **Evidence:** `106029f47`, `58d5e4c6b`, `c46a3d62e`, `89b10c1e9`. Files: `src/routes/purchases-get.ts`, `src/tests/test.purchaseCorrectness.ts`.

### Keyword-reply and trigger queries · Bug fix + Improvement · Sep 2022 – Sep 2023
- **One-liner:** Group-chat keyword replies and correct, paginated trigger/execution queries.
- **Problem:** Keyword replies were one-to-one only, and trigger list totals and pagination were wrong.
- **What I did:**
  - Enabled keyword replies for group chats (entity, migration, handler).
  - Fixed trigger count/pagination with subqueries and `take`.
  - Added campaign-create events and AI-chatbot API-key/logging handling.
- **Outcome:** Correct trigger lists and group replies. Impact not measured, ask me.
- **Evidence:** `744d6d65f`, `c0e84e26f`, `1822259ea`, `e469fa314`, `63e76fbcc`, `ca1e784a7`, `0b6a85b88`.

### NLP service CI/CD repair · Infra/DevOps · May–Jun 2023
- **One-liner:** Restored the service's lint, test and deploy pipeline.
- **Problem:** CI workflows failed because of an outdated Node/toolchain and broken deploy configuration.
- **What I did:**
  - Updated the workflow Node version and package installation.
  - Fixed token/secret wiring and the deploy script.
  - Regenerated the CI configuration.
- **Outcome:** Pipeline runs again. Build-time metrics not recorded, ask me.
- **Evidence:** `539ff4c9b`, `2fdee12af`, `3acd081e7`, `ed193c522`, `efc2027b5`, `33f2031a3`, `aff008aab`. Files: `.github/workflows/*`.

### Design-system and mass refactors · Refactor · Sep 2022 – May 2024
- **One-liner:** Consolidated duplicated UI primitives and moved to the shared component/theme system.
- **Problem:** Buttons, dialogs, text fields and layout primitives were duplicated across pages, making UI changes slow and inconsistent.
- **What I did:**
  - Replaced ad-hoc HTML/legacy controls with shared Button, Dialog, TextField, ProgressButton and Grid components.
  - Moved `MUIComponents` into `Components` (~350 files).
  - Normalised locale and theme usage.
- **Outcome:** Less duplication and a more consistent UI. Largely mechanical; no user-facing metric.
- **Evidence:** `6f7198ed4`, `cd6cab808`, `77355dc86`, `c4cf01728`, `d3130a891`, `48563ba34`. Files: `src/Components/*`.

---

## Supporting work

Smaller but real contributions, grouped so they are not lost:

- **Metrics/analytics:** exported metric data and added page-time/received-message events (`7b7694d56`, `3d953957a`, `e7af4d68b`).
- **Zapier integration:** embedded Zapier onboarding and multi-Zap support (`f5cac13fd`, `169c5699b`, `17bb7c3c2`).
- **Shop dashboard links:** live shop URL and tracking IDs (`b764b55dd`, `96429dea2`).
- **Phone normalization:** default country-code handling with repeated fixes and tests (`a64ddc074`, `c203f7620`, `385b94a51`).
- **Admin partner/product screens:** subscription columns, excluded products and partner promotion (`e737cc3c0`, `836b4b651`, `02437c96c`).
- **Localization/assets:** locale and white-label asset updates; formatting-only locale commits are excluded from all counts.

---

## Ownership notes

- **`frontend-dashboard/src/Orders`:** 82 commits from me (the largest share), but shared with Dylan Mahony (24), Abhijeet Varma (15) and Ammar Sura (14).
- **`frontend-dashboard/src/Notifications`:** 111 commits from me (the largest share); Dylan Mahony and Adhiraj Singh also contributed.
- **`frontend-dashboard/src/Inbox`:** 162 commits from me; Adhiraj Singh (460) and Dylan Mahony (355+) are the main owners.
- **`frontend-dashboard/src/Whitelabelling`:** 30 commits from me, Noman Baig 27, Adhiraj Singh 20.
- **`frontend-dashboard/src/FlowBuilder` and `src/BotBuilder`:** primarily Dylan Mahony, Evan Igwilo, Adhiraj Singh and Vivek Chauhan. I contributed delay actions, the duration picker and dynamic-flow changes.
- **`chatdaddy-service-im`:** the repository/route layers are predominantly Adhiraj Singh's. My 199 commits are concentrated in account assignees, contact filters/privacy, round-robin, attachments and CRM ticket endpoints.
- **`chrome-extension`:** 56 non-merge commits from me (~58% of the repo's 97 non-merge commits). Other authors: Ammar Sura (20), Adhiraj Singh (14), Raj Vaya (7), Dylan Mahony (4). The TikTok Shop / TikTok Inbox integrations are primarily theirs; my commits are the core app, Shopline/Shopee/Tokopedia, the credential schema, white-label builds, CI and the late-2023 redesign.

## Unclear / needs my input

About **221 of 1,866** substantive commits (~12%) have non-descriptive subjects (`chore`, `wip`, `fix`, `test`, `lint`). I read their diffs to place them where possible; these representative ones remain ambiguous:

| Repo | Hash | Subject | Question |
|---|---|---|---|
| frontend-dashboard | `b7e9b1879` | `chore` | What changed in Broadcasts on 2024-06-05? |
| frontend-dashboard | `b4d4e0e41` | `chore` | Which controller behaviour changed? |
| frontend-dashboard | `387914761` | `chore` | Was this a CRM fix or cleanup? |
| frontend-dashboard | `e520914ae` | `chore` | Which CRM/Inbox interaction did this fix? |
| chatdaddy-service-easysend | `b00b613de` | `chore` | Which country-code test case was added? |
| chatdaddy-service-im | `d250c1b2b` | `chore` | Which ticket scenario does the test cover? |
| chatdaddy-service-campaigns | `70ae7f566` | `chore` | What utility refactor landed on 2023-11-25? |
| chatdaddy-service-auth | `50832d284` | `wip` | Which notification utility changed? |
| chatdaddy-service-auth | `3e35514e7` | `chore` | Was this a cleanup or a behaviour change? |
| chatdaddy-service-bots | `25c758618` | `chore` | Which flow test changed? |
| chatdaddy-service-nlp | `a5443f91f` | `wip` | Which test was being adjusted? |
| chatdaddy-service-payments | `f92ee9949` | `chore` | What did the migration cleanup do? |
| chrome-extension | `d561634` | `chore` | Which tracking-selector behaviour changed? |
| chrome-extension | `c427005` | `chore` | Was this styling or a logic fix? |

I can rewrite any of these as a proper story once you confirm the intent.

## Questions that would make these stories much stronger

1. What were the real usage numbers for CRM, custom fields, notifications and the orders dashboard (teams, tickets, messages, orders)?
2. Which releases shipped to production and on what dates? (Dashboard commits are mostly on `production`, but service deploys are not tagged.)
3. What was your exact role/title and team size? Which parts were yours versus pair/review work?
4. Can you link PRs for the dashboard, auth, IM and NLP work? Many commits have no PR reference in the message.
5. What measurable outcomes can be attached — support tickets reduced, time saved, delivery success rate, latency, revenue?
6. Which partner brands (miniChatPro, LalaChat, sendApi, myTwowayAi, TrickTok) were live during your tenure?
7. Did Pocket Pay process real transactions, and what volume?
8. Were the NLP CI fixes temporary or permanent?
9. What were the Chrome Web Store installs/uninstalls and shop-connection numbers for the extension?
10. For shared modules (Orders, Inbox, FlowBuilder, Whitelabelling, IM repository, extension), who else owned them and what exactly did you own?
