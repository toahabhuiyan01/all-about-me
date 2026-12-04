# keywordfix — Launch Profile (live)

## Context

- **Project:** KeywordFix (web app `app.keywordfix.io`; repo `github.com/toahabhuiyan/keyword-fix`)
- **Type:** LAUNCH — a sellable product, licensed per member
- **Team:** SOLO — 100% of commits authored by Toaha Bhuiyan
- **Status:** Live (HTTP 200 verified 2026-11-19); last commit Jul 2026
- **Date range:** Jun 2025 – Jul 2026 (159 commits)

> **Provenance note.** This profile was written to fill a gap: `portfolio-consolidated.md` cites
> `keywordfix-profile.md`, but no such file existed in this folder. Sections below marked
> **[from repo/prior docs]** trace to the consolidated file and the site case study. The
> AI negative-keyword engine section is **[owner-confirmed, not yet repo-verified]** — it is
> described as built and running by the owner; no commit-level evidence is recorded here yet.

---

## Step 1: Project snapshot

**What it is, in one sentence:** A Chrome extension, web dashboard, and AI engine that removes the spreadsheet round-trip from Google Ads keyword work — capturing search terms in the browser, and syncing them through the Google Ads API to detect and add negative keywords automatically or after review.

| | |
|---|---|
| Date range | Jun 2025 – Jul 2026 |
| Total commits | 159 **[from repo/prior docs]** |
| My commits | 100% (solo) |
| Current state | Live on Vercel; extension store listing status unknown |

**Deployment evidence [from repo/prior docs]:**
- Live web app at `app.keywordfix.io` on Vercel, HTTP 200 verified 2026-11-19
- No CI pipeline — shipped manually
- Manifest V3 Chrome extension alongside the Next.js app

**Maturity signals [from repo/prior docs]:**
- Tests: not recorded
- Analytics: not found
- Error monitoring: not found
- README: documented payments that no longer exist in the code (stale)
- Known launch defects: typo'd domain in the extension manifest (`keywrodfix.io`), install button pointing at `#`

---

## Step 2: What was built

### Workstream 1 — Browser capture (the original wedge) [from repo/prior docs]

Highlight text or check rows directly on `ads.google.com`; the content script captures queries, formats them with broad/phrase/exact match syntax, and exports a ready-to-paste `.txt`.

*Why it mattered:* this replaced the export-edit-paste ritual in Excel that the product exists to kill.

*Hard part:* Google Ads renders its tables through Angular, so rows mount and unmount constantly. A `MutationObserver` re-attaches the capture layer as the DOM churns.

### Workstream 2 — AI negative-keyword engine (the differentiator)

**Status: owner-confirmed as built and running. Repo evidence not yet recorded.**

The extension handles the manual path. This engine automates the loop:

1. **Periodic sync.** Connected accounts pull search terms through the **Google Ads API** on a schedule, so the user never exports a report. Auth is OAuth against the Google Ads account.
2. **AI detection.** Each new term is scored for relevance against the account's saved preferences and campaign context. Low-relevance terms are flagged as negative candidates **with the reason they were flagged**, not just a score.
3. **Application, two modes per account:**
   - **Automatic** — flagged terms are added immediately as negatives through the API, with a logged undo trail.
   - **Approval queue** — candidates wait in the dashboard for one-click review, then are applied or dismissed.
4. **Audit trail.** Every decision records the term, the matched preference, the reason, and the resulting negative — so automation is reviewable and reversible rather than a black box.

*Design rationale:* a wrong negative silently kills valid traffic, which makes this a trust problem before it is a modelling problem. The approval queue exists so a team can start there and graduate to automatic mode once they trust the engine's judgement on their own account.

*Open items to document with commit evidence:* the sync interval and its scheduler; which model performs the classification; how preferences are modelled and stored; the exact negative scope (campaign vs. shared list).

### Workstream 3 — Product shell: licensing, teams, admin [from repo/prior docs]

- Server-side license keys with 32-byte device binding and one-device activation, so the extension cannot self-authorize
- Switch-device flow for legitimate hardware changes
- Team accounts: organizations, invitations with expiring tokens, per-member licenses, org/system admin roles
- Auth: email/password, Google sign-in, hashed OTPs with attempt/resend caps, RS256 JWTs
- Admin console: paginated user search, tagging, single and bulk email sent sequentially to avoid SMTP throttling

### Workstream 4 — Billing (built, then shelved) [from repo/prior docs]

Stripe subscriptions and a coupon system were built and later moved to branches when the core workflow mattered more than billing. Documented as a sequencing lesson, not a shipped feature.

### Architecture overview

```
Chrome MV3 extension            Next.js app (Vercel)
  content script (DOM)   ───►    auth · licensing · teams · admin
  service worker                │        │
  no secrets           license   │        ├── MongoDB / Mongoose
                       check ───►│        │
                                │        └── Google Ads API (OAuth)
                                │                 │
                                │        periodic search-term sync
                                │                 │
                                │        AI relevance pass
                                │           (per-account prefs)
                                │                 │
                                │        ┌────────┴────────┐
                                │   automatic          approval queue
                                │   add negative       review → apply
                                │                 │
                                └──────── decision log (term / reason / result)
```

