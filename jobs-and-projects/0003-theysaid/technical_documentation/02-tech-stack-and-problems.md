# Document 2 — Tech Stack & Problems Solved

Scope: commits authored by `Toaha Bhuiyan <67577253+toahabhuiyan01@users.noreply.github.com>`, 2024-11-11 → 2024-12-09, across all branches.

## A) Tech stack

Levels are based on the volume of changes I made, not on repository-wide usage.

### Languages
| Tool | How I used it | Level | Example feature |
| --- | --- | --- | --- |
| TypeScript | All application logic and types; ~7,400 hand-written lines added | Heavy | Question model, validation map, publish hooks |
| TSX / React components | Built and refactored dialogs, forms, tables, sidebar | Heavy | Project create dialog, draft survey dialog |
| GraphQL (query/mutation documents) | Added and extended operations, ran codegen | Regular | `generateAIQuestions`, `updateQuestionOrder`, `updateProject` |
| HTML / Tailwind CSS | Embed snippets and responsive layout | Regular | Embed code block, mobile sidebar |

### Frameworks
| Tool | How I used it | Level | Example feature |
| --- | --- | --- | --- |
| React 18 | Component and hook design throughout | Heavy | Question editor, project table |
| Apollo Client 3 | Queries, mutations, lazy queries, optimistic cache updates | Regular | Publish toggle, project list |
| react-hook-form + Zod | Form state and per-type validation (`validationMap`) | Regular | Autosave form, invalid-question warnings |
| Nx 20 + Vite | Ran and structured the workspace; no build-config authorship | Light | Existing `manager` app |
| Recoil | Shared atoms for active project/tab and loading flags | Light | Draft-survey loading state |
| Radix UI / `shared-ui` | Dialogs, drawers, popovers, inputs | Light | Delete dialogs, mobile drawer |
| react-router-dom | URL search-param state for filters | Light | Project filtering |

### Databases
| Tool | How I used it | Level | Example feature |
| --- | --- | --- | --- |
| GraphQL API (server-owned) | Read/write projects, questions, tags; no schema or DB migration authored | Regular | Project + question CRUD |
| Apollo InMemoryCache | Client-side cache reads/writes instead of refetching | Regular | Optimistic publish, list updates |

No database, ORM, or server-side code was written by me in this repo.

### Cloud / DevOps
| Tool | How I used it | Level | Example feature |
| --- | --- | --- | --- |
| ESLint 8 | Added shared rules (`eol-last`, `no-multiple-empty-lines`) | Light | Repo-wide lint guardrails |
| GraphQL Code Generator | Regenerated typed documents after query changes | Light | `manager-graphql` codegen |
| Nx workspace | Worked inside the monorepo structure | Light | All changes |

No CI/CD, Docker, or deployment changes were authored by me.

### Testing
| Tool | How I used it | Level | Example feature |
| --- | --- | --- | --- |
| Jest / Vitest (repo-configured) | **No test files authored** — see honesty notes | None | — |

### Libraries
| Tool | How I used it | Level | Example feature |
| --- | --- | --- | --- |
| `@dnd-kit/core` + `sortable` | Drag-and-drop question ordering | Regular | Survey question reorder |
| `lodash-es` (`isEqual`) | Deep-comparing questions before mutations | Light | Skip redundant updates |
| `debounce` | Debounced search and autosave | Light | Filters, autosave |
| Font Awesome Pro | Icons for warnings, saving state, actions | Regular | Invalid-question warning |
| `crypto.randomUUID` / `uuid` | Temporary client IDs for unsaved questions | Light | New question, generated questions |
| `zod` | Per-question-type schemas | Regular | Validation and publish gating |

## B) Problems solved

| Problem | Root cause | My solution | Skills demonstrated |
| --- | --- | --- | --- |
| Building a survey meant writing every question manually | API only generated one question per call | Added full draft-survey generation, transformed API output into the form model, persisted before updating the form | API integration, data modelling, async state |
| Form and server copies of a project drifted apart | Two sources of truth; no merge on refetch | Merged project questions into form state by ID (`mergeProjectQuestionsToForm`) and deep-compared before saving | State management, debugging |
| Repeated update mutations on every save | Deep-comparison sent unchanged questions; missing `tags` in the list query triggered extra updates | Added `tags` to `LIST_PROJECTS` and filtered to changed questions only | GraphQL debugging, performance tuning |
| Users could publish invalid questions | Validation existed at submit but was not surfaced per question | Per-type Zod `validationMap`, warning icon, invalid-question filter, publish disabled | Validation design, UX |
| Publish toggle left the table stale and felt slow | Refetch-only update path | Optimistic Apollo cache update (`cache.writeQuery` / `update`) | Caching, performance |
| Drag-reordering was impossible | Order fixed at creation | dnd-kit sortable list + `updateQuestionOrder` mutation | Interaction design, API design |
| Filter state lost on refresh; list re-rendered on every keystroke | Local component state | URL search params + debounce + memoised options | URL state, performance |
| Copied embed HTML was bloated | Raw HTML copied verbatim | Hand-written minifier (comments, whitespace, attribute spacing) | Parsing/string handling |
| App unusable on phones | Fixed sidebar layout | Mobile top bar + drawer, scroll/height fixes | Responsive design |
| Onboarding screen hard to change safely | One large component with mixed concerns | Split into hook, helpers, constants, button group | Refactoring |
| Inconsistent file endings and blank lines | No lint rule | Added `eol-last` and `no-multiple-empty-lines` | Code quality |
| Duplicating a project lost its structure | No duplicate path | Copy questions/options/tags while stripping IDs, then open the copy | Data transformation |

