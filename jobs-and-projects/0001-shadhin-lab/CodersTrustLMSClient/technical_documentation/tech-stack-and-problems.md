# Tech Stack & Problems Solved — Toaha Bhuiyan

**Repository:** `skill_movers_client` — CodersTrust / Skill Movers LMS front end
**Role:** Front-end developer (core contributor; title to confirm)
**Period:** 17 Jun 2021 → 23 Jun 2022
**Verified scale:** 935 non-merge commits, 40,258 insertions / 20,653 deletions, 270 files changed (264 under `src/`)

> **How to read "level of use":** based on the share of my commits that touch that technology.
> **Heavy** = a workstream was built on it. **Regular** = used repeatedly across features. **Light** = a few targeted changes.

---

## A. Tech stack

### Languages

| Language / Tool | How I used it | Level | Example feature |
|---|---|---|---|
| JavaScript (ES6+) | Main language: components, hooks, class components, async API calls | Heavy | Course builder, video player |
| JSX | React views and shared UI components | Heavy (1,171 file touches) | `CourseCommonContent.jsx`, `ReactPlayerUpdate.js` |
| Sass / SCSS | Per-component styling and breakpoints | Heavy (126 file touches) | Course details, cart, player controls |
| TypeScript | Worked in the typed AWS Chime meeting files | Light (10 TSX touches) | Meeting lifecycle fixes |
| HTML / CSS | Layout, responsive behaviour, print certificate | Regular | Certificate PDF layout, mobile cart |
| JSON | Environment and feature config | Regular | `base_location.json`, `payment.json` |

### Frameworks & app architecture

| Language / Tool | How I used it | Level | Example feature |
|---|---|---|---|
| React 17 (Create React App) | Built pages, class and function components, hooks, refs | Heavy | Whole feature set |
| React Router v5 | Nested layouts, route guards, `redirect_to` return path | Regular (37 route files) | `src/routes/TheContainerLayouts` |
| Redux Toolkit + `react-redux` | Cart count/header reducers, language slice, role context | Light (7 store files) | Language switcher, cart badge |
| Formik | Field validation on long course forms | Regular (42 commits touch Formik) | Course update validation |
| SCSS modules per component | Component-scoped styles with shared breakpoint partials | Heavy | `_desktop` / `_tablet` / `_mobile` |

### Data & APIs

| Language / Tool | How I used it | Level | Example feature |
|---|---|---|---|
| REST APIs via Axios | Consumed course, lesson, enrollment, progress, and payment endpoints | Heavy | Course builder, progress tracking |
| Central URL registry (`ApiUrlServices`) | Added and maintained endpoint paths | Regular (51 commits) | Course content, enrollment |
| URL state (`query-string`) | Synced search, filters, sort, and pagination to the URL | Regular | Course discovery |
| Redux + `redux-persist` | Kept cart, language, and session state across reloads | Light | Cart, language choice |

### Cloud, media & third-party

| Language / Tool | How I used it | Level | Example feature |
|---|---|---|---|
| `hls.js` | Authenticated HLS streaming, quality switching, error recovery | Heavy (45 player commits) | Protected lesson player |
| `video-react` | Player UI shell around the HLS source | Regular | Lesson player |
| AWS Chime SDK | Meeting lifecycle fixes (reload, leave, end) | Light (10 commits) | Live class |
| Auth0 | Social-login redirect and error handling | Light (4 commits) | Social sign-in |
| PayPal JS SDK | Cart checkout changes and payment state | Light (3 commits) | Checkout |
| Google reCAPTCHA | Sign-up/contact protection | Light (3 commits) | Registration |
| Firebase | Small messaging-related change | Light (1 commit) | Push notification setup |
| CKEditor 5 | Rich-text editing refactor and custom build wiring | Light (3 commits) | Course descriptions/notes |
| `react-toastify` | Success/error feedback messages | Light (9 commits) | CRUD feedback |
| Kendo React PDF | Certificate export | Light (4 commits) | Certificate download |
| `react-easy-crop` / `image-resize-compress` | Crop and shrink images before upload | Regular | Profile and course images |
| `i18next` | Language switching mechanism (translations supplied by teammate) | Light (1 commit) | Header language dropdown |