---

## Step 3: Launch profile

**1. Elevator pitch**
KeywordFix removes the spreadsheet from Google Ads optimization. Capture search terms in the browser, or let the AI engine sync them through the Google Ads API and add the wasteful ones as negatives automatically — with a review queue for teams that want to approve each one.

**2. Problem and target user [inferred from landing copy]**
PPC marketers and small agencies who run search-term mining weekly in Excel. The loop is repetitive, grows with every campaign, and leaks budget in the gap between exports.

**3. Core features shipped**
- Browser capture with match-type formatting and `.txt` export
- Periodic search-term sync through the Google Ads API
- AI detection of negative-keyword candidates, scored against per-account preferences
- Automatic application, or approval queue, chosen per account
- Logged, reversible decisions for every automated negative
- Licensing, teams, roles, and an admin console

**4. What I personally built**
Everything — sole author of both repositories.

**5. Tech stack and architecture**
TypeScript, Next.js, React, MongoDB/Mongoose, Tailwind CSS, shadcn/Radix, TanStack Query, Zustand, Chrome Manifest V3, Google Ads API, OAuth 2.0, LLM classification, RS256 JWT, Nodemailer, Vercel. See diagram above.

**6. Hard problems solved**

| Problem | Root cause | My solution | Skill shown |
|---|---|---|---|
| Automation can't be trusted blind | A wrong negative silently kills valid traffic | Explicit per-account preferences, reasons recorded per candidate, automatic mode with an undo trail, and an approval queue for the cautious path | Applied-AI product judgment |
| Licensing survives user-controlled code | Anything checked in the extension can be patched out | Server-side validation with 32-byte device binding, one-device activation, switch-device flow | Security boundary design |
| Capturing from a moving DOM | Google Ads tables render through Angular | `MutationObserver`-based re-attachment of the content script | Browser-extension engineering |
| Turning a utility into a product | Capture alone has no recurring value | Teams, roles, per-member licenses, admin console | Product design |

**7. Launch readiness checklist**

| Item | Evidence | Status |
|---|---|---|
| Auth | Email/password + Google + OTP | Present |
| Payments | Stripe built, shelved to branches | Shelved |
| Deployment | Live on Vercel | Present |
| Extension listing | Manifest domain typo; install button `#` | Blocked |
| Monitoring | Not found | Not found |
| Analytics | Not found | Not found |
| Tests | Not recorded | Unknown |

**8. Launch status and traction**
Live and quiet. Last commit Jul 2026. No user or revenue numbers recorded — ask me.

**9. What I'd improve**
- Fix the manifest domain typo and the dead install button — both are one-line launch blockers
- Rewrite the README; it still documents payments removed from the code
- Instrument analytics and error tracking before any growth push
- Record repo-level evidence for the AI engine (scheduler, model choice, preference schema) so the claim is inspectable

**10. Evidence**
- Live URL: `https://app.keywordfix.io`
- Repo: `https://github.com/toahabhuiyan/keyword-fix`
- Extension manifest: `keywrodfix.io` typo (documented in relaunch checklist)

---

## Step 4: Tech & problems summary

| Tech | How I used it | Depth | Where |
|---|---|---|---|
| TypeScript | Whole codebase | Heavy | Both repos |
| Next.js | Web app, API routes | Heavy | Web repo |
| React | Dashboard + extension UI | Heavy | Both |
| MongoDB + Mongoose | Teams, licenses, decision log | Regular | Web repo |
| Chrome Extension MV3 | Capture, service worker | Regular | Extension |
| Google Ads API + OAuth 2.0 | Search-term sync, negative writes | Regular | Engine |
| LLM classification | Negative detection | Regular | Engine |
| RS256 JWT | Auth across app and license checks | Regular | Web repo |
| TanStack Query / Zustand | Data + local state | Regular | Both |
| Tailwind + shadcn/Radix | UI system | Regular | Web repo |

**Skills demonstrated beyond code:**
- **Applied AI with a safety model** — the approval queue and decision log show automation treated as a trust problem, not a model benchmark
- **Commercial product shape** — licensing, device binding, teams, admin
- **Scoping discipline** — shelved billing rather than shipping it before the workflow earned it

---

## Step 5: Honesty and safety

- Stripe billing exists only on branches; do not describe it as live.
- The extension store listing is unverified; the manifest has a typo'd domain.
- The AI negative-keyword engine is described from the owner's account of the running product. Commit-level evidence is not yet recorded in this file — fill it in before quoting specifics in an interview.
- No traction, revenue, or usage numbers exist anywhere in the profile set.

**Unclear / needs my input:**
1. Which model/provider performs classification, and is it called per-term or batched?
2. How often does the sync run, and what triggers it — cron, queue, or on-login?
3. Are negatives added at campaign level, to a shared negative list, or account-wide?
4. What does "per-account preference" actually contain — seed keywords, offer description, audience, or explicit block rules?
5. Any conversion data feeding the relevance score, or is it text relevance only?
