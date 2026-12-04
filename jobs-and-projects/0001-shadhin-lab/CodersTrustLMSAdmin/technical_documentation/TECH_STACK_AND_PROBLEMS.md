# Document 2 — Tech Stack & Problems Solved

Scope: all commits authored by Toaha Bhuiyan (6 name/email aliases), 2021-04-26 → 2022-06-14.
Pairs with `CONTRIBUTION_STORIES.md`.

**How “level of use” is measured:** *heavy* = core files I changed repeatedly or used across many modules;
*regular* = used in several features; *light* = a few targeted changes. It reflects **volume of my
changes**, not seniority.

---

## A) Tech stack

### Languages

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| **JavaScript (ES2020) + JSX** | All application logic and UI | Heavy | Course content builder, service layer |
| **SCSS / Sass** | Module styles, layout and responsive fixes | Regular | `course-content.scss`, `global.scss` |
| **JSON** | Environment config, currency metadata | Light | `base_location.json`, `currency_list.json` |
| **HTML** | SPA shell, email templates | Light | `public/index.html`, `TemplateEmail.js` |

### Frameworks

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| **React 17** | Screens, hooks, a few class components | Heavy | All admin views |
| **CoreUI React 3 + Bootstrap 4** | Tables, modals, sidebar, cards, layout | Heavy | User search, every list page |
| **react-router-dom 5** | Routes, nested course-detail tabs, programmatic navigation | Regular | `routes.js`, course details |
| **react-router-guards** | Auth guard on route metadata | Light | `routerControl.js` |
| **Redux 4 + react-redux + redux-thunk** | Auth state, actions, reducers, selectors | Light | `AuthActions.js`, `AuthReducer.js` |
| **Formik 2.2** | Course create/update, overview, Q&A, coupon, FAQ, pages | Regular | `AdminCreateCourse.jsx`, `overview.jsx` |
| **react-validation** | Field validation on CRUD forms | Regular | Category, Tag, Currency, Payment Gateway |
| **Jest + Enzyme** | Test dependencies exist in the repo | None | I authored no test commits |

### Databases

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| **None directly** | The app is an API client; I made no DB changes. The repo’s `server/` sample uses MongoDB/mongoose, but I made **0 commits** there | None | N/A |

### Cloud / DevOps

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| **AWS Cognito tokens (via the platform auth API)** | Sign-in, first-login challenge, forced password change, token refresh | Regular | `Login.js`, `ChangeAdminAdd.js`, `AxiosInstance.js` |
| **AWS S3 (Amplify `Storage.put`)** | Course cover, thumbnail, lesson video and attachment uploads with progress | Regular | `upload-cover.jsx`, `course-content.jsx` |
| **AWS CloudFront + hls.js** | HLS preview streaming, resolution switching | Regular | `HLSSource.js`, `ReactPlayerUpdate.js` |
| **GitLab branch flow** (`dev` → `qa` → `stage` → `prod`) | Promoted changes across environments | Light | `.env` configuration |
| **Environment config** (`.env`, `base_location.json`) | Per-environment API, bucket, Cognito and CloudFront values | Light | `src/config/base_location.json` |
| **CI/CD** | No CI config authored | None | N/A |

### Testing

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| **Jest / Enzyme** | Present in `package.json`; no tests written by me | None | N/A |

### Libraries

| Language / Tool | How I used it | Level of use | Example feature |
|---|---|---|---|
| **axios** | Central instance, interceptors, per-domain services | Heavy | `AxiosInstance.js`, `*-services/*` |
| **react-toastify** | Success/error feedback on API actions | Heavy | All CRUD modules |
| **react-select / AsyncSelect** | Instructor async picker, categories, filters | Regular | Course create |
| **hls.js / video-react / react-player** | Custom video player, HLS, YouTube iframe | Regular | Preview and lesson video |
| **react-easy-crop + MUI Slider** | Reusable image cropper | Regular | Course cover, thumbnail, news, CMS page image |
| **query-string** | Force-password challenge params and URL parsing | Regular | `Login.js`, `ChangeAdminAdd.js` |
| **CKEditor 5 / draft-js / react-draft-wysiwyg** | Rich text for course description and content | Regular | `course-content.jsx`, `TextCkEditor.js` |
| **react-circular-progressbar** | Upload progress states | Light | `upload-cover.jsx` |
| **get-blob-duration / file-saver** | Video duration, attachment downloads | Light | `upload-cover.jsx` |
| **react-error-boundary** | Route-level crash fallback | Light | `App.js`, `TheContent.js` |
| **js-htmlencode / ksuid** | HTML decoding on admin login; generated chapter/file IDs | Light | `Login.js`, `CommonFunctions.js` |

---

## B) Problems solved