### Testing & tooling

| Language / Tool | How I used it | Level | Example feature |
|---|---|---|---|
| Git / GitLab | Feature branches, merges into `development` / `stage` / `prod` | Regular | `dev-multi-lan`, `development-layout-refactor`, `prod-streaming` |
| npm | Dependency changes for features I built | Regular (74 touches on `package.json`) | HLS, cropper, editor |
| ESLint (`react-app` config) | Followed existing CRA lint rules | Light | — |
| Jest + React Testing Library | Listed in the project, but **I did not author test changes** | None | — |

**Databases:** none directly. This repository is a front end; all persistence went through backend REST APIs.

---

## B. Problems solved

| Problem | Root cause | My solution | Skills demonstrated |
|---|---|---|---|
| Private lesson videos would not play | CDN required authenticated segment requests | `HLSSource` using `hls.js` `xhrSetup` with `withCredentials` and a bearer/cookie flow | Streaming, media debugging |
| Changing video quality restarted playback | Reloading the source reset `currentTime` | Swapped the `_720p_` / `_540p_` / `_360p_` / `_270p_` / `_Auto_` manifest token, reloaded, then restored the position | Media engineering, state handling |
| Network errors left a dead player | No HLS error handling | Subscribed to `Hls.Events.ERROR`; `startLoad()` for network, `recoverMediaError()` for media, `destroy()` otherwise | Resilience, debugging |
| Wrong lesson marked complete after switching | Stale closure/state captured the previous lesson | Lesson-change tracker plus a ref, pause and player rebuild on change | Debugging, React lifecycle |
| Progress wrong for quizzes, assignments, viva | Video completion rule applied to every content type | Branched on `lesson_type`; non-video content completes on pass/review | Domain modelling |
| Course totals drifted after deleting content | Counts and duration were not recalculated | Subtracted counts/duration on successful delete; added confirmation modal | Data consistency, UX |
| Invalid course data reached the server | No field-level validation | Formik rules for required fields, price, tags, summary length; surfaced server errors | Validation, forms |
| Large images slowed pages and uploads failed | No client-side processing | Crop, resize, compress, plus type/size/name checks before upload | Performance, defensive UX |
| Infinite spinners and duplicate fetches | Loaders were not tied to all dependent requests | Tied loaders to completion of every request; removed redundant effects | Debugging, API hygiene |
| Users lost their destination after login | No return path from the login redirect | Central `routerControl` with `redirect_to`, resumed original path and query | Routing, access control |
| Cart mutated while checkout was in progress | Totals and counts duplicated across components | Cart slice as source of truth; disabled payment during load/remove | State management |
| Users could end meetings they did not own | No authorization check on the end action | End-meeting authorization, leave guard, reload recovery | Access control, UX |
| Accidental deletes of chapters and lessons | Destructive actions fired immediately | Reusable double-confirmation modal before delete | UX, component reuse |
| Search fired on one- or two-character input | Raw input sent straight to the API | Three-character minimum, trim, debounce, duplicate-request guard | API hygiene, performance |
| One giant routing file blocked new pages | No layout boundary between page types | Nested layouts (`Auth`, `Cart`, `Course`, `Common`, `Default`, `NoLayout`) plus a path registry | Architecture, refactoring |

---

## C. Engineering practices I showed

**Evidence-backed**

