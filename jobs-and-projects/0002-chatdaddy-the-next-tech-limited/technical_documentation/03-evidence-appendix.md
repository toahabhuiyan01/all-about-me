# Document 3 — Evidence Appendix

This appendix is the audit trail behind Documents 1 and 2: per-repo inventory, feature-to-commit mapping, exclusions, branch caveats and the exact commands used.

---

## 1) Repo inventory

| Repo | Substantive commits | Unique files | Insertions | Deletions | First → last | Share of repo commits | My top directories |
|---|---:|---:|---:|---:|---|---:|---|
| `frontend-dashboard` | 1,051 | 820 | 62,388 | 36,670 | 2022-06-04 → 2024-06-05 | 8.9% | `src/Inbox` (334), `src/CRM` (298), `src/Components` (295), `src/Controllers` (236), `src/Notifications` (199), `src/Orders` (194) |
| `chatdaddy-service-easysend` | 220 | 63 | 4,466 | 1,407 | 2022-10-07 → 2024-05-13 | 19.6% | `src/routes` (129), `src/utils` (73), `src/payment-systems` (62), `src/tests` (53), `src/entity` (33) |
| `chatdaddy-service-im` | 199 | 68 | 6,188 | 4,128 | 2022-06-24 → 2024-05-31 | 6.1% | `src/routes` (126), `src/tests` (95), `src/utils` (63), `src/repository` (58) |
| `chatdaddy-service-campaigns` | 106 | 33 | 1,168 | 636 | 2022-07-26 → 2023-11-25 | 21.3% | `src/utils` (50), `src/routes` (35), `src/tests` (33), `src/functions` (31), `src/migrations` (16) |
| `chatdaddy-service-auth` | 64 | 46 | 729 | 398 | 2023-02-15 → 2024-05-17 | 6.0% | `src/utils` (30), `src/tests` (21), `src/config.json` (18), `src/routes` (17) |
| `chatdaddy-service-nlp` | 56 | 59 | 1,414 | 1,521 | 2022-09-22 → 2023-09-12 | 8.3% | `src/routes` (40), `src/tests` (35), `src/utils` (18), `.github/workflows` (16) |
| `chatdaddy-service-bots` | 53 | 27 | 773 | 345 | 2022-09-06 → 2024-02-04 | 4.9% | `src/utils` (40), `src/routes` (15), `src/tests` (13) |
| `frontend-admin` | 47 | 17 | 3,661 | 959 | 2022-08-11 → 2023-07-05 | 13.2% | `src/modules` (44), `src/components` (21), `src/utilities` (18) |
| `chrome-extension` | 53 | 42 | 1,583 | 1,135 | 2023-01-20 → 2023-10-25 | 57.7% | `src/pages` (53), `.github/workflows` (12), `src/images` (11), `public/apps` (10), `src/chrome-interface` (8) |
| `chatdaddy-service-payments` | 17 | 8 | 326 | 177 | 2023-03-01 → 2024-05-17 | 2.5% | `src/routes` (8), `src/tests` (8), `src/utils` (4), `src/migrations` (3) |

**Churn exclusions:** lockfiles (`package-lock.json`, `yarn.lock`), generated `src/types/gen.ts`, locale catalogs (`src/locales.json`, `locales/locales.json`), `index.template.html`, `package.json`/`tsconfig`/ESLint config and `openapi.yaml` are not counted in insertions/deletions. Directory counts are file-instances, not commit counts.

**Overall:** 1,866 substantive commits · ~1,183 unique file paths · 82,696 insertions · 47,376 deletions · 1,943 raw non-merge commits · 601 merge commits excluded · 77 noise-only commits excluded.

**Year split:** 440 (2022) · 960 (2023) · 466 (2024).

---

## 2) Feature → commit map

Short hashes are from `git log`. A feature can span repos; repo is noted where it is not the obvious one.

