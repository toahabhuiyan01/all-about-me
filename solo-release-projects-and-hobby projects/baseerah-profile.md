# baseerah — Launch Profile (pre-launch)

## Context

- **Git identities:** Toaha Bhuiyan — `67577253+toahabhuiyan01@users.noreply.github.com` (54 commits), `toahabhuiyan@gmail.com` (26 commits) — same person
- **Project:** Baseerah (remote: `github.com/SynZora/Baseerah`; in-app name "Baseera", package `com.baseera.app`)
- **Type:** LAUNCH (target: Google Play Store)
- **Team:** SOLO — 100% of commits authored by Toaha Bhuiyan
- **Status:** Unfinished / not yet published — no Play Store listing found in the repo; last commit May 8, 2026 (~6.5 months ago)
- **Live URL / store link:** none found

---

## Step 1: Project snapshot

**What it is, in one sentence:** An offline-first Islamic practice tracker for Android — prayer times with Azan alarms, a Quran reader with audio, worship counters, and wellbeing tracking (steps, water, exercise), all stored on the phone.

| | |
|---|---|
| Date range | Jan 23, 2026 – May 8, 2026 |
| Total commits | 80 |
| My commits | 100% (solo; two emails) |
| Current state | Partial, paused — active branches (notification-azan, audio-download, fix-step-tracking) exist; last commit May 8, 2026 |

**Deployment / app-store evidence:**
- **EAS Build** configured (`eas.json`: `development`, `preview` internal APK, `production` AAB) — the correct modern pipeline for Expo apps
- `app.json`: package `com.baseera.app`, `versionName 4.1.2`, new architecture, edge-to-edge Android
- `eas.json` has `submit.production: {}` — **empty**; no Play Store service-account credentials, no fastlane metadata, no store-listing assets anywhere
- **`versionCode` is not set** in the repo (EAS may default it — set it explicitly before submission)
- No `android/` folder in the repo (normal for Expo prebuild; keystore handled by EAS)
- Android permissions declared: `ACTIVITY_RECOGNITION`, `POST_NOTIFICATIONS`, `FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_MEDIA_PLAYBACK`, `SCHEDULE_EXACT_ALARM`

**Maturity signals:**
- Tests: Not found (no test files, no test runner)
- README quality: Poor — untouched `create-expo-app` boilerplate. The real docs (`FEATURES.md`) are **gitignored**, so GitHub visitors see nothing useful; `docs/notifications.md` is excellent (portfolio-grade architecture doc)
- License: Not found
- Error monitoring (Sentry/Firebase Crashlytics): Not found — there's an in-memory ring-buffer logger only
- Analytics: Not found
- Payments: Not found (not needed for current scope)
- Auth: Not applicable — no accounts, everything on-device
- Onboarding: Not found — permissions requested implicitly on mount; no first-run flow
- Scaffolding note: scaffolded with `create-expo-app`/Expo Router; app code is original.

---

## Step 2: What was built

### Workstream 1 — Prayer tracking with daily/weekly summaries
Five daily prayers (plus optional nafl timings for Ramadan) with `prayed`/`jamat`/`qaza` states; timings fetched from `api.aladhan.com` via TanStack Query (7-day cache), GPS via `expo-location` with reverse-geocoded city label. Each day's state auto-saves to AsyncStorage (`prayer_log_yyyy-MM-dd`). A weekly view batch-reads 7 days and renders a progress ring; a tiny event bus refreshes it live when a prayer is toggled.
*Key files:* `hooks/usePrayerData.ts`, `hooks/useWeeklyData.ts`, `components/WeeklyProgress.tsx`
*Decision:* flat date-keyed records in AsyncStorage instead of a database — simple, exportable, and the data set is one record per day.

