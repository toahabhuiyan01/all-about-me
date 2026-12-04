# Engineering Practices

Practices evidenced by my commits, plus an honest ownership calibration and open questions.

## Testing

Backend work includes substantial test changes: 79 commits in `chatdaddy-service-im` included test files, 48 in `chatdaddy-service-easysend`, 28 in campaigns, 15 in NLP, 11 each in auth and bots, and 8 in payments. I touched 9 unique test files in IM, 8 in the shop service, 7 in NLP, 5 in campaigns, 4 in bots and 11 in auth. Examples: `src/tests/test.payments-pocketpay.ts`, `src/tests/test.purchaseCorrectness.ts`, `src/tests/test.crm-board.ts`, `src/tests/test.CampaignRun.ts`, `src/tests/test.botsRun.ts`.

**Honest gap:** none of my dashboard commits touched `src/Tests`; the frontend work relied on manual/QA verification rather than automated tests.

## OpenAPI-first API design

23 of my IM commits touched `openapi.yaml`, plus 4 in payments, 2 in the shop service and 1 each in campaigns and bots. I edited schemas and regenerated `src/types/gen.ts` before implementing handlers (`src/routes/*`, `src/types/*`).

## Database migrations

27 commits in the shop service and 15 in campaigns included migrations (plus 5 in IM, 4 in auth, 3 in payments, 2 in NLP, 1 in bots). Examples: `src/migrations/*OrderData*`, `src/migrations/*accountIds*`, `src/migrations/*cancelIfReplyReceived*`, `src/migrations/*AddAssigneeAccount*`.

## Code review iteration

67 committed subjects explicitly mention "review" (44 in the dashboard alone), showing an iterative review-and-rework loop rather than one-shot merges. Shared directories show the same: many of my commits are small follow-ups on review feedback.

## Refactoring

I repeatedly consolidated duplicated UI and logic: shared Button/Dialog/TextField/Grid components, the ~350-file `MUIComponents` → `Components` move, and state extraction into stores (`OrderStore`, `CRMBoardStore`, `CrmTicketStore`).

## CI/CD

13 commits in NLP plus 2 each in campaigns and auth fixed workflows, Node versions, install steps, tokens and deploy scripts (`.github/workflows/*`). In `chrome-extension` I set up GitHub Actions that builds, zips and publishes branded extensions to the Chrome Web Store (`.github/workflows/deploy.yml`, `scripts/push-to-webstore.js`).

## Testability through abstraction

The extension's `ChromeInterface` wraps every `chrome.*` call behind an interface with a mock implementation, so the popup UI can run and be developed in a normal browser (`src/chrome-interface/{index,chrome,mock}.ts`).

## Documentation

Limited: a few `doc:`/comment commits and explanatory comments in complex logic (e.g., the delay-loop finder and country-code rules). I did not write READMEs or runbooks; that is a gap to acknowledge.

## Performance and data access

Cursor pagination, nulls-last ordering, composite indexes (`teamId`/`orderId`, `paymentOrderId`), subqueries instead of multiple round-trips, and btree-vs-brin index choices.

## Security and privacy

Scope checks (`ACCOUNT_READ`), PII stripping on contact queries, validation at API boundaries (`Boom` errors, OpenAPI schemas) and safe URL/attachment handling.

## Localization and responsive UI

Frequent locale-catalog integration and responsive/mobile layout fixes (e.g., side-panel behaviour, text wrapping, tables), following the dashboard's Grid/flex and MUI spacing conventions.

---

## Ownership calibration (authored vs touched)

### Predominantly mine

- `frontend-dashboard/src/CRM` — 127 commits from me vs 13 from everyone else combined. I built the board and ticket UI.
- `frontend-dashboard/src/CustomFields` — only my commits. I built the typed custom-field feature.
- `frontend-dashboard/src/Notifications` — 111 commits from me vs ~80 from all other authors combined. I was the primary contributor.
- `chatdaddy-service-easysend/src/payment-systems` — 30 commits from me (largest), including Pocket Pay.
- `chatdaddy-service-easysend` routes — 84 commits from me (largest single contributor).

### Shared — significant but not sole contribution

- `frontend-dashboard/src/Orders` — 82 commits from me, then Dylan Mahony (24), Abhijeet Varma (15) and Ammar Sura (14). I built the original page and much of the 2022–2023 iteration, but do not claim the whole module.
- `frontend-dashboard/src/Inbox` — 162 commits from me; Adhiraj Singh (460) and Dylan Mahony (355+) are the main owners. I added bulk actions, profile/panel work, attachments and ticket integration.
- `frontend-dashboard/src/Whitelabelling` — 30 commits from me, Noman Baig 27, Adhiraj Singh 20. I added several partner configs and theme/conditional-UI changes.
- `frontend-dashboard/src/FlowBuilder` and `src/BotBuilder` — primarily Dylan Mahony, Evan Igwilo, Adhiraj Singh and Vivek Chauhan. I contributed delay actions, the duration picker and dynamic-flow changes.
- `chatdaddy-service-im` — Adhiraj Singh dominates the repository/routes/utils (600 route commits, 194 repository commits). My 199 commits are concentrated in account assignees, contact filters/privacy, round-robin, attachments and CRM ticket endpoints.
- `chrome-extension` — 56 non-merge commits from me (69 raw including merges), about 58% of the repo's 97 non-merge commits. I built the core popup app, Shopline/Shopee/Tokopedia integrations, the credential schema, white-label builds, Web Store CI and the late-2023 redesign. The TikTok Shop / TikTok Inbox integrations are primarily Ammar Sura, Raj Vaya and Adhiraj Singh's work.

### Mostly mechanical (authored by me, low design ownership)

- `MUIComponents` → `Components` move (~350 files), Dialog/TextField/Button/ProgressButton refactors, directory renames, locale formatting and lockfile updates. Real work, but bulk edits rather than feature design.

### Excluded from counts

- 601 merge/PR-integration commits authored by my identities.
- 77 noise-only commits (lockfiles, locale catalogs, generated `gen.ts`, `index.template.html`).
- `index.template.html` appears in 310 dashboard commits because it is a template/build-adjacent file; it is not feature work.

### Branch caveat

- Dashboard `master` is the staging branch; `production` serves users. 1,002 of my 1,106 dashboard commits are on `origin/production`.
- The shop service used squash merges: many original feature-branch commits are represented on `master` by one squashed PR commit (e.g., #87, #95, #101), so original hashes are not ancestors of `master` even though the work shipped.

---

## Questions to make this stronger

1. What were the real usage numbers for CRM, custom fields, notifications and orders?
2. What is your exact job title and team size, and who reviewed your work?
3. Which service deploys/releases corresponded to these features, and when?
4. What measurable outcomes can be attached (tickets reduced, time saved, conversion, latency, revenue)?
5. Which partner brands were live in production during your tenure?
6. Did Pocket Pay process real transactions, and at what volume?
7. For shared modules, can you confirm which specific pieces were yours?
8. Were the NLP CI fixes permanent or a stopgap?