### CRM boards and ticketing (Apr–Jun 2024)
- Frontend: `15bfb0d32`, `9c8c642c4`, `53339af2d`, `cce0b587d`, `49aff0892`, `2a24aaaa5`, `f6012acc9`, `f612c1921`, `6b532ea84`, `5d0953647`, `b1466eb2a`, `3f1eea5ce`, `ba63dcc14`, `398fe3f64`, `f212f9f86`, `b3475ed34`, `459e5d7ca`, `fe7db1d0c`, `5415b010d`, `09cf87f78`, `5dcd73223`, `84aaeae60`, `0b9120439`, `9f55e637c`, `49aff0892`, `3b7be4569`, `a0e67eb94`, `54330ba78`, `9f9b5ef93`, `be21cfc58`, `670bdf94a`.
- IM backend: `eb62dcc45`, `c73a097cc`, `5172ddda6`, `99e505a45`, `3848f88a6`, `bf3a5d06c`, `976cab39d`, `41f139413`, `106d97718`, `fc6a4c3c9`, `09b9ceeea`, `b860cd737`.
- Key files: `src/CRM/{index,TicketCard,TicketDetails,AddEditCrmBoard}.tsx`, `src/Controllers/{CRMBoardStore,CrmTicketStore}.ts`; `src/routes/crm-board-*.ts`, `src/repository/mongodb/operators/crm-*.ts`.

### Typed custom fields (May–Jun 2024)
- Frontend: `d4e2c7b50`, `d33519ea5`, `1ade40a95`, `5d7bc5ea1`, `ec223041c`, `e009a8b9c`, `f095d6679`, `6a6ae1b53`, `198eb933d`, `815f3ca50`, `bed098294`, `33ebe713a`, `3fa8ea0aa`, `136373929`, `be2be0f25`, `ea093bc14`, `e6146363f`, `a07b90d1d`, `d3bcc0145`, `21b9a6b0d`, `89b846a2a`.
- IM backend: `09b9ceeea`, `b860cd737`.
- Key files: `src/CustomFields/{index,AddEditCustomField,utils}.tsx`, `src/Inbox/ProfileView/CustomFields.tsx`, `src/CRM/TicketDetails/*`.

### Orders dashboard (Jun 2022 – Apr 2023)
- `853343e89`, `b8d8e76ff`, `da00cd7fe`, `0e8ca4fa2`, `47fd5a67c`, `538ced655`, `c80c1bf88`, `e2970cfde`, `893990f29`, `d8f44e09c`, `9b6c8b3be`, `fdbad7a31`, `fb9298862`, `d13939fdd`, `a30bb4809`, `b096437bc`.
- Key files: `src/Orders/*`, `src/Controllers/OrderStore.ts`, `src/Components/PaginatedTableWrapper.tsx`.

