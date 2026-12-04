# Document 1 — Feature Stories

My contribution: over about four weeks I built and hardened the **project workspace** of TheySaid's manager app — the place where a researcher creates, edits, reorders, validates, duplicates, publishes, and embeds an AI-led survey. I also made the app usable on phones and moved the AI survey generator from one-question-at-a-time to full draft surveys.

All work below is in the `manager` app (`apps/manager`) and its libraries. Order is by importance and impact, not date.

---

### AI Draft Survey generation · New feature · Nov 23 – Dec 8, 2024
- **One-liner:** Turns a short prompt into a complete AI-written survey that a researcher can edit before publishing.
- **Problem:** Researchers typed every question by hand; AI generation only produced one question at a time, so building a survey was slow.
- **What I did:**
  - Built the "Draft survey" / "Generate question" dialog with a context input and an org-level "don't show again" setting.
  - Wired the `generateAIQuestions` GraphQL query and converted its response into the editable form model (IDs, tags, options, AI defaults).
  - Persisted generated questions to the database before writing them into the form, so server and client state could not diverge.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `99f6357`, `a530fe7`, `7a6cd4b`, `5438d37`, `af0b894`; `manager-projects-form-question-generate-dialog.tsx`, `manager-projects-form-question-text.hooks.ts`, `generate-ai-questions.gql.ts`.

### Project management workspace · New feature · Nov 15 – Dec 9, 2024
- **One-liner:** A rebuilt project list and detail panel: create by project type, duplicate, rename, delete, publish, preview.
- **Problem:** Creating a project gave no choice of project type, and everyday actions (duplicate, delete, publish toggle) were missing or left the list stale.
- **What I did:**
  - Added project-type cards (Pulse, Survey, Interview "coming soon") and create-with-type.
  - Implemented duplicate that copies questions, options and tags while stripping IDs.
  - Rebuilt delete dialogs to name the project and warn only when responses exist; made the publish toggle update the Apollo cache optimistically.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `9a38420`, `09392a5`, `9cf1c83`, `bf77dbe`, `02c5caa`, `d5cbf6d`, `257a6bf`; `manager-projects-dialog.helpers.ts`, `manager-projects-table-cell-switch.hooks.ts`.

### Question editor reliability and autosave · Improvement · Dec 2 – Dec 5, 2024
- **One-liner:** Editing questions now saves automatically and no longer drifts out of sync with the server.
- **Problem:** The form and the server copy of a project diverged, redundant update requests fired, and edits were lost unless the user pressed Publish.
- **What I did:**
  - Added a debounced autosave hook with a saving/saved indicator.
  - Merged incoming project questions into form state by ID and deep-compared values so only changed questions were sent.
  - Guarded autosave while a draft survey was generating or the welcome dialog was open.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `41ef595`, `5cada7a`, `a60fa1b`, `c4ab964`, `5438d37`, `af0b894`; `manager-projects-form.hooks.ts`, `manager-projects-dialog-pulse-content.helpers.ts`.

### Invalid-question warnings and publish gating · Improvement / Bug fix · Dec 6 – Dec 9, 2024
- **One-liner:** Broken questions are flagged inline, and a project cannot be published while invalid.
- **Problem:** Users could publish surveys with empty or malformed questions and only discover the problem after responses came in.
- **What I did:**
  - Defined a Zod schema per question type in a `validationMap`.
  - Showed a warning icon beside invalid questions and filtered invalid questions out of AI generation.
  - Disabled publishing until the project validates, and required at least two options for multiple choice.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `4c178b0`, `30caf95`, `5177acc`, `d94e125`, `e9e97f1`, `cc86931`; `manager-projects-form.helpers.ts`, `manager-projects-form-question-text.tsx`.

