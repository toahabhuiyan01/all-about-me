# Technical Documentation — Toaha Bhuiyan

Portfolio documents describing my contribution to the **CodersTrust / Skill Movers LMS** front end (`skill_movers_client`).

## Files

| File | Purpose | Audience |
|---|---|---|
| [`feature-stories.md`](./feature-stories.md) | Short, plain-language stories per feature | Recruiters, managers, interviewers |
| [`tech-stack-and-problems.md`](./tech-stack-and-problems.md) | Tech stack, problems solved, practices, honest attribution | Engineers, technical interviewers |

## Verified summary

| Metric | Value |
|---|---|
| Repository | `skill_movers_client` (React 17 LMS front end) |
| Period | 17 Jun 2021 → 23 Jun 2022 |
| Non-merge commits authored | **935** (1,347 including merges) |
| Lines changed in `src/` | **40,258 insertions / 20,653 deletions** |
| Files changed | **270** (264 under `src/`) |
| Position by commit count | **Largest contributor** (next is 500 non-merge commits) |
| Branches with my work | `development` (826), `stage` (821), `dev-multi-lan` (622), `development-layout-refactor` (521), `lazy_loading` (507), `prod` / `prod-streaming` (430), `content` (374), `in-meeting` (347), `chat` (325) |
| Busiest month | Jan 2022 — 10,973 insertions / 7,863 deletions (layout refactor) |

### Top areas by commit touches

| Area | Touches | My role |
|---|---|---|
| `src/components/courseCommonContent` | 224 | Lead (233 commits on the main file) |
| `src/app/course-create` | 102 | Update form lead; create form shared |
| `src/app/mentor-courses` | 91 | Lead |
| `src/app/footer-static-content-pages` | 81 | Contributor (sagor_paul lead) |
| `src/helper/CommonFunctions.js` | 80 | Shared helper |
| `src/app/course-details-tutorial-details` | 70 | Co-lead |
| `src/components/videoComponent` | 65 | Lead / owner |
| `src/components/courseCard` | 61 | Shared three-way |
| `src/app/course-list-page` | 58 | Co-lead |
| `src/routes/TheContainerLayouts` | 54 | Initiated the split; shared afterwards |

## How these documents were produced

1. **Commit collection.** `git log --all --no-merges` across all six author aliases.
2. **Exclusions.** Merge commits, `package-lock.json`, `yarn.lock`, the committed `ckeditor5/node_modules` tree, and `public/ckeditor5` build/translation output. These account for roughly 640k of the ~682k raw inserted lines, so they are excluded from every number here.
3. **Diff review.** Grouping came from reading diffs (`git show --stat`, targeted `git show` and `git log -S`), not commit subjects alone.
4. **Attribution checks.** For every major claim, per-file authorship was counted (`git log --format='%an' -- <file>`). Where a file is shared or another developer led it, the docs say so.
5. **No invented metrics.** The repo contains no user counts, performance numbers, or MR metadata, so stories say "Impact not found, ask me".

### Reproduce the key numbers

```bash
A='--author=toahabhuiyan@gmail.com --author=toaha.bhuiyan@shadhinlab.com'
git log --all --no-merges $A --format='%h' | wc -l
git log --all --no-merges $A --numstat --format='' \
  | grep -v -E '^(package-lock\.json|yarn\.lock|ckeditor5/|public/ckeditor5/)' \
  | awk 'NF==3 && $3 ~ /^src\// {i+=$1; d+=$2; f[$3]=1} END {print i, d, length(f)}'
```

## Assumptions to confirm

- **Identity.** I treated all six aliases sharing `toahabhuiyan@gmail.com` or `toaha.bhuiyan@shadhinlab.com` as one person. One commit is signed `Shadhin <toaha.bhuiyan@shadhinlab.com>`; I counted it because the email matches.
- **Role.** Described as "front-end developer / core contributor". The actual title is not recorded in the repo.
- **Scope.** This is front-end work only. Backend services, infrastructure, and APIs were owned by other team members.

## Note on earlier drafts

`docs/contributions/` contains an earlier, rougher draft of the same material. These documents supersede it. Two claims from that draft were corrected after checking authorship:

- The central Axios layer (`AxiosService.js`) is **not mine** — 0 commits.
- SEO (`MetaDecorator`, `react-snap` setup) is **not mine** — sagor_paul authored it.

See section E of `tech-stack-and-problems.md` for the full attribution list.
