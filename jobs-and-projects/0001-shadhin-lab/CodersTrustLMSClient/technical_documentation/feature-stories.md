# Feature Stories — Toaha Bhuiyan

**Repository:** `skill_movers_client` — CodersTrust / Skill Movers LMS front end
**Period:** 17 Jun 2021 → 23 Jun 2022
**Scale:** 935 non-merge commits (1,347 including merges); 40,258 insertions / 20,653 deletions across 270 files (264 of them under `src/`)
**Git identities:** `toahabhuiyan01 <toahabhuiyan@gmail.com>`, `toaha.bhuiyan <toahabhuiyan@gmail.com>`, `toaha.bhuiyan <toaha.bhuiyan@shadhinlab.com>`, `Toaha Bhuiyan <toaha.bhuiyan@shadhinlab.com>`, `toaha bhuiyan <toaha.bhuiyan@shadhinlab.com>`, `Shadhin <toaha.bhuiyan@shadhinlab.com>`

## My contribution in three lines

1. I was one of the core front-end developers on a React learning-management system used by students, instructors, and admins.
2. I built the course authoring and lesson-delivery flows, the protected video player with progress tracking, and large parts of the instructor dashboard and assessments.
3. I also split the app into nested layouts with centralised routing, so new pages could be added without editing one giant route file.

> Impact numbers are not stored in the repo. Where I could not verify a metric, the story says **"Impact not found, ask me"** instead of guessing.
> PR/MR numbers are not available offline — this GitLab repo has no local merge-request metadata.

---

### Course curriculum builder  ·  New feature  ·  Jun 2021 – Jun 2022

- **One-liner:** Instructors build a complete course — chapters, lessons, videos, quizzes, files, and notes — on one screen.
- **Problem:** Each content type had its own page and API. Instructors needed developer help to assemble a course, and deleting content left course totals out of date.
- **What I did:** Built `CourseCommonContent` with type-specific forms. Added add/rename/reorder/edit/delete for chapters and lessons. Recalculated lesson counts and duration after every change. Guarded destructive actions with a reusable confirmation modal.
- **Outcome:** Impact not found, ask me.
- **Evidence:** 233 commits on `src/components/courseCommonContent/CourseCommonContent.jsx` (most of any contributor); `fda723c2`, `f4662e0b`; `src/components/courseCommonContent`, `courseCommonNotes`.

---

### Protected adaptive video player  ·  New feature  ·  May – Jun 2022

- **One-liner:** A custom in-app player for private lesson videos, with quality switching and automatic error recovery.
- **Problem:** Lesson videos had to stay private, so the CDN required authenticated requests. Changing quality restarted playback from zero, and network errors killed the player.
- **What I did:** Wrote an `HLSSource` around `hls.js` that sends credentials on every segment request. Switched quality by swapping the `_720p_`/`_540p_`/`_360p_`/`_270p_`/`_Auto_` manifest token, then restored `currentTime`. Handled fatal errors with `startLoad()` and `recoverMediaError()`.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `9262080e`, `07b9c21a`, `c6cd341e`, `980500d1`; `src/components/videoComponent/HLSSource.js` (22 commits by me), `ReactPlayerUpdate.js` (43 commits by me).

---

### Lesson completion and progress tracking  ·  New feature  ·  May – Jun 2022

- **One-liner:** Marks a lesson complete only when it is genuinely finished, and keeps the "where am I?" number accurate.
- **Problem:** Switching lessons could mark the wrong lesson complete (a stale-closure bug). Video completion rules were also being applied to quizzes, assignments, and viva.
- **What I did:** Added a lesson-change tracker plus a ref so completion is attributed to the current lesson. Fired completion at ≥95% watched and advanced at 100%. Branched completion by `lesson_type` so non-video content completes on pass/review. Destroyed and rebuilt the player on lesson change.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `b10e4236`, `a1d6bc82`, `03da150e`, `6b54581f`, `ff544a93`, `fdd21fd6`.

---

### Learning page and course player  ·  New feature  ·  Jun 2021 – Jun 2022

- **One-liner:** The page where an enrolled student watches lessons, moves through the curriculum, and continues where they left off.
- **Problem:** Students needed locked/unlocked lessons, chapter navigation, and a reliable "continue" path without skipping required content.
- **What I did:** Co-led `CourseDetailsTutorialDetails` (72 commits, against 53 from the next contributor). Wired curriculum navigation, next-lesson gating, and the player into one page. Added validation so the next lesson only unlocks when the current one is complete.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `1ad364af`, `fdd21fd6`; `src/app/course-details-tutorial-details`.

---

### Course update and validation  ·  Improvement  ·  Feb – Jun 2022