### Drag-and-drop question ordering · New feature · Dec 4, 2024
- **One-liner:** Reorder survey questions by dragging; the new order is saved to the server.
- **Problem:** Question order was fixed after creation.
- **What I did:**
  - Moved the pulse form to `@dnd-kit` sortable rows.
  - Mapped drag results to question IDs, sent `updateQuestionOrder`, and rolled the new order into the root project.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `d5cbf6d`, `53e5fe0`; `manager-projects-form.tsx`, `manager-projects-form.hooks.ts`.

### Project list filtering and sorting · New feature · Nov 28, 2024
- **One-liner:** Filter projects by tag and text, sort them, and keep the view in the URL so it can be shared or reloaded.
- **Problem:** Long project lists had no filtering, and filter state disappeared on refresh.
- **What I did:**
  - Moved filters into URL search params (`tags`, `q`, `sort`, `dir`) with debounced updates.
  - Fetched sorted results from the API and fixed re-renders and a console error caused by setting search params.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `55fd551`, `468cb62`, `9dcaad8`, `141cfb9`, `db54c51`, `df5c027`; `manager-projects-filter.hooks.ts`.

### Publish and embed flows · New feature / Improvement · Nov 14 – Dec 8, 2024
- **One-liner:** A publish area that produces shareable links, QR codes, and email/HTML embeds for Zendesk, HubSpot, Mailchimp, Klaviyo, Salesforce and Gmail.
- **Problem:** Publishing logic was tangled in one component, and copied embed code carried comments and whitespace, making third-party integration messy.
- **What I did:**
  - Split publish into a dedicated module (hooks, constants, link, email embed, HTML embed, instructions).
  - Added per-channel embed options, Zendesk requester email, and gray-logo / org-avatar fallbacks.
  - Wrote a small HTML minifier so copied snippets are compact without breaking markup.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `ce9d77e`, `9737383`, `74f832a`, `803cb46`, `88f0a88`, `9fa0d49`, `73b4f1b`, `a38d5bc`; `libs/manager-projects/src/lib/project-publish/*`, `ui.html-code-block.hooks.ts`.

### Mobile layout and sidebar · Improvement · Nov 29 – Dec 3, 2024
- **One-liner:** The manager app now works on phones: the fixed sidebar becomes a top bar with a drawer.
- **Problem:** The layout assumed a wide screen; on mobile the sidebar consumed the viewport and content scrolled incorrectly.
- **What I did:**
  - Added a mobile top bar with a drawer while keeping the desktop hover-to-expand sidebar.
  - Fixed content height and scroll behaviour in project dialogs and the create-project flow.
  - Made onboarding responsive with a mobile layout and generated tag colours.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `8c46b18`, `60e8981`, `53fad2f`, `c1c9f3d`, `9fa7d20`, `d86b297`.

### Onboarding refactor · Refactor · Dec 1, 2024
- **One-liner:** Split a large onboarding screen into a hook, helpers, constants and a reusable button group.
- **Problem:** One component mixed data fetching, validation and rendering, so small changes were risky.
- **What I did:**
  - Moved form logic into a `react-hook-form` + Zod hook.
  - Extracted constants and a render-button group, and made onboarding submit a typed project.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `c14c62c`, `8ce5b2f`, `8d3ea59`, `fff1796`; `libs/manager-onboarding/src/lib/*`.

### Lint guardrails and insight-export alignment · Infra/DevOps · Nov 11 – Nov 19, 2024
- **One-liner:** Added shared ESLint rules for file endings and repeated blank lines, and adjusted insight export behaviour.
- **Problem:** Inconsistent trailing newlines and blank-line noise created review churn.
- **What I did:**
  - Added `eol-last` and `no-multiple-empty-lines` to the shared ESLint config and cleaned violations.
  - Touched insight export gating in `manager-insights` (see open questions — intent unclear).
- **Outcome:** Impact not found, ask me.
- **Evidence:** `27deeaa`, `41a4319`, `2d5fac4`, `e69ee4e`; `.eslintrc.json`, `insight-detail-downloads.hooks.ts`.