### Workstream 2 — Azan notifications (the most engineered part)
Local (never push) notifications with a real Azan sound at every prayer time. The scheduler books **DATE triggers 5 days ahead** (~50 notifications, staying under iOS's 64 cap), and only reschedules when a settings-hash changes. It survives reboots by comparing its AsyncStorage record of scheduled dates against the OS queue — an empty OS queue means reboot, triggering a full reschedule. An hourly OS background task refills the buffer while the app is closed. Timings fetches use exponential-backoff retry; a mutex prevents overlapping scheduling; a 10-minute grace window covers just-missed prayers; two MAX-importance Android channels (sound/silent).
*Key files:* `services/notifications.ts`, `tasks/background-fetch.ts`, `context/NotificationContext.tsx`, `docs/notifications.md`
*Decision:* fully local scheduling (documented rationale: works offline, no server, no user data leaving the phone) at the cost of maintaining this buffer logic yourself.

### Workstream 3 — Quran tab
Full 114-surah index with search, Arabic + translation reader, favorites, last-read resume, font/edition selection, per-ayah audio. Base edition ships in the binary; other editions download on demand into app storage. A separate workstream adds **resumable audio downloads** (per-surah state machine: downloading/completed/failed/paused, progress persisted, in-flight downloads downgraded to paused on boot).
*Key files:* `hooks/useQuran.ts`, `services/AudioDownloadService.ts`, `components/PlaybackErrorModal.tsx`
*Decision:* offline-first — bundle the base text, download everything else; relies on free public APIs (Aladhan, alquran.cloud, Islamic CDNs) with their incompleteness acknowledged in `FEATURES.md`.

### Workstream 4 — Ibadah counters
Daily counters for ayats/duas recited (with presets), an infinite zikir/tasbeeh counter with haptics, and a good-deed card with a note; browseable dua collections (Hisn al-Muslim). Same date-keyed AsyncStorage pattern as prayers.
*Key files:* `hooks/useIbadahData.ts`, `app/(tabs)/ibadah.tsx`, `constants/hisn_muslim/`

### Workstream 5 — Wellbeing / step tracking
Daily steps and active calories via a **singleton adapter** over `react-native-google-fit` (Android) and HealthKit (iOS), exercise routines with MET-based calorie math (uses stored weight), water intake, weight, breathing exercises. Gated behind a runtime feature flag (off by default) with an auth-spam guard so Google Fit prompts never nag; `ACTIVITY_RECOGNITION` requested at runtime on Android 10+.
*Key files:* `services/HealthService.ts`, `hooks/useWellbeingData.ts`, `constants/features.ts`
*Decision:* feature-flagged rollout — ship the UI but keep step tracking off until it's verified.

### Workstream 6 — Backup ("sync"), settings, debug tooling
Manual JSON export/import through the system share sheet, with schema validators and a per-key conflict modal (overwrite / keep local / deep-merge). Settings: per-prayer notification prefs, theme, version. Runtime feature-flag sheet and an in-app log viewer fed by intercepting `console.*` into a 100-entry ring buffer, plus a global `ErrorUtils` handler.
*Key files:* `services/DataSyncService.ts`, `components/FeatureFlagSheet.tsx`, `components/LoggerFAB.tsx`, `app/_layout.tsx`

### Architecture overview

```
Expo Router (app/) — tabs: Prayer · Ibadah · Quran · Wellbeing · Settings
        │  Providers: PersistQueryClient → Theme → Date → Notification →
        │             PrayerSettings → BottomSheet → FeatureFlag
        ▼
Hooks layer (usePrayerData · useWeeklyData · useIbadahData · useQuran · useWellbeingData)
        ▼
Services (api client · notifications scheduler · HealthService ·
          AudioDownloadService · DataSyncService · Logger)
   │              │                  │
AsyncStorage   expo-file-system   OS services
(KV logs,      (Quran editions,   (notifications scheduler,
 prefs, coords)  audio files)      background task, Location,
                                   Google Fit / HealthKit)
No backend. Outbound traffic = public read-only APIs only:
  api.aladhan.com (prayer times) · api.alquran.cloud · audio CDNs · geocode
Build/deploy: EAS Build (dev / preview / production AAB)
```

**Attribution:** All work is Toaha Bhuiyan's (solo). Some commit messages say "Changes from Command Code" (AI tool) — see questions.

---

## Step 3: Launch profile

**1. Elevator pitch**
Baseera is an Android app that tracks a Muslim's daily worship — prayer times with a real Azan alarm, Quran reading with audio, and counters for duas and zikr — plus simple wellbeing tracking like steps and water. Everything stays on the phone: no account, no server, works fully offline.

**2. Problem and target user** *(inferred from features and content)*
Target users: practicing Muslims (English-facing content; Bangladeshi developer context suggests possible South Asian audience — inferred) who currently juggle a prayer-time app, a separate Quran app, a paper counter for zikir, and a habit tracker. Inferred from the feature set: the product's pitch is one offline, ad-free companion instead of four apps — prayer, Quran, worship log, and wellbeing in one place.

**3. Core features shipped**
- Prayer times for your location with per-prayer tracking (prayed / in congregation / qaza) and weekly progress
- Azan alarm notification at each prayer time — reliable after reboots and while the app is closed
- Quran reader with search, bookmarks, translations, and per-ayah audio (downloadable for offline)
- Worship counters: duas, ayats, endless zikir tasbeeh, good-deed journal
- Wellbeing: step and calorie tracking, exercise routines, water intake, breathing exercises
- Private backup: export/import all data as a validated JSON file, no account needed

**4. What I personally built**
Everything — sole author. My decisions: local-only data (no backend at all), local notification scheduling with a 5-day buffer instead of push infrastructure, date-keyed AsyncStorage records instead of a database, a health-adapter singleton behind a feature flag, and the backup/conflict-resolution system instead of cloud sync.

**5. Tech stack and architecture**
React Native 0.81 with Expo SDK 54, Expo Router, React 19, TanStack Query (persisted), Zustand + Context for state, AsyncStorage + `expo-file-system` for storage, `expo-notifications` + `expo-background-task` for alarms, `expo-location`, Google Fit/HealthKit adapters, EAS Build. No backend, no third-party services beyond public content APIs. See diagram above.

**6. Hard problems solved**

| Problem | Root cause | My solution | Skill shown |
|---|---|---|---|
| The Azan must ring at the exact prayer time even if the phone rebooted days ago | The OS wipes scheduled notifications on reboot; Expo caps at 64 scheduled notifications | 5-day DATE-trigger buffer + reboot detection (compare my saved schedule vs. the OS queue) + hourly background-task refill + settings-hash to avoid needless reschedules + 10-min grace window | Mobile scheduling reliability |
| A failed timing fetch would silently kill future Azans | Flaky network for `aladhan.com` | Exponential-backoff retry (3 attempts), incremental persistence of each scheduled day, Mecca-coordinates fallback so scheduling never blocks | Resilience design |
| Quran/audio must work with no connection | Data cost and offline use (inferred) | Bundle the base edition, download others to disk, resumable per-surah download state machine that downgrades interrupted downloads to "paused" on boot | Offline-first engineering |
| Steps come from two incompatible platform APIs | Google Fit (Android) vs HealthKit (iOS) | Singleton `HealthService` adapter exposing one interface, behind a feature flag with an `hasAttemptedAuth` guard against permission nagging | Abstraction + staged rollout |
| Backup restore could overwrite newer data | Blind JSON import | Schema validators + per-key conflict modal (overwrite / keep local / deep-merge) | Data integrity |

**7. Launch readiness checklist**

| Item | Evidence | Status |
|---|---|---|
| Auth | N/A — local-first app, no accounts | Not needed |
| Payments | None in repo | Not found |
| Deployment | EAS Build profiles (dev/preview/production) ready | Present |
| Play Store submission | `submit.production: {}` empty; no listing assets; `versionCode` unset | Partial |
| Monitoring | No Sentry/Crashlytics; in-memory logger only | Not found |
| Analytics | None | Not found |
| Landing / store page | None in repo | Not found |
| Legal pages | **No privacy policy anywhere** — required by Play Store (app uses location + health data) | Not found |
| Onboarding | Permissions requested implicitly; no first-run flow or battery-optimization priming | Not found |
| Error handling | Global `ErrorUtils` handler, in-app log viewer, retries, location/storage fallbacks | Present |
| Tests | None | Not found |
| Play-specific risks | `SCHEDULE_EXACT_ALARM` needs a use-case declaration; verify location permissions appear in the generated manifest (`expo-location` not listed in `app.json` plugins) | Partial |

**8. Launch status and traction**
Never launched — no store link, no submission config, no listing assets found in the repo. Version is at 4.1.2 internally. Traction not found, ask me.

**9. What I'd improve or do differently**
- Replace the boilerplate README with a real one, and un-gitignore `FEATURES.md` — right now the repo's first impression is `create-expo-app` defaults.
- Write the privacy policy before anything else — Play Store will require one given location and health-data scopes.
- Set `versionCode` explicitly and fill `submit.production` so a submission can actually run.
- Add crash reporting (Sentry) — the current logger dies with the app, so you'd never know what happened on a user's phone.
- Ship an onboarding screen: prime location + notification + battery-optimization permissions before the app asks for them (the guidance already exists in `docs/notifications.md` — surface it in-app).
- Add tests for the notification scheduler — it's the most complex logic and the feature users will notice failing.
- Clean up loose ends: stray `untitled-project/` folder with an empty `.git`, the backup file still named `takiyah_backup.json`, leftover debug reasoning in `usePrayerData.ts`.

**10. Evidence**
- Key commits: `0db932b` (init, Jan 23, 2026), `30de90a` (prayer tracking + Quran tab), `cbea736` (last: "improve Android notification reliability with exact alarms, reboot recovery, and a 5-day scheduling cap", May 8, 2026)
- Key files: `services/notifications.ts`, `hooks/usePrayerData.ts`, `docs/notifications.md`, `services/DataSyncService.ts`, `services/HealthService.ts`, `app.json`
- Store link: none

---

## Step 4: Tech & problems summary

| Tech | How I used it | Depth | Where |
|---|---|---|---|
| TypeScript | Entire app | Heavy | Everywhere |
| React Native 0.81 + Expo SDK 54 | App framework, prebuild, EAS | Heavy | whole repo |
| Expo Router | File-based navigation (tabs, stack) | Regular | `app/` |
| expo-notifications + background tasks | Local Azan scheduling engine | Heavy | `services/notifications.ts` |
| TanStack Query (persisted) | Prayer timings + cache | Regular | `hooks/` |
| AsyncStorage | All user data (date-keyed records) | Heavy | hooks/services |
| expo-file-system | Quran editions + audio downloads | Regular | `services/AudioDownloadService.ts` |
| Google Fit / HealthKit adapters | Steps and calories | Regular | `services/HealthService.ts` |
| expo-location + reverse geocoding | Prayer-time location with fallback ladder | Regular | `hooks/usePrayerData.ts` |
| Zustand + React Context | In-app state, feature flags | Regular | `context/`, `stores/` |
| EAS Build | Internal APK + production AAB profiles | Light | `eas.json` |
| Public APIs (Aladhan, alquran.cloud) | Prayer times, Quran content | Light | `services/api.ts` |

**Skills demonstrated beyond code (with evidence):**
- **Reliability engineering:** reboot recovery, retry/backoff, and background refill for notifications — documented with rationale and a debugging playbook in `docs/notifications.md`.
- **Privacy-first product judgment:** no backend, no accounts, data export in the user's hands — a real positioning choice visible in the code.
- **Staged rollout discipline:** feature flags off by default, debug console kept out of the way, per-permission gating against nagging.
- **Data-safety UX:** the backup conflict modal (overwrite/keep/merge) shows care for user trust.

---

## Step 5: Honesty and safety

**Security scan:** No committed secrets. `.env` is gitignored and holds only `EXPO_PUBLIC_GOOGLE_CLIENT_ID` (public by design). No keystores in the repo (correct — EAS manages signing). No rotation needed.

**Licensing / ownership flags:**
- No LICENSE file.
- Quran translations/editions and the Hisn al-Muslim content come from third-party sources — confirm each edition's license permits redistribution before publishing.
- Free public APIs (Aladhan, alquran.cloud, Islamic CDN) — check their terms and rate limits before a Play Store launch; there's no fallback if they change.
- `FEATURES.md` says "Data Sync across devices", but the feature is manual file export/import — fix that wording before showing it to anyone.

**Unclear / needs my input:** Is "Baseera" the final product name? Any plans to localize (Arabic/Bangla UI)?

**Questions that would make the write-up stronger:**
1. What's the Play Store timeline, and is anything blocking it?
2. Any testers or closed-track users so far? (Traction not found in repo.)
3. Why did development pause after May 2026?
4. Do you plan to monetize (paid app, donations, ads), or is it free?
5. Is "Changes from Command Code" AI-assisted work I should account for when describing what you built?
6. Target audience — global English, or a specific market like Bangladesh?