### Shop order-data model and tracking API (Oct 2022 – May 2023)
- `e7f7b52bd`, `ebcc5db80`, `5c4f3aa86`, `d49c27a1e`, `fd6d7a990`, `32f1ef9bf`, `04ef93b97`, `ad0c2010c`, `a1cb77a59` (PR #41), `00e1e32cf`, `6ce2fc791`, `8465c6655`, `c6068db69`, `2cc2fed92` (PR #38).
- Key files: `src/entity/OrderData.ts`, `src/routes/order-data-get.ts`, `src/utils/order-data-create.ts`, `src/migrations/*OrderData*`.

### Pocket Pay integration (Feb–May 2024)
- Shop service: `6d76dde59`, `5a02ab4c6` (PR #87), `d7c155c36` (#95), `5e61599ab` (#94), `385b94a51` (#101), `3b4489962` (#102), `14abd9155` (#100), `602365bee` (#99), `b549323af` (#97), `a76a58065` (#98).
- Dashboard: `686f907a4`, `5a3b78eac`, `2b59b3064`, `1d071493e`.
- Key files: `src/payment-systems/pocket/{index,types,utils}.ts`, `src/tests/test.payments-pocketpay.ts`.

### Broadcast scheduling, activation windows, turbo mode (Jul 2022 – May 2023)
- Campaigns: `38a8a01b7`, `52a9f3e96`, `e90ecac5e`, `24f89310d`, `04f3d177c`, `f08ffe981`, `870d21d04`, `8100a0637`, `70c74783c`, `3edfa956d`.
- Dashboard: `27b89c3ff`, `5d3a60915`, `023779fe7`, `9ab5f62b8`, `632acec82`, `62e128afc`.
- Key files: `src/entity/Campaign.ts`, `src/functions/send-messages.ts`, `src/utils/campaign-create.ts`, `src/Broadcasts/{BroadcastAddEdit,TimePicker}.tsx`.

### Campaign account selection and round-robin (Jul–Nov 2023)
- Campaigns: `ab4dc0e3f`, `b7ff016c0`, `f1a1bb700`, `9881038ff`, `cbc9ab80d`, `5b2fac25f`.
- Dashboard: `17930253c`, `f184e69ca`.
- IM: `868ca43d9`, `7f95db8c1`, `9ff21f717`, `744515748`, `501d082fd`.
- Key files: `src/entities/Campaign.ts`, `src/utils/fire-bot.ts`, `src/utils/smart-assign.ts`, `src/utils/account-utils.ts`.

### Cancel scheduled messages on reply (Mar–Jun 2023)
- Campaigns: `ac11902ac`, `7cf0ecc02`.
- Dashboard: `3fb0faa7e`.
- IM: `765a5ca33`, `8f40450d8`, `88a15bfdf`.
- Key files: `src/entity/Campaign.ts`, `src/utils/campaign-create.ts`, `src/functions/on-event.ts`.

### Notification trigger builder (Mar 2023 – Feb 2024)
- `920180548`, `6cc9ef14d`, `b221eddf3`, `cb8845fa3`, `00af1692c`, `4420161fa`, `faf28dfc7`, `2f6612006`, `e72b27f55`, `25cddfc6a`, `fa68a1933`, `23d098b8c`, `015dea951`, `9cf83a74f`.
- Key files: `src/Notifications/{index,TriggerConditionSection,AddEditNotifications,List,ViewNotifications}.tsx`.

### Channel assignment and account access control (Dec 2022 – Jul 2023)
- IM: `5001989db`, `f23be670f`, `b5b508f11`, `f050d697e`, `43c5c5d19`, `7a3b26eb4`, `44d81143d`.
- Dashboard: `192d7259b`, `c6e5aeef7`, `365744cbf`.
- Key files: `src/entity/Account.ts`, `src/utils/account-access-util.ts`, `src/routes/{accounts-get,accounts-patch,chats-get,contacts-get}.ts`.

### Contact filtering and PII protection (Mar–Jul 2023)
- IM: `43c2aa5ba`, `c622993de`, `9521ade87`, `15ac22e9a`, `9e5754e19`, `44408ec86`, `822767668`, `d176229bd`.
- Dashboard: `d38c9336d`, `744b85e3a`, `6b40962f3`.
- Key files: `src/repository/mongodb/*`, `src/routes/contacts-get.ts`, `src/Audience/*`.

### Message-flow delays and loop prevention (Sep 2022 – Jun 2023)
- Bots: `97f028265`, `6808c28c9`, `d10727bdb`, `046ca290a`, `56b385471`, `37cedfd5d`, `54997f130`, `db8227a77`.
- Dashboard: `6b89277a2`, `f738f04e8`, `a189e9a98`, `b03aea881`, `bcd5158be`, `1a8335ce2`.
- Key files: `src/utils/{execute-delays,fire-bot,action-delay-loop-finder}.ts`, `src/MUIComponents/DurationPicker/*`, `src/BotBuilder/*`.

### Partner and white-label branding (May 2023 – May 2024)
- Dashboard: `f8b46cf6c`, `7e46fd872`, `18b1120fa`, `bd9b90a5a`, `1d384be63`, `fa573fdfb`, `3669f2d27`, `650bf7c28`, `6f9a695d8`, `b25d60f25`, `c374ac11d`, `a8a0fc93c`.
- Auth: `5c384530b`, `8a04e9563`, `ca6810f10`, `ad541f063`, `7dc643fc2` (PR #86), `3c092451f`, `9df3b678d`, `668e1360d`, `97d242a6e`.
- Key files: `src/Whitelabelling/apps/*.json`, `src/Images/apps/*`, `public/apps/*`, `src/utils/{notify,send-email,partner-admin-utils}.ts`, `src/config.json`, `src/templates.json`.

### Admin bulk subscriptions and exports (Aug 2022 – Mar 2023)
- `fdf1ee8a5`, `a633dbe3c`, `093458b28`, `3fe7f0d7e`, `e737cc3c0`, `836b4b651`, `02437c96c`.
- Key files: `src/components/AddSubscriptions.tsx`, `src/components/DropzoneDiv.tsx`, `src/utilities/useDataProvider.ts`.

### Admin payment-refactor migration (Jun–Jul 2023)
- `1d6df3e19`, `6f11864c6`, `f4af39aac`, `ba83864da`, `b08592d6e`, `c6146fbff`, `1bedd5856`, `a81d1277b`, `aa4387e0d`.
- Key files: `src/modules/{Team,Product,Subscription,AutoChargeProduct}.tsx`, `src/utilities/useDataProvider.ts`.

### Inbox bulk actions and chat experience (Aug 2022 – May 2024)
- `635378a61`, `6f1a7b7f5`, `567b776db`, `8dfff397f`, `fdee78612`, `9f9b5ef93`, `be21cfc58`, `162480d9f`, `5f5966552`, `cdd60aa89`.
- Key files: `src/Inbox/*`, `src/Inbox/ProfileView/*`.

### Onboarding redesign (Jan–May 2023)
- `5463448e5`, `63b987205`, `af476556f`, `62f19674e`, `d82e681a0`, `412a37d3a`, `6e9723631`, `fa8e5cadc`, `5463448e5`.
- Key files: `src/MoreInformation/*`, `src/Router/Router.tsx`, `src/Assets/Images/Onboarding/*`.

### Templated message attachments (Aug 2023 – Jan 2024)
- IM: `c91decbf3`, `a289e5fd9`, `22efdc233`, `01dd53333`, `3f04673aa`, `d33804096`, `7e4a9f1cb`, `106d97718`, `31401a746`.
- Key files: `src/routes/messages-post.ts`, `src/utils/*`.

### Purchase and promotion rules (Mar 2023)
- `106029f47`, `58d5e4c6b`, `c46a3d62e`, `89b10c1e9`, `82cc06ce0`, `d58933697`.
- Key files: `src/routes/purchases-get.ts`, `src/utils/generics.ts`, `src/tests/test.purchaseCorrectness.ts`.

### Keyword-reply and trigger queries (Sep 2022 – Sep 2023)
- `744d6d65f`, `c0e84e26f`, `1822259ea`, `e469fa314`, `63e76fbcc`, `ca1e784a7`, `0b6a85b88`, `eef06c57f`, `489d48334`, `10fd62120`, `dfad316a0`.
- Key files: `src/functions/on-event.ts`, `src/routes/{trigger-get,trigger-create,trigger-edit,log-get}.ts`, `src/entities/ExecutionRecord.ts`.

### NLP CI/CD repair (May–Jun 2023)
- `539ff4c9b`, `2fdee12af`, `3acd081e7`, `ed193c522`, `efc2027b5`, `33f2031a3`, `aff008aab`, `be05eb6f9`, `ddb57ba7e`, `0aa443005`, `4320f3bd4`.
- Key files: `.github/workflows/{lint,main}.yml`.

### Design-system and mass refactors (Sep 2022 – May 2024)
- `6f7198ed4` (350 files), `cd6cab808` (56), `77355dc86` (65), `c4cf01728` (70), `d3130a891` (69), `ba99c51cf` (19), `48563ba34` (43), `16816a0e9`, `a3bd4c01b`.
- Key files: `src/Components/*`, `src/MUIComponents/*` (pre-move), `src/theme.ts`.

### Chrome extension: shop credential bridge (Jan–Oct 2023)
- Core app/design: `63404bb`, `e7c5335`, `6fc1b97`, `2932c3d`, `c427005`.
- Chrome abstraction: `src/chrome-interface/{index,chrome,mock}.ts`, `src/types/index.ts`.
- Shop integrations: `88a3caa` (Shopee), `e15a3cf` (Shopline Global), `d84ee00`, `0b53c2d` (Tokopedia), `4c51acc` (credential schema), `b48a578` (Shopee removal).
- Login/scope/optional params: `a28659d`, `1015f6a`, `a6662aa`, `895a85f`, `856f1b6` (error page), `91788d8` (TeamDetail API).
- Handshake with dashboard: `c251ec8` (content-script marker), `b221eddf3` and `cf39e27c1` (dashboard polling/error UI).

### Chrome extension: white-label builds and Web Store CI (Jul–Aug 2023)
- `3b33c27` (whitelabel), `9c52656` (CI publish), `14ebee8`, `db2d288`, `ac7fbba`, `c61970d`, `3fdd27e`.
- Key files: `public/manifest.template.json`, `src/Whitelabelling/index.template.ts`, `scripts/prepare-visuals.sh`, `scripts/push-to-webstore.js`, `.github/workflows/deploy.yml`.

### Supporting work
- Metrics/analytics: `7b7694d56`, `3d953957a`, `e7af4d68b`, `678f96fbe`.
- Zapier: `f5cac13fd`, `169c5699b`, `17bb7c3c2`, `d8f97a0ab`.
- Shop dashboard links: `68c2763da`, `b764b55dd`, `96429dea2`.
- Default country code: `a64ddc074`, `c203f7620`, `385b94a51`, `9bfc2411c`, `ecda64941`.
- Admin partner/product screens: `e737cc3c0`, `836b4b651`, `02437c96c`, `c6146fbff`.

---

## 3) PR references found in commit subjects

| Repo | PR numbers |
|---|---|
| `chatdaddy-service-easysend` | #16, #17, #19, #20, #21, #26, #31, #32, #35, #36, #37, #38, #39, #40, #41, #44, #46, #53, #54, #60, #62, #66, #72, #73, #78, #79, #87, #88, #89, #91, #94, #95, #97, #98, #99, #100, #101, #102 |
| `chatdaddy-service-auth` | #86 |
| `chatdaddy-service-bots` | #79 |
| `frontend-dashboard` | #1799 |

PR numbers for the other repos were not present in the commit messages; the work landed directly on the default branch (or via merge commits without a number in the subject).

---

## 4) Exclusions and noise

**Merge commits:** 601 merge commits authored by the two identities were excluded (13 of them in `chrome-extension`). Most are GitHub "Merge pull request" commits or local merges; they are integration activity, not authored code.

**Noise-only commits (77):** commits whose only changes were lockfiles, locale catalogs, generated types or `index.template.html`.

**Dependency cleanup:** `98c6aa0` removed 12,337 lines from `yarn.lock`; this single commit accounts for most of the extension's raw deletion count and is excluded from the clean churn figure.

**Large mechanical commits:**
- `6f7198ed4` — move `MUIComponents` → `Components` across ~350 files.
- `cd6cab808` — TextField refactor (~56 files).
- `77355dc86` — Dialog refactor (~65 files).
- `c4cf01728`, `d3130a891` — Button/ProgressButton replacements (~70 files each).
- Locale formatting commits such as `4b7541d83`, `a0f8a1a9c`, `5bc56e6e9`, `e53128023`, `661826721` — indentation/format only.
- Lockfile-only commits (e.g., `2ec4323f8`, `cb8845fa3` included `package-lock.json` plus a real UI change).

**Template artifact:** `index.template.html` appears in 310 dashboard commits, usually as a one-line version/bundle change. It is excluded from churn.

---

## 5) Branch / landing caveats

| Repo | Default branch | My non-merge commits | On default branch | Notes |
|---|---|---|---:|---|
| `frontend-dashboard` | `master` (staging) | 1,106 | 1,034 | `origin/production` serves `app.chatdaddy.tech`; **1,002** of my commits are on it. |
| `chatdaddy-service-easysend` | `master` | 221 | 54 | Heavy squash-merge workflow; original feature commits are represented by squashed PR commits (#87, #95, #101, …). |
| `chatdaddy-service-im` | `main` | 204 | 199 | `origin/production` exists and contains 92 of my commits. |
| `chatdaddy-service-auth` | `main` | 65 | 63 | 2 on side branches only. |
| `chatdaddy-service-bots` | `main` | 53 | 47 | 6 on side branches only. |
| `frontend-admin` | `master` | 52 | 50 | 2 on side branches only. |
| `chrome-extension` | `main` | 56 | 55 | 1 on a side branch only; the default branch auto-publishes to the Web Store. |
| `chatdaddy-service-campaigns` | `master` | 111 | 106 | 5 on side branches only. |
| `chatdaddy-service-payments` | `main` | 17 | 14 | 3 on side branches only. |
| `chatdaddy-service-nlp` | `master` | 58 | 55 | 3 on side branches only. |

"On default branch" means the original hash is an ancestor. Side-branch commits may still have shipped via squash/merge; I did not verify each one.

---

## 6) Vague subjects (representative sample)

213 substantive commits (~12%) have no descriptive subject. These are the representatives listed in Document 1:

| Repo | Hash | Subject |
|---|---|---|
| frontend-dashboard | `b7e9b1879` | chore |
| frontend-dashboard | `b4d4e0e41` | chore |
| frontend-dashboard | `387914761` | chore |
| frontend-dashboard | `e520914ae` | chore |
| chatdaddy-service-easysend | `b00b613de` | chore |
| chatdaddy-service-im | `d250c1b2b` | chore |
| chatdaddy-service-campaigns | `70ae7f566` | chore |
| chatdaddy-service-auth | `50832d284` | wip |
| chatdaddy-service-auth | `3e35514e7` | chore |
| chatdaddy-service-bots | `25c758618` | chore |
| chatdaddy-service-nlp | `a5443f91f` | wip |
| chatdaddy-service-payments | `f92ee9949` | chore |
| chrome-extension | `d561634` | chore |
| chrome-extension | `c427005` | chore |

---

## 7) Commands used

```bash
# 1. Find all identities containing "toaha"
for d in chatdaddy-service-auth chatdaddy-service-bots frontend-dashboard \
         frontend-admin chatdaddy-service-campaigns chatdaddy-service-easysend \
         chatdaddy-service-im chatdaddy-service-payments chatdaddy-service-nlp; do
  git -C "$d" log --all --format='%an <%ae>'
done | grep -i toaha | sort | uniq -c | sort -rn

# 2. Export my commit list per repo
git -C <repo> log --all --no-merges \
  --author='Toaha Bhuiyan' --author='toahabhuiyan' \
  --format='%H|%h|%ad|%s' --date=short

# 3. Accurate churn with numstat (note: --format needs the "format:" prefix)
git -C <repo> log --all --no-merges \
  --author='Toaha Bhuiyan' --author='toahabhuiyan' \
  --numstat --format='format:__COMMIT__'

# 4. Authorship share in a module
git log --all --no-merges --format='%an' -- src/CRM | sort | uniq -c | sort -rn

# 5. Landing check
git rev-list --no-merges --author='Toaha Bhuiyan' --author='toahabhuiyan' --all
git rev-list --no-merges origin/master        # intersect the two sets

# 6. Test/migration/OpenAPI/CI coverage
git log --all --no-merges --author='Toaha Bhuiyan' --author='toahabhuiyan' \
  --name-only --format='' | grep -E 'tests?/|migrations/|openapi\.yaml|\.github/workflows'
```