| Problem | Root cause | My solution | Skills demonstrated |
|---|---|---|---|
| Users were logged out mid-session when the access token expired | The response interceptor checked the wrong error level/field (`error.response.code`), so the refresh path could not distinguish expiry | Check `error.response.data.code === "TOKEN_EXPIRED"`, refresh, replay the original request; clear storage and redirect only on true expiry (`7f5c000b`, `13b5bc21`) | Debugging, HTTP auth, interceptors |
| First-login password page blanked on refresh | Cognito challenge data was passed in `history.state`, which is lost on reload | Encode `challengeName`/`username`/`session` in the query string and parse with `query-string` on mount (`722dadef`) | Routing, state management |
| Double-clicking Search/Add fired duplicate API calls | Validation flag lived in async `setState`, so the handler read a stale value | Move the guard to `validationRef` and defer submit 10 ms until `validateAll` runs (`0bab0fd5`, `7e6909a8`, `f7704414`) | React state, debugging |
| Deleting a lesson/chapter crashed or left stale duration | Code read `chapter.lesson_type` (undefined) and mutated state before the API resolved | Splice a copy before the call, read `lessons[0].lesson_type`, recompute duration and count after success (`4e63100b`, `d1f5002e`) | Debugging, data consistency |
| Publish button and overview showed different statuses | The publish child updated the API but not the shared parent state | Optimistically set `courseDetails.admin_status` and pass `setCourseDetails` into the publish panel (`d2612e76`, `8c1b4fd6`, `75921ac8`) | State management, UX consistency |
| Coupons accepted fractional, zero, or oversized values | Presence-only validation; `0` is falsy; no integer check | Integer regex, `> 0`, max 6 digits, and ordered `else if` checks (`b8703d02`, `3ae1a6ed`, `79604a21`) | Validation, business rules |
| Changing video resolution restarted playback | A naive source swap loses playback position | Destroy/recreate hls.js, rewrite `_720p_`/`_540p_`/`_270p_`, restore `currentTime` on manifest parse (`33e16f89`, `f3d1a314`, `106d819b`) | Media, third-party integration |
| Protected preview video failed for draft/public users | The stream required auth the public player did not send | Permission API sets a cookie; player requests with credentials; environment domain/path config (`03c8064d`, `c57e8420`) | Security, integration |
| Filenames containing `#` broke S3/CloudFront URLs | `#` is a URL fragment delimiter, so the path was truncated | Replace `#` with `___` in upload paths and `encodeURI` stream URLs (`1055882a`, `1ba700db`) | Debugging, URL handling |
| Uploaded images had wrong dimensions | Plain file input, no crop or normalization | `react-easy-crop` cropper with aspect ratio, resolution, zoom, canvas export, timestamped filename (`3ad8d39b`, `69f66837`) | UI engineering, asset pipeline |
| Failed uploads had no recovery | Fire-and-forget upload | Per-file progress, delete, and a retry button on error (`12d307bd`) | Resilience, UX |
| A final test could be created with no lessons | No guard on chapter count | Disable the button when `chapters.length === 0`, in addition to pending-review (`6d22287e`) | Business rules, defensive UI |
| An invalid course ID crashed the details page | No guard on a missing course | Detect the invalid ID and render a fallback (`d8bd78d9`) | Defensive coding |
| Logged-in users could open `/login`; guests could open admin routes | No route-level auth check | `routerControl.js` checks `myData.sessionToken` and redirects both ways (`028d301e`, `7c7d9693`) | Routing, access control |
| One broken route blanked the whole admin | No error containment | `react-error-boundary` with a fallback at `App` and `TheContent` (`c55c841d`) | Resilience |
| Names kept repeated spaces; upload filenames and stream URLs kept special characters | No trimming/normalization and unescaped URL characters | Trim chapter/lesson names, collapse repeated course-name spaces, strip garbage from filenames, percent-encode HLS URL characters (`08b90943`, `2a9c8787`, `340bd06f`, `5b7e5de7`, `cc6e392b`) | Validation, URL handling |
| Editor fields bypassed form validation | CKEditor state was not included in the form rules | Wired editor value into validation and moved the editor build into `public/` (`7d31ea10`, `c7a61463`, `944a2d89`) | Build/DX, validation |
| Block/delete actions had no audit information | One-click destructive actions | Require a 20-character reason for block/disapprove; add confirmation modals (`992bdf6b`, `f8dfa767`, `608c7c59`) | UX, auditability |
| Edit/delete buttons stayed clickable while a list request was in flight | Buttons were always enabled, so users could trigger edits during loading | Disable edit/delete buttons while `loading` is true across tag, currency, and FAQ lists (`e15508ef`, `2c628050`, `0e6b26bc`) | React state, UX consistency |
| Nav items had to be enabled per environment by code changes | Visibility was hard-coded | Branch/environment feature flags in `GlobalConstants` and conditional nav entries (`fade2666`, `2a3ff548`) | Configuration |

