# Document 1 — Feature Stories

I worked on the admin back office for an online course platform from April 2021 to June 2022.
I authored **529 non-merge commits** — about **two-thirds of the repo's non-merge history** — across **257 files**.
My deepest work was course authoring/moderation, user administration, RBAC, catalog screens, and the shared API, validation, and media layer.

> Source: git history authored by Toaha Bhuiyan under 6 name/email aliases.
> 199 merge commits, lockfile churn, the vendored CKEditor build, and binary images are excluded.
> No MR numbers are claimed: the GitLab remote has no MR metadata in this clone.

## Scope at a glance

| Phase | Window | What I did |
|---|---|---|
| Foundation | Apr–May 2021 | Auth pages, user admin, RBAC, catalog CRUD, API config. 156 commits in May alone. |
| Course authoring | Jun–Aug 2021 | Course create/search, chapter/lesson builder, uploads, preview player. |
| Admin & access | Sep–Dec 2021 | Blocking/approval, soft delete, payment gateways, cropper, error boundary, router guards, token refresh. |
| Hardening & CMS | Feb–Jun 2022 | Formik migration, validation, publish workflow, HLS fixes, CMS pages, double-submit guards. |

---

## 1. Course content builder  ·  New feature  ·  Jun 2021 – Jun 2022

- **One-liner:** The screen where an admin builds a course chapter by chapter: lessons, uploads, quizzes, assignments, viva, notes, and Q&A.
- **Problem:** The platform had no authoring UI. Long uploads failed with no recovery, and deletes left stale durations and lesson counts.
- **What I did:**
  - Built chapter/lesson CRUD with type-specific fields, duration tracking, validation, and duration/lesson-count repair after deletes.
  - Added upload progress, delete, and **retry**, plus file-type/size checks and safe filenames.
  - Added quiz/final-exam creation and blocked final tests when a course has no lessons.
- **Outcome:** Admins could build a full course in the browser; failed uploads could be retried. *Impact not found, ask me.*
- **Evidence:** `12d307bd`, `cfaa9c91`, `e876b430`, `932996e4`, `4e63100b`, `6d22287e`; `course-content.jsx` (~3.9k lines).

## 2. Course creation and search  ·  New feature  ·  Jun 2021 – Jun 2022

- **One-liner:** Create, validate, and find courses in the admin catalog.
- **Problem:** There was no way to create a course, pick an instructor or categories, or search the catalog with filters.
- **What I did:**
  - Built the create/update form: name, auto-generated slug, async instructor picker (search starts at 3 characters), max-3 category multi-select, rich text.
  - Migrated the form to Formik; added rules for whitespace, slug characters, casing, negative prices, and duplicate submits.
  - Built paginated search with sort/filter params and admin/client status columns.
- **Outcome:** Admins could create and locate courses without engineering help. *Impact not found, ask me.*
- **Evidence:** `0731953b`, `d7d22025`, `3409d231`, `60d405c5`, `b60541a4`, `7ea9b835`; `AdminCreateCourse.jsx`, `SearchCourse.jsx`.

## 3. User administration  ·  New feature  ·  May 2021 – Jun 2022

- **One-liner:** The console where admins find users, create admin users, block/unblock roles, and approve instructors.
- **Problem:** Admins had no user console; block and delete actions had no reason or audit trail, and double-clicks created duplicate calls and rows.
- **What I did:**
  - Built paginated, filterable, sortable user search with user details, admin-created users, and soft delete.
  - Added separate student/instructor block/unblock with a **20-character reason**, and instructor approve/disapprove with a reason.
  - Fixed duplicate submissions by moving the validation guard to `useRef` and deferring submit until validation ran.
- **Outcome:** Moderation became traceable; duplicate requests stopped. *Impact not found, ask me.*
- **Evidence:** `f1ee52d2`, `dd34b44d`, `767f367e`, `6203e12e`, `422fc3a2`, `992bdf6b`, `608c7c59`, `0bab0fd5`, `7e6909a8`; `SearchUser.js`.

## 4. Publish and moderation workflow  ·  New feature  ·  May – Jun 2022

- **One-liner:** The draft → pending review → published/unpublished state machine, shown consistently across every course tab.
- **Problem:** The publish button and course overview showed different statuses after publishing. Editing was still possible during review.
- **What I did:**
  - Implemented publish/unpublish actions and synced buttons to the course's `admin_status`.
  - Optimistically updated the shared `courseDetails.admin_status` and passed the setter into the publish panel, so all tabs re-rendered immediately.
  - Disabled edit/delete during pending review and hid deleted chapters from preview.
- **Outcome:** One consistent status across tabs; fewer stale-UI reports. *Impact not found, ask me.*
- **Evidence:** `c359c91a`, `d2612e76`, `8c1b4fd6`, `75921ac8`, `16eb2962`, `ca2addae`, `1f6891a4`.

## 5. Course preview and HLS streaming  ·  New feature  ·  Aug 2021 – May 2022