- **One-liner:** A safe edit flow for already-published courses.
- **Problem:** Long course forms accepted invalid data. Editing a published course could silently change its publish state.
- **What I did:** Worked mainly in `CourseUpdate.jsx` (98 commits). Added Formik field validation for required fields, price, tags, summary length, and duplicate spaces. Preserved publish state across edits and surfaced server-side validation messages.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `c9d89a5e`, `9cd8eb91`, `413b7441`; `src/app/course-create/CourseUpdate.jsx`.

---

### Instructor course dashboard  ·  New feature  ·  2021 – 2022

- **One-liner:** One place for an instructor to see their courses, enrolled students, and earnings.
- **Problem:** Instructors had no view of who was enrolled, how far each student had progressed, or how a course was performing.
- **What I did:** Led `MentorCourses` (90 commits, against 36 from the next contributor). Built the enrolled-student list with progress, marks, and certificate status. Added course revenue cards and "more courses" navigation. Moved the list into the app folder and switched it to `useParams`.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `e9e0e6d1`, `15604c8b`, `dca6e542`; `src/app/mentor-courses`, `src/components/course-wise-student-list`.

---

### Assessments: MCQ, assignments, and viva  ·  New feature  ·  Sep 2021 – Jun 2022

- **One-liner:** Instructors create assessments; students take them and unlock the next lesson only after passing.
- **Problem:** Quizzes, file assignments, and live viva each had different rules, and students could navigate away mid-exam or skip a required assessment.
- **What I did:** Built quiz create/edit and the student attempt flow. Added `beforeunload` warnings during an exam or assignment. Added retake flows and the completion call when a reviewer approves a viva or assignment.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `a8b5b459`, `c308296a`, `12ddc841`, `fc481072`; `src/components/allQuestion`, `assignmentDetails`, `vivaDetails`.

---

### Certificates  ·  New feature  ·  Dec 2021 – Jun 2022

- **One-liner:** Issue, preview, download, and share a course-completion certificate.
- **Problem:** Certificates were needed on the student side, instructor side, and a public page, without three separate implementations.
- **What I did:** Built certificate issuance and display (`7538422a`), then made the component reusable with a public share URL (`c84cc3b6`). Added instructor preview and dynamic data population (`db38a1b8`).
- **Outcome:** Impact not found, ask me.
- **Evidence:** `7538422a`, `c84cc3b6`, `db38a1b8`; `src/components/certificate/Certificate.js`, `viewCertificateModal`, `src/app/certificatePublicPage`.
- **Shared file:** The first visual design of the certificate was added by a teammate (`c11f939d`, kazinayem). I built the issuance, reuse, public page, and preview on top of it.

---

### Course discovery: search, filters, and pagination  ·  Improvement  ·  2021 – 2022

- **One-liner:** Learners find courses by name, filter and sort, then page through results without losing their place.
- **Problem:** Search fired on almost-empty input, filters were lost on reload, and long lists had no usable pagination.
- **What I did:** Co-led `CourseListPage` (62 commits). Added a three-character minimum before searching (`ffe3e23d`), URL-synced filters and sorting, trim/space handling, and reusable numbered pagination with load-more (`2874b44a`, `6458e8f2`). Fixed duplicate requests on page change.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `ffe3e23d`, `2874b44a`, `6458e8f2`, `d1d67efe`; `src/app/course-list-page/CourseListPage.jsx`, `src/components/paginationList`.

---

### Layout and routing refactor  ·  Refactor  ·  Jan – Feb 2022

- **One-liner:** Split one giant route file into nested layouts so each kind of page owns its own shell.
- **Problem:** Every page shared one routing file and one layout. Auth pages, the cart, and course pages all carried each other's chrome, and adding a page meant editing shared routing code.
- **What I did:** Created `AuthLayout`, `CartLayout`, `CourseLayout`, `CommonLayout`, `DefaultLayout`, and `NoLayout`, each with its own content and routes. Added a central path registry and a route controller that redirects logged-out users to login and returns them afterwards.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `02bc578c` (4,856 lines), `f65bb2bb` (5,053), `9f149416` (4,915), `e76f70a4`; `src/routes/TheContainerLayouts`, `src/routes/path.js`. January 2022 alone was 10,973 insertions / 7,863 deletions.
- **Shared area:** I wrote the initial layout split and router controller, but the layouts folder is shared (10 commits each with two teammates).

---

### Cart and checkout hardening  ·  Improvement  ·  Apr – Jun 2022

