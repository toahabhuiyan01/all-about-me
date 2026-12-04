# Technical documentation — CT Admin Frontend

This folder documents my personal contribution to the **CT Admin Frontend** repo
(`gitlab.com/shadhin-dev/ct-admin-frontend`).

## What is in here

| File | What it is |
|---|---|
| `CONTRIBUTION_STORIES.md` | Document 1 — my work grouped into feature stories, for recruiters, managers, and teammates. |
| `TECH_STACK_AND_PROBLEMS.md` | Document 2 — tech stack, problems solved, and engineering practices, with evidence. |

> The earlier drafts in `docs/` predate these files and are superseded by this folder. They are
> left in place, not deleted.

## Scope

- **Project:** admin back office for an online course platform (Shadhin Lab / CodersTrust).
- **Stack:** React 17 SPA on CoreUI 3 + Bootstrap 4, talking to an AWS-backed API
  (Cognito auth, S3 uploads, CloudFront/HLS video).
- **My identities in git (6 name/email variants, 2 emails):**
  - `toahabhuiyan01 <toahabhuiyan@gmail.com>`
  - `toaha.bhuiyan <toahabhuiyan@gmail.com>`
  - `toaha.bhuiyan <toaha.bhuiyan@shadhinlab.com>`
  - `Toaha Bhuiyan <toaha.bhuiyan@shadhinlab.com>`
  - `toaha bhuiyan <toaha.bhuiyan@shadhinlab.com>`
  - `Shadhin <toaha.bhuiyan@shadhinlab.com>`
- **Date range:** 2021-04-26 → 2022-06-14.

## Numbers used in these docs

| Metric | Value |
|---|---|
| Authored commits (non-merge) | **529** |
| Authored commits (including merges) | **728** (199 branch merges) |
| Share of repo non-merge history | **529 / 793 ≈ 67%** |
| Distinct files touched | **257** (246 excluding generated/vendored/binary files) |
| Meaningful churn | **+29,178 / −10,024** |
| Top area | `src/views` (1,186 file-changes), then `src/reuseable-components` (52), `src/containers` (43) |
| Commit subjects | 80 start with `fix`/`fixed`/`solved`, 49 contain `refactor`, 63 mention validation, 7 are `feat:` |

## How this was produced

1. Collected all commits for both email addresses with `git log --all --no-merges`.
2. Read the subject lines for all 529 commits.
3. Read the actual diffs for the key commits (not just messages) to verify every claim
   and root cause below.
4. Aggregated file and churn statistics with a script over `git log --numstat`.

## What was excluded

- **199 merge commits** — branch promotions across `dev`, `qa`, `stage`, and `prod`.
  They carry no original code of mine.
- **Generated / vendored files** — `package-lock.json` (26 touches), the vendored
  CKEditor 5 build under `public/ckeditor5/` (~65 files), and binary images.
- **The `server/` folder** — a small Node/Express/MongoDB JWT sample. I made **0 commits** there.
- **Tests and CI** — I authored **0 commits** touching test files or CI config.
- **Working-tree noise** — at the time of writing, `git diff` showed 523 files changed with
  **0 insertions and 0 deletions**. Those are file-mode-only changes, not my work.

## Caveats and honesty notes

- **Merge request / PR data is not available.** The remote is GitLab and the local clone has
  no MR metadata, so no MR numbers are claimed. Merge commits are branch merges, not proof
  of a reviewed PR.
- **Shared files.** `course-content.jsx`, `AdminCourseDetails.jsx`, `SearchUser.js`, `_nav.js`,
  and `routes.js` were edited heavily by me but are shared codebases. I do not claim sole
  authorship of every line in them — the commits listed are mine.
- **Teammate-owned work.** The individual CMS marketing page layouts were authored by
  `sagor_paul`; the Badge screens are mostly `kazinayem`'s. I built the CMS page-management
  flow and landing editor, and only made minor Badge fixes.
- **No business metrics exist in the repo.** Every story ends with “Impact not found, ask me”
  where I could not support a number.
- **Unclear commits** are listed with their hashes in both documents rather than guessed at.

## Questions that would make these docs stronger

1. What was my official role/title, and how large was the team?
2. How many admins used the console, and how many courses/users did it process?
3. Do we have numbers for failed uploads, retry usage, video plays, or support tickets?
4. Which of my commits went through reviewed MRs versus direct pushes?
5. Why was the “login restriction for student and mentor” commit reverted (`044d517f`)?
6. What did the “aa” commits (`03092ca0`, `1b865127`) change, and why no message?
7. What exactly changed in “update credentials” (`d9995808`) and was it a security rotation?
8. Were the Feb–Jun 2022 hardening sprints tied to a release deadline or an audit?
9. Which modules did I own end-to-end, and which did I start and hand over?
10. Were the coupon and validation rules written by product, or did I define them?
