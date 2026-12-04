# Technical Documentation — Toaha Bhuiyan

This folder documents my contributions across ten repositories of the ChatDaddy platform (a WhatsApp-based CRM, commerce and messaging product). It is written for recruiters, managers and teammates: it explains what I built, why it mattered, and how to verify each claim in git.

## Identity used

I found two author identities in the local git history:

| Name | Email |
|---|---|
| Toaha Bhuiyan | `67577253+toahabhuiyan01@users.noreply.github.com` |
| toahabhuiyan01 | `toahabhuiyan@gmail.com` |

All numbers below come from commits authored by these two identities. If you have another identity (for example a work email), tell me and I will re-run the analysis.

## Scope

| Repo | Purpose (inferred from README/code) |
|---|---|
| `chatdaddy-service-auth` | Users, teams, tokens, OTP, email/push/WhatsApp notifications, partner admin. |
| `chatdaddy-service-bots` | Bot and message-flow execution engine (delays, actions, triggers). |
| `frontend-dashboard` | The main ChatDaddy web app: Inbox, broadcasts, orders/shop, flow builder, CRM, notifications, white-labelling. |
| `frontend-admin` | Internal admin panel (React Admin) for teams, users, subscriptions and products. |
| `chrome-extension` | Chrome (Manifest V3) extension that bridges shop logins (cookies/localStorage) into ChatDaddy tracking/notifications for sites protected by captcha/2FA. |
| `chatdaddy-service-campaigns` | Broadcast campaign scheduling and message delivery. |
| `chatdaddy-service-easysend` | ChatDaddy Shop service (formerly "notifications"/"easysend"): tracking, orders, payment integrations. |
| `chatdaddy-service-im` | Conversations, contacts, channels/accounts, messages, CRM ticket backend. |
| `chatdaddy-service-payments` | Subscriptions, purchases, credits and Stripe integration. |
| `chatdaddy-service-nlp` | Keyword replies, triggers/execution records and AI-chatbot hooks. |

## Summary of my work

| Repo | Substantive commits | Unique files | Insertions / deletions* | Date range | Share of repo commits |
|---|---:|---:|---:|---|---:|
| `frontend-dashboard` | 1,051 | 820 | 62,388 / 36,670 | 2022-06-04 → 2024-06-05 | 8.9% |
| `chatdaddy-service-easysend` | 220 | 63 | 4,466 / 1,407 | 2022-10-07 → 2024-05-13 | 19.6% |
| `chatdaddy-service-im` | 199 | 68 | 6,188 / 4,128 | 2022-06-24 → 2024-05-31 | 6.1% |
| `chatdaddy-service-campaigns` | 106 | 33 | 1,168 / 636 | 2022-07-26 → 2023-11-25 | 21.3% |
| `chatdaddy-service-auth` | 64 | 46 | 729 / 398 | 2023-02-15 → 2024-05-17 | 6.0% |
| `chatdaddy-service-nlp` | 56 | 59 | 1,414 / 1,521 | 2022-09-22 → 2023-09-12 | 8.3% |
| `chatdaddy-service-bots` | 53 | 27 | 773 / 345 | 2022-09-06 → 2024-02-04 | 4.9% |
| `frontend-admin` | 47 | 17 | 3,661 / 959 | 2022-08-11 → 2023-07-05 | 13.2% |
| `chrome-extension` | 53 | 42 | 1,583 / 1,135 | 2023-01-20 → 2023-10-25 | 57.7% |
| `chatdaddy-service-payments` | 17 | 8 | 326 / 177 | 2023-03-01 → 2024-05-17 | 2.5% |
| **Total** | **1,866** | **~1,183** | **82,696 / 47,376** | **2022-06-04 → 2024-06-05** | — |

\* Code churn excludes lockfiles, generated types, locale catalogs, `package.json`/`tsconfig` and OpenAPI contract files so the numbers reflect application code, tests and docs. File counts are the sum of unique paths per repo (a path touched in two repos would count twice).

Additional context:

- **1,943** non-merge commits were authored by the two identities; **77** were excluded as noise-only (lockfiles, locale catalogs, generated types, `index.template.html`), leaving **1,866** substantive commits.
- **601 merge commits** authored by these identities were excluded from all counts. Most are PR integrations, not authored code.
- **1,002 of 1,106** dashboard commits (~91%) are reachable from `origin/production`, the branch that serves `app.chatdaddy.tech`; the rest are on staging/feature branches. `55 of 56` extension commits are on `origin/main`. `chatdaddy-service-easysend` used squash-merge PRs heavily, so many original branch commits are represented on `master` by a single squashed commit instead of the original hashes (see the appendix).
- Commits per year: **440** (2022), **960** (2023), **466** (2024).

## What is in this folder

| File | Contents |
|---|---|
| [`INDEX.md`](./INDEX.md) | One-page index of every document and the quick summary. |
| [`01-feature-stories.md`](./01-feature-stories.md) | 24 readable feature stories (type, dates, problem, actions, outcome, evidence) plus supporting work, ownership notes, an "unclear commits" list and open questions. |
| [`02-tech-stack-and-problems.md`](./02-tech-stack-and-problems.md) | Combined Document 2: tech-stack table, problems-solved table, engineering practices and ownership calibration. |
| [`TECH-STACK.md`](./TECH-STACK.md) | Standalone tech-stack tables (languages, frameworks, databases, cloud/DevOps, testing, libraries). |
| [`PROBLEMS-SOLVED.md`](./PROBLEMS-SOLVED.md) | Standalone problems-solved table with root causes, solutions and skills. |
| [`ENGINEERING-PRACTICES.md`](./ENGINEERING-PRACTICES.md) | Testing, OpenAPI-first, migrations, reviews, refactoring, CI/CD, testability, ownership calibration and questions. |
| [`03-evidence-appendix.md`](./03-evidence-appendix.md) | Per-repo inventory, feature-to-commit mapping, excluded/noisy commits, branch caveats and the exact commands used. |

## Method (reproducible)

```bash
# Identity check
git log --all --format='%an <%ae>' | grep -i toaha | sort | uniq -c

# My commits, with per-commit file stats
git log --all --no-merges \
  --author='Toaha Bhuiyan' --author='toahabhuiyan' \
  --numstat --date=short --format='%H|%ad|%s'

# Churn excluding noise
git log --all --no-merges --author='Toaha Bhuiyan' --author='toahabhuiyan' \
  --numstat --format='' | awk -F'\t' '...'
```

## Honesty notes

- Commit messages are often vague (`chore`, `wip`, `fix`); 213 substantive commits (~12%) have no descriptive subject. Those are listed as "unclear" rather than guessed.
- Many feature modules are shared. `src/CRM`, `src/CustomFields` and `src/Notifications` are predominantly mine; `src/Orders`, `src/Inbox`, `src/FlowBuilder`, `src/Whitelabelling` and the IM repository are shared (see the calibration section in Document 2).
- Large mechanical changes (module moves, locale formatting, lockfile updates) are separated from feature work.
- I did not find user counts, revenue, latency or adoption metrics in the repositories. Where no metric exists, the documents say **"Impact not found, ask me"** instead of inventing one.