- **One-liner:** The course preview page and a custom HLS player with resolution switching.
- **Problem:** HLS streams needed to play, change resolution without losing position, and work for drafts/public previews without exposing the asset.
- **What I did:**
  - Built `HLSSource`: attach media, autoplay on manifest parse, rewrite `_720p_`/`_540p_`/`_270p_`, and restore `currentTime` after switching.
  - Recreated the player on source change and added a default Auto resolution.
  - Added a cookie/permission step, YouTube iframe support, and an invalid-course-ID guard.
- **Outcome:** Preview worked across resolutions and draft/public states. *Impact not found, ask me.*
- **Evidence:** `33e16f89`, `4de520b0`, `d1524ba`, `03c8064d`, `f3d1a314`, `146767ee`, `d8bd78d9`; `HLSSource.js`, `ReactPlayerUpdate.js`.

## 6. Sign-in, first-login password change, and session handling  ·  New feature  ·  Apr – Nov 2021; May 2022

- **One-liner:** Token-based admin login, forced first-login password change, reset, and refresh.
- **Problem:** Sessions expired mid-use. The first-login page blanked on refresh because the challenge payload lived in `history.state`, which is lost on reload.
- **What I did:**
  - Created one axios instance: inject the Bearer token, refresh and replay on `401`, and log out only on real `TOKEN_EXPIRED`.
  - Moved the first-login challenge to the query string; added forgot/reset password with a resend timer.
  - Added route guards on `myData.sessionToken` and an error boundary.
- **Outcome:** Sessions survive token expiry; force-password links survive refresh. *Impact not found, ask me.*
- **Evidence:** `1b7a6413`, `13b5bc21`, `7f5c000b`, `722dadef`, `2d1b3270`, `028d301e`, `c55c841d`; `AxiosInstance.js`, `Login.js`, `ChangeAdminAdd.js`.

## 7. Role-based access control  ·  New feature  ·  Apr – May 2021

- **One-liner:** Admin screens that define modules and map a module to a Cognito group with per-action permissions.
- **Problem:** Roles were hard-coded in the UI. There was no way to express “this role may add but not delete” without a code change.
- **What I did:**
  - Built module CRUD: name, add/update/delete/list API URLs, and status.
  - Built the access screen: module → Cognito group → per-action booleans.
  - Added Cognito group management and fed group/module lists dynamically into the access form.
- **Outcome:** Permissions became data instead of code. *Impact not found, ask me.*
- **Evidence:** `6e35a35e`, `b4d16205`, `f28c369f`, `c237ec9e`, `5e0270ef`, `0c0ab7f6`; `src/views/api/module/`, `src/views/api/accessManagement/`, `src/views/api/cognito_group/`.

## 8. Catalog and configuration modules  ·  New feature  ·  Apr 2021 – Jun 2022

- **One-liner:** A consistent list + create/edit pattern for every business entity the platform configures.
- **Problem:** Each new entity needed an admin screen, and every screen was being built ad hoc with different table, pagination, and feedback behaviour.
- **What I did:**
  - Standardized the list page (`CDataTable` + pagination + toastify) and create/edit form pattern.
  - Shipped Category, Tag, Currency, Coupon, FAQ, Email templates, News, Payment gateways, and Subscribers.
  - Added module-specific rules: parent/child categories, currency formatting, coupon applicability, FAQ ordering, sandbox vs production gateway URLs.
- **Outcome:** Consistent admin UX and faster module delivery. *Impact not found, ask me.*
- **Evidence:** `85c2490a`, `dedb65ae`, `83bee3d4`, `86460121`, `101a570b`, `a974ce1a`, `339d093f`; `src/views/api/*`.

## 9. Media pipeline: cropping, filenames, validation  ·  Improvement  ·  Sep 2021 – Jun 2022

- **One-liner:** Reusable image cropping plus the file and URL rules that keep uploads and streams working.
- **Problem:** Uploaded images had wrong dimensions; filenames containing `#` truncated S3/CloudFront URLs; file validation was inconsistent.
- **What I did:**
  - Built a reusable `react-easy-crop` cropper with aspect ratio, resolution, zoom, canvas export, and timestamped filenames.
  - Replaced `#` with `___` in upload paths and `encodeURI` on stream URLs.
  - Added shared type/size/whitespace/special-character validation across courses, notes, news, and preview video.
- **Outcome:** Fewer broken images and URLs; uploads match required dimensions. *Impact not found, ask me.*
- **Evidence:** `3ad8d39b`, `69f66837`, `10006a0c`, `280e9684`, `1055882a`, `1ba700db`, `340bd06f`; `src/reuseable-components/cropper/`, `upload-cover.jsx`.

## 10. Shared UI and developer experience  ·  Refactor  ·  May 2021 – May 2022

- **One-liner:** Reusable building blocks that removed repeated pagination, confirmation, loading, and formatting code from every module.
- **Problem:** Each screen reimplemented pagination, confirm modals, loaders, and date/duration helpers, with slightly different behaviour.
- **What I did:**
  - Built `CustomPagination` + logic, `ConfirmModal`/`DoubleConfirmation`, `NavTab`, `CustomPageLoader`, `CommonFunctions`, `FormValidators`, and a `FlagProvider`.
  - Vendored the CKEditor 5 build into `public/` and wired editor state into form validation.
  - Added branch/environment-based feature flags for nav visibility.