- **One-liner:** Keep the cart total correct and stop users paying for the wrong basket.
- **Problem:** The cart could be edited while checkout was in flight, and the coupon box broke on mobile.
- **What I did:** Added the order summary (`d8ad2929`), disabled payment while the page was loading or a course was being removed (`9d55b1fd`, `4a1d06ae`), and fixed the coupon layout on mobile (`e97b5b09`). Added cancel-payment handling (`b6d72432`) and empty-cart recommendations.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `d8ad2929`, `9d55b1fd`, `4a1d06ae`, `e97b5b09`, `b6d72432`; `src/app/cart`.
- **Shared file:** `MyCart.js` is a heavily shared file (32 of roughly 120 commits are mine). The coupon error-code mapping was written by a teammate (`555accc0`, kazinayem), not me.

---

### Media upload pipeline  ·  New feature  ·  Nov 2021 – Feb 2022

- **One-liner:** Crop, shrink, and validate an image before it is uploaded.
- **Problem:** Large images slowed pages and uploads failed with unhelpful errors.
- **What I did:** Built the reusable upload component (32 commits, against 4 from the next contributor). Added cropping, resize/compress before upload, file-type and size checks, and file-name length validation.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `eaed9b1c`, `bebc8916`; `src/components/fileUpload`, `src/components/cropper`.

---

### Live class lifecycle (AWS Chime)  ·  Improvement  ·  Oct – Dec 2021

- **One-liner:** Make joining, leaving, and ending a live class hard to do by accident.
- **Problem:** A page reload dropped users out of class, and any user could end a meeting.
- **What I did:** Added a reload/leave warning, restored meeting setup on reload (`aea21f9c`, `7d2e443a`), added a leave button for instructors (`5495e7ed`), safe leave-on-back (`96bc2d09`), and end-meeting authorization (`9c57d5b7`).
- **Outcome:** Impact not found, ask me.
- **Evidence:** the five hashes above; `src/app/chime-live-meeting`.
- **Shared area:** The Chime SDK integration itself is vendored/team code. My commits are the lifecycle fixes listed here.

---

### Language switcher  ·  New feature  ·  Feb 2022

- **One-liner:** A header dropdown that changes the app language and remembers the choice.
- **Problem:** The app shipped with translation files but no way to switch language.
- **What I did:** Added the header dropdown, the Redux language slice, persistence of the choice, and the plumbing that feeds it into requests (`ce6029f6`).
- **Outcome:** Impact not found, ask me.
- **Evidence:** `ce6029f6`; `src/components/header/Header.js`, `src/localizations`.
- **Shared area:** The Japanese translation content was written by a teammate (Bokhtyer Abid). I did the switching mechanism, not the translations.

---

### Shared components and loading states  ·  Improvement  ·  2021 – 2022

- **One-liner:** Reusable pieces that stopped the same UI being rebuilt on every page.
- **Problem:** Modals, pagination, loaders, and confirmations were duplicated, and some pages showed an infinite spinner.
- **What I did:** Extracted reusable pagination, modal, tooltip, tabs, read-more, progress bar, and confirmation components. Added route-level lazy loading (`57567a72`, `e4e5f65e`) and tied loaders to the completion of all dependent requests.
- **Outcome:** Impact not found, ask me.
- **Evidence:** `57567a72`, `e4e5f65e`, `6458e8f2`; `src/components/{paginationList,doubleConfirmation,modal,toolTip,Tabs,readMore,progressbar,customPageLoader}`.

---

## Unclear / needs my input

These commits have messages too vague to classify honestly. Each needs a one-line answer from me.

| Commit | Date | Message | Question |
|---|---|---|---|
| `f69762fd` | 2022-05-18 | approach 5 | What was "approach 5" trying to solve — player, streaming, or config? |
| `037fb41d` | 2022-05-17 | approach 4 | Same as above; was this abandoned? |
| `2716b30a` | 2022-05-17 | change 1 | Which feature does this belong to? |
| `0f222835` | 2022-05-17 | snap remove | Why was `react-snap` removed — build time, broken pre-render, or a decision by someone else? |
| `bed6a4fa` | 2022-05-17 | issue solve | Which QA issue? |
| `dfe729c6` | 2022-05-11 | player update | Cosmetic or behavioural change to the player? |
| `6b225a51` | 2022-04-14 | lesson count | Fix for the count shown in the curriculum, or the API? |
| `66602217` | 2022-04-07 | cart data add | Which cart field did this add? |
| `7494a2c2` | 2022-04-07 | change env | Was this a local-only config change? |
| `31cc1435`, `7b7fd2f1` | 2022-03-22 | encode URI / encode Uri | Which URL was breaking on special characters? |
| `487765e1` | 2022-03-22 | 401 redirect | Confirm this is the token-expiry logout behaviour. |
| `055a18ba` | 2022-03-09 | home role | Role-based content on the landing page? |
| `0eb70549` | 2022-05-18 | base_location | Environment/base-URL config — safe to report as DevOps/config work? |