- **Incremental delivery.** 935 small commits, including 102 `fix`, 64 `refactor`, 25 `refac`, and 92 `added` messages. Work landed in reviewable slices rather than large drops.
- **Root-cause debugging.** The player fixes trace a specific bug class (stale closures, source reloads, HLS recovery), not guesswork. Commits `b10e4236`, `a1d6bc82`, `03da150e` show a tracker built, revised, and revised again.
- **Refactoring for extension.** The layout split (`02bc578c`, `f65bb2bb`, `9f149416`) moved ~14,800 changed lines in three commits, then added `path.js` and `routerControl` so future pages plug in.
- **Component reuse.** Extracted pagination, confirmation, modals, tooltips, tabs, read-more, progress bar, loaders, upload, and editor components instead of duplicating per page.
- **Cross-cutting ownership.** Beyond screens, I owned layout/routing, the language-switching mechanism, cart state, and environment config.
- **Responsive work.** 126 SCSS file touches using shared desktop/tablet/mobile partials; specific mobile fixes in the cart and player controls.
- **Defensive UX.** Confirmation before delete, disabled actions during loading, `beforeunload` during exams and live meetings, explicit error messages.

**Not evidenced in my commits (do not claim these)**

- **Automated testing.** I did not commit changes to any `*.test.*` or `*.spec.*` file. Verification was manual and QA-driven.
- **CI/CD.** No pipeline or deployment configuration changes in my commits.
- **Formal documentation.** No authored docs beyond a component README/licence file touched during the editor refactor.
- **Code review.** Review happened on GitLab, but no review metadata is available locally.

---

## D. Reusable pieces I built

`ReactPlayerUpdate` + `HLSSource` (player) · `CourseCommonContent` (curriculum builder) · `CourseCommonNotes` · `CustomPagination` · `DoubleConfirmation` · `Modal` / `AlertModal` · `ToolTip` · `Tabs` · `ReadMore` · `ElementTruncate` · `ProgressBar` · `CustomPageLoader` and skeleton loaders · `fileUpload` + `cropper` · `Certificate` + `ViewCirificateModal` + `CertificatePublicPage` · `ApplyAsInstructor` · `routerControl` and layout containers.

---

## E. Honest attribution — what I should not claim

These appear in the earlier draft but are **not** primarily mine. They were verified by per-file commit authorship.

| Area | Reality |
|---|---|
| `src/networks/AxiosService.js` (central Axios layer) | **0 commits by me.** I worked in `ApiUrlServices.js` (51 commits), not the Axios wrapper. |
| SEO (`MetaDecorator`, `react-helmet`, `react-snap` setup) | Added by sagor_paul (`8110431a`). My only related commit is `0f222835` (snap removal). |
| PayPal integration | Led by kazinayem (6 commits vs my 3). I worked on checkout state, not the SDK integration. |
| Coupon error-code mapping | Written by kazinayem (`555accc0`). I fixed the mobile coupon layout (`e97b5b09`). |
| Japanese translation content | Written by Bokhtyer Abid. I built the switching mechanism only. |
| Course-wise single student details page | Created by Bokhtyer Abid (`a7be2562`, 2022-05-28); I have 3 commits there. |
| Static content pages (FAQ, About, Policy) | Sagor_paul was the lead (47 commits vs my 14). |
| AWS Chime integration base | Vendored/team code. My contribution is the 10 lifecycle commits. |
| Certificate visual design | First added by kazinayem (`c11f939d`). I built issuance, reuse, public page, and preview. |

Shared files where I am one of several contributors (credit the team, then my specific commits): `CourseListPage.jsx`, `CourseUpdate.jsx`, `CourseDetailsTutorialDetails.jsx`, `MyCart.jsx`, `Certificate.js`, `src/routes/TheContainerLayouts`.

---

## F. Questions that would make these docs stronger

1. What is my official job title and team size on this project?
2. What were the production user numbers — students, instructors, courses — at launch?
3. Did the player changes reduce buffering, error rate, or support tickets? Any numbers from QA or analytics?
4. How long did the layout refactor take, and what deadline drove it?
5. Was I the owner of the course builder, or did I share ownership with sagor_paul and kazinayem?
6. Which of the "vague" commits in `feature-stories.md` belong to which feature?
7. Why was `react-snap` removed — build time, broken pre-render, or a product decision?
8. Did I review other developers' merge requests? Roughly how many?
9. Was the cart work part of a specific release or launch?
10. Are there GitLab merge-request links I can cite alongside the commit hashes?