- **Outcome:** Less duplicated code and more consistent behaviour across modules. *Impact not found, ask me.*
- **Evidence:** `b81c660b`, `02450b27`, `3ab5c35c`, `7d31ea10`, `c7a61463`, `fade2666`, `50dada28`.

## 11. CMS pages  ·  New feature  ·  Mar – May 2022

- **One-liner:** The page-management layer for the public CMS, plus the landing-page editor.
- **Problem:** Marketing pages were static, so every copy change needed an engineer and a deploy.
- **What I did:**
  - Added a page list with add/edit modal, content-type field, and local-storage staging before publish.
  - Built the landing page and gave sections stable IDs for in-place editing.
  - Added a confirmation modal and draft-vs-published handling.
- **Outcome:** Editors could stage and publish page content from admin. *Impact not found, ask me.*
- **Evidence:** `cbf93396`, `4e3e16fc`, `91dadd6f`, `ce814315`; `pageManagement/`, `pages/landing-page/`.
- **Note:** The individual marketing page layouts were authored by teammate `sagor_paul`; later CMS work was extended by `marufsll`. My commits cover page management and the landing page.

## 12. Validation hardening and bug-fix sprint  ·  Bug fix  ·  Sep 2021 – Jun 2022

- **One-liner:** A sweep of validation and state bugs found in QA across course, coupon, user, and upload flows.
- **Problem:** Forms accepted unnormalized names, fractional or zero coupon values, and duplicate submits; destructive buttons stayed active during loading.
- **What I did:**
  - Added integer, positive, and max-digit coupon rules; reordered checks so “required” does not mask other errors.
  - Trimmed chapter/lesson names, collapsed repeated course-name spaces, stripped garbage from filenames, and encoded special characters in stream URLs.
  - Replaced stale state guards with `useRef`, updated publish status optimistically, and disabled list actions while loading.
- **Outcome:** Fewer invalid records and duplicate actions reaching the API. *Impact not found, ask me.*
- **Evidence:** `b8703d02`, `3ae1a6ed`, `79604a21`, `08b90943`, `2a9c8787`, `340bd06f`, `e15508ef`, `0e6b26bc`, `2f500846`.

---

## Unclear / needs my input

I did not guess at these commits.

| Commit | What I can see | Question |
|---|---|---|
| `03092ca0`, `1b865127` | Small edits to group/user forms, message “aa” | What did these change, and why no message? |
| `00f608bb` | One-line change to `routes.js`, message “fix: comma” | Which route broke, and how? |
| `d9995808` | Environment values in `base_location.json` changed, message “update credentials” | Was this a planned QA rotation or a security fix? |
| `57fe13f7`, `d6611b84` | `.env` changes, messages “qa updated” / “qa added” | Which environment values moved, and why? |
| `64f2187b` | Message “present env change” | Is this the feature-flag environment used in `GlobalConstants`? |
| `8324f7e9`, `0dafdabe` | `package-lock.json` add/remove | Why was the lockfile regenerated in both directions? |
| `f9d9de42` | Message “install packages” | Which feature needed the new packages? |
| `044d517f` | Reverts `25fc3b42` “login restriction for student and mentor” | Why was the restriction reverted? |
| `4d9ee07d` | Message “tested useref on validation” | What did the test prove, and was it kept? |
| `9d04db4d`, `f4bb4993` | “fix bug on lesson create update” | Which user-visible bug was this? |

## What I did not own

- The vendored CKEditor 5 build under `public/ckeditor5/` is generated/vendored, not authored by me.
- `package-lock.json` changes are dependency noise.
- The `server/` Node/Express/MongoDB sample has **0 commits** from me.
- I authored **0 commits** touching test files or CI configuration.
- The individual CMS marketing page layouts (About Us, Career, Contact Us, Our Strength, Privacy,
  Refund, Terms) were authored by `sagor_paul`. My CMS commits cover page management and the
  landing-page editor.
- The Badge screens are mostly `kazinayem`'s work; my commits there are minor fixes.
- Some modules I started (RBAC, catalog screens) were later redesigned or extended by teammates.
  The commits listed are mine, but I do not claim the final state of every shared file.
- `course-content.jsx`, `AdminCourseDetails.jsx`, `SearchUser.js`, `_nav.js`, and `routes.js` are
  shared files. I made many commits to them, but I do not claim every line.

## Questions that would make these stories stronger

1. How many admins used each workflow, and at what volume (courses, users, tickets)?
2. Are there before/after numbers for duplicate submissions, failed uploads, or stale statuses?
3. Which features shipped against a hard deadline, audit, or release?
4. What was my official role/title, and how large was the team?
5. Which stories were solo work, and which were paired with `sagor_paul`, `kazinayem`, or `marufsll`?
6. Did the coupon and validation rules come from product, or did I define them?