## C) Engineering practices I showed

Only practices visible in the diffs are listed.

- **Refactoring:** Extracted `manager-onboarding` logic into `*.hooks.ts`, `*.helpers.ts`, `*.consts.ts` and `*-render-button-group.tsx` (`c14c62c`); extracted the HTML minifier into `ui.html-code-block.helpers.ts` (`a38d5bc`); moved publish logic into `libs/manager-projects/src/lib/project-publish/` (`ce9d77e`).
- **Code review response:** Commits `e7ecc9c` ("work on code review") and `852a9f8` ("reviews") show changes made in response to review feedback.
- **Performance work:** Debounced autosave and search (`41ef595`, `141cfb9`), optimistic Apollo cache updates instead of refetches (`02c5caa`), memoised filter options and comparison-based update filtering (`c4ab964`, `d708549`).
- **Code quality / lint:** Added repository lint rules and fixed violations (`27deeaa`, `41a4319`, `2d5fac4`).
- **API/data discipline:** Changed GraphQL selection sets deliberately, regenerated typed documents, and shaped mutations to the server model (`a530fe7`, `c4ab964`, `d5cbf6d`).
- **Documentation:** None authored in this period.
- **Testing:** None authored in this period (no `*.spec.ts(x)` or `*.test.ts(x)` files in my commits).
- **CI/CD:** None authored in this period.

## Honesty notes

- **Commit volume is not feature volume.** 125 of 186 non-merge commits are labelled `chore` and 11 `wip`; most are increments inside a feature branch.
- **Generated files are excluded.** `libs/manager-graphql/src/__generated__/graphql.ts` and `gql.ts` are codegen output, not hand-written code. The +7,403 / −3,256 figure excludes them, `pnpm-lock.yaml`, and small config edits.
- **Shared files:** Several heavily edited files existed before my work (`manager-projects-dialog.hooks.ts`, `manager-projects-form*.tsx`, `manager-projects-table*.tsx`). I extended them; I did not create them.
- **No PR data:** `gh` is not available and the repo stores no PR metadata, so I cannot confirm which PRs I opened or how they were reviewed. Branch names show 30+ tickets under `user/toahabhuiyan01/*`.
- **Possible collaboration:** A teammate branch `user/skandertebo/refactor-ai-survey` exists, so the AI survey area had follow-up work by someone else. Ownership boundaries need confirmation.
- **One non-work commit:** `a0b3ffd` is a git stash "index on …" commit, not authored work.

## Unclear / needs my input

| Commit | Message | Question |
| --- | --- | --- |
| `b48676e` | wip | Removed the `workspaces` field from `package.json`. Was this an intentional monorepo change or a revert? |
| `45d92df` | chore | Removed preview logic from publish. Was this superseded by the publish refactor? |
| `f58912c`, `b3602a4`, `c4a482e` | other-option logic + Revert | "Other option" logic was added and reverted. Was the feature dropped or moved elsewhere? |
| `e69ee4e` | gating on export insights | Removed free-plan gating from insight export. Product decision or revert? |
| `4d218e0` | fix | Only removed unused imports. What bug was being fixed? |
| `42322f9` | chore | Changed `survey-response-form.tsx`. What was the user-visible effect? |
| `a0b3ffd` | index on … | Stash commit. Should this be excluded from any CV/LinkedIn claim? |
| `2c7dda1` | populate correct rating label | Was this part of AI survey support or a separate customer bug? |

## Questions that would make these docs stronger

1. What was my formal role and team size on this project?
2. Which of these workstreams were mine end-to-end versus shared? Specifically, who owned the AI survey backend and the follow-up `refactor-ai-survey` work?
3. Which PRs did I open, and who reviewed them?
4. How many users/teams used the project workspace during and after this period?
5. Do we have before/after numbers for survey creation time, invalid-publish rate, autosave failures, or mobile traffic?
6. Was there a deadline or release this work shipped in?
7. Which items in the inventory shipped to production versus stayed on a branch?
8. Did the ESLint rules or publish changes reduce review time or support tickets?