---

## C) Engineering practices I showed (evidence only)

- **Centralized HTTP handling.** One axios instance with a Bearer request interceptor, 401 refresh
  and replay, and logout on true expiry. `1b7a6413`, `13b5bc21`, `7f5c000b`.
- **Service-layer separation.** Screens call `src/views/services/<domain>-services/*` or
  `api-services/*` instead of axios directly. Evidence across the catalog modules.
- **Reusable primitives instead of copy-paste.** Pagination (+logic), confirm modals,
  `NavTab`, page loader, form validators, common helpers, cropper, HLS source.
  `b81c660b`, `02450b27`, `3ad8d39b`, `12d307bd`.
- **Validation-first forms.** Formik migration for course create/update, overview, Q&A, coupon,
  FAQ, and pages; shared rules for length, whitespace, slug, numbers, and URLs.
  `3409d231`, `60d405c5`, `ccb8327d`, `c4bb18fd`.
- **Refactoring as an explicit habit.** 49 commit subjects contain “refactor”; many are
  behaviour-preserving cleanups of list/edit/delete flows. `2f94e63d`, `a132da11`, `2c628050`.
- **Defensive UI.** Guards for invalid IDs, empty chapters, pending-review state, and duplicate
  submits. `d8bd78d9`, `6d22287e`, `0bab0fd5`.
- **Feedback and confirmation.** `react-toastify` on API actions; confirmation modals for
  destructive actions. `02450b27`, `15d8b8d3`.
- **Environment configuration over code branches.** `base_location.json` / `.env` select API,
  bucket, Cognito, and CloudFront values per environment. `d9995808`, `918b3852`.
- **Dependency additions tied to features.** I added hls.js, react-easy-crop, and
  react-error-boundary as the related feature landed; Formik and query-string were already in the
  project when I adopted them. `33e16f89`, `3ad8d39b`, `c55c841d`, `3409d231`, `722dadef`.

### Practices I cannot claim from the diffs

- **Automated testing:** I authored **0 commits** touching test files or `setupTests.js`.
- **CI/CD:** I authored **0 commits** touching CI configuration or deployment scripts.
- **Code review:** The local clone has no GitLab MR/approval metadata, so I cannot show review
  activity. The 199 merge commits are branch promotions, not evidence of reviewed PRs.
- **Documentation:** I authored no README or docs commits in this history.
- **Database/backend:** The `server/` sample has no commits from me.

---

## Authored vs only touched

- **Authored:** all 529 non-merge commits listed in these documents (2 email addresses).
- **Touched but shared:** `course-content.jsx`, `AdminCourseDetails.jsx`, `SearchUser.js`,
  `_nav.js`, `routes.js`. I made many commits to these files, but they are shared codebases;
  I do not claim every line.
- **Started, later extended by teammates:** the RBAC screens (`kazinayem` later redesigned the
  Access/Group UI), the catalog modules, and the CMS page-management flow. The commits listed are
  mine; the final state is shared.
- **Not mine:** the individual CMS marketing page layouts (About Us, Career, Contact Us, Our
  Strength, Privacy, Refund, Terms — authored by `sagor_paul`), the Badge screens (mostly
  `kazinayem`), the `server/` Node/Express/MongoDB sample, and all test/CI configuration.
- **Generated / vendored (excluded from claims):** `package-lock.json`, the CKEditor 5 build
  under `public/ckeditor5/`, and binary images.

## Unclear / needs my input

| Commit | Question |
|---|---|
| `03092ca0`, `1b865127` | What did the “aa” commits change in the group/user forms? |
| `00f608bb` | Which route did “fix: comma” repair? |
| `d9995808` | Was “update credentials” a routine QA config swap or a security rotation? |
| `57fe13f7`, `d6611b84` | What changed in `.env` for QA? |
| `64f2187b` | Is this the environment flag used by `GlobalConstants`? |
| `8324f7e9`, `0dafdabe` | Why was `package-lock.json` added and then removed? |
| `f9d9de42` | Which feature required the new packages? |
| `044d517f` | Why was the student/mentor login restriction reverted? |
| `4d9ee07d` | What did the `useRef` validation test prove? |
| `9d04db4d`, `f4bb4993` | Which lesson create/update bug did these fix? |

## Questions that would make this document stronger

1. What was the team size, and what was my official role/title?
2. How many admins used the console, and how many courses/users were processed?
3. Are there numbers for upload failures/retries, video plays, or support-ticket volume?
4. Which commits went through reviewed MRs versus direct pushes?
5. Were the coupon and validation rules defined by product or by me?
6. What release deadlines or audits drove the Feb–Jun 2022 hardening sprints?
7. Which modules did I own end-to-end, and which did I start and hand over?
8. Was the environment configuration in `base_location.json` ever a security concern?
