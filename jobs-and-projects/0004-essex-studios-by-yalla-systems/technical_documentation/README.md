# Technical Documentation — Toaha Bhuiyan

Personal contribution documentation for the Yalla HMS platform, derived from git history across all six repositories.

## Contents

| File | What it is |
|---|---|
| [`00-contribution-summary.md`](./00-contribution-summary.md) | Hard numbers: commits, PRs, files, date range, per-repo and per-module breakdown, plus a "noise" section so you don't overclaim. **Read this first.** |
| [`01-feature-stories.md`](./01-feature-stories.md) | Document 1 — 18 feature stories in plain language, ordered by impact. Each has problem / what I did / outcome / evidence. |
| [`02-tech-stack-and-problems.md`](./02-tech-stack-and-problems.md) | Document 2 — tech stack tables by category, a problems-solved table, engineering practices, and honesty notes on what not to claim. |
| [`03-questions-for-me.md`](./03-questions-for-me.md) | 32 questions that would make all of the above stronger. |
| [`raw/`](./raw/) | Raw `git log` dumps per repo — `commits-*.txt` (non-merge) and `merges-*.txt` (PRs). Auditable source data. |

## The one-paragraph version

Across 17 months I wrote 2,096 non-merge commits and merged 348 pull requests across six repositories. I own the auth microservice (69% of its commits — auth, sessions, staff, services, machines, rota, unavailability, feature flags, E2E harness) and built the core operational modules of the admin console (appointments, services, machines, rota, HIS management, bookmarks). I bootstrapped the review microservice from an empty starter to a deployed service and established the CI/CD pipelines used across the platform.

## Reproducing the data

```bash
# Commit list per repo
git -C <repo> log --all --author="67577253+toahabhuiyan01@users.noreply.github.com" \
  --no-merges --format='%H|%ad|%s' --date=short

# Separate merges (PRs)
git -C <repo> log --all --author="67577253+toahabhuiyan01@users.noreply.github.com" \
  --merges --format='%s' | grep -oE 'Merge pull request #[0-9]+' | sort -u

# Module ownership share
git -C <repo> log --all --author="..." --no-merges --format='%H' -- <path> | wc -l
git -C <repo> log --all --no-merges --format='%H' -- <path> | wc -l

# Who created a module
git -C <repo> log --all --reverse --format='%an | %ad | %s' --date=short -- <path> | head -1

# Line counts excluding lockfiles
git -C <repo> log --all --author="..." --no-merges --numstat --format='' \
  | awk 'NF==3 && $3 !~ /package-lock/ {a+=$1; d+=$2} END {print a"+/"d"-"}'
```
