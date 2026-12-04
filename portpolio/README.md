# Portfolio — Toaha Bhuiyan

A fast, SEO-optimized, single-page portfolio with individual project case-study pages.
Built with **Next.js 16 (App Router) + Tailwind CSS 4 + TypeScript**, fully static where it matters, dark/light mode, and structured data for search engines.

All copy and data live in two JSON files — you never touch a component to update content.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (static generation + sitemap/robots/OG images)
npm run start      # serve the production build
npm run lint       # ESLint
```

## Folder structure

```
portpolio/
├── content/
│   ├── profile.json          # You: bio, experience, skills, education, links
│   ├── experience-cases.json # Per-role case studies (problems, features, impact)
│   └── projects.json         # Every project (cards + case studies are generated from this)
├── app/
│   ├── layout.tsx            # Metadata, theme script, header/footer, skip link
│   ├── page.tsx              # Single-page site (hero → contact) + Person JSON-LD
│   ├── globals.css           # Theme tokens, one accent color, reveal animation
│   ├── projects/[slug]/page.tsx   # Project case studies (generateStaticParams)
│   ├── experience/[slug]/page.tsx # Work-experience case studies
│   ├── api/contact/route.ts  # Contact form endpoint (spam-protected)
│   ├── opengraph-image.tsx   # Generated social cards (home)
│   ├── projects/[slug]/opengraph-image.tsx  # Generated social cards (per project)
│   ├── sitemap.ts            # Auto-generated sitemap.xml
│   ├── robots.ts             # Auto-generated robots.txt
│   └── icon.svg              # Favicon (edit the "TB" monogram)
├── components/               # Hero, About, Experience, Projects, Skills, Contact, …
├── lib/
│   ├── content.ts            # Typed loaders + siteUrl() helper
│   └── types.ts              # Profile / Project types
└── public/
    ├── resume.pdf            # Download button target (generated — see ../resume/)
    └── projects/*.svg        # Project previews (placeholders — replace with screenshots)
```

## Editing content

### You (`content/profile.json`)

Name, title, location, pitch, about paragraphs, experience entries, education,
certifications, skill groups, and links.
Each experience entry: `company`, `role`, `location`, `dates`, `slug`, `bullets[]`.

### Experience case studies (`content/experience-cases.json`)

Every timeline entry links to a case-study page at `/experience/<slug>` — the
`slug` must match the `slug` of an entry in `profile.json`. Each case study is
the all-in-one story for that role:

```jsonc
{
  "slug": "essex-studios-full-stack-developer",
  "seoDescription": "…",            // meta description + social card text
  "overview": "…",                  // 2–3 sentence scope summary
  "outcomes": ["…", "…"],           // headline stat cards under the header
  "problemsSolved": [               // The issue → What I did → Impact
    { "title": "…", "issue": "…", "approach": "…", "impact": "…" }
  ],
  "shipped": [                      // "Features shipped", grouped by product
    { "product": "…", "summary": "…", "items": ["…"] }
  ],
  "projects": [                     // "Projects delivered"
    { "name": "…", "description": "…", "repo": "https://…" }
  ],
  "improvements": ["…"],            // architecture / process / quality wins
  "tech": ["…"]
}
```

The home-page timeline automatically shows each role's `shipped` groups as
chips plus the case-study link — no component edits needed.

### Projects (`content/projects.json`)

Adding a project = adding one JSON object. It automatically appears on the home
page (featured or compact grid) and gets its own page at `/projects/<slug>`:

```jsonc
{
  "slug": "my-project",            // URL: /projects/my-project
  "title": "My Project — Subtitle",
  "shortTitle": "My Project",
  "type": "launch",                // "launch" | "hobby"
  "status": "live",                // "live" | "pre-launch" | "unfinished"
  "featured": true,                // true = big card, false = compact grid
  "dateRange": "Jan 2025 – Mar 2025",
  "oneLiner": "One sentence a skimming recruiter reads.",
  "problem": "…",                  // case study: The problem
  "approach": ["…", "…"],          // case study: What I built (bullet list)
  "architecture": "…",             // case study: Architecture paragraph
  "challenge": "…",                // case study: The hardest part
  "outcome": "…",                  // case study: Outcome (metrics welcome)
  "techStack": ["TypeScript", "…"],// shows as badges (+N overflow)
  "links": { "live": "https://…", "repo": "https://github.com/…" },
  "image": "/projects/my-project.svg",
  "seoDescription": "…"            // meta description + social card text
}
```

Screenshots: drop a **1280×720 WebP** in `public/projects/` and point `image`
at it (e.g. `"/projects/my-project.webp"`). The SVGs in there are placeholders.

## Environment variables

Copy `.env.example` to `.env.local` for local development:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, OG URLs — **required in production** |
| `RESEND_API_KEY` | Enables real contact-form delivery (via [Resend](https://resend.com)) |
| `CONTACT_TO_EMAIL` | Inbox that receives form messages (defaults to profile email) |
| `CONTACT_FROM_EMAIL` | Verified sender (needs a verified domain in Resend) |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Enables Plausible analytics (omit = no analytics) |

Without `RESEND_API_KEY` the form still validates, rate-limits, and answers —
it just reports "not configured" in production instead of pretending to send.
Swap Resend for Formspree or your own endpoint by editing the fetch in
`app/api/contact/route.ts`.

Spam protection is built in: hidden honeypot field, time trap (submits faster
than 3s after page load are dropped silently), and 5 requests per 10 minutes
per IP.

## Deployment

### Vercel (recommended)

1. Push the repo to GitHub/GitLab.
2. [vercel.com/new](https://vercel.com/new) → import the repo (framework auto-detected as Next.js).
3. Project → Settings → Environment Variables: add `NEXT_PUBLIC_SITE_URL`,
   `RESEND_API_KEY`, `CONTACT_TO_EMAIL` (and optionally Plausible).
4. Deploy. Every push to `main` redeploys; sitemap/robots/OG images regenerate
   on each build.

### Netlify

1. [app.netlify.com](https://app.netlify.com) → "Add new site" → import the repo.
2. Build settings are auto-detected: build command `npm run build`, publish
   handled by the Netlify Next.js runtime (no manual publish dir needed).
3. Site settings → Environment variables: same variables as Vercel.
4. Deploy, then attach your custom domain in Domain management.

## SEO checklist (already handled by the code)

- [x] Semantic HTML5: exactly one `<h1>` per page, logical h2/h3 hierarchy
- [x] Unique `<title>` + meta description per page, canonical URLs per page
- [x] Case-study pages for projects **and** roles, each with its own metadata, JSON-LD and social card
- [x] Open Graph + Twitter Card tags, with auto-generated 1200×630 images per page
- [x] JSON-LD: `Person` + `WebSite` on the home page, `SoftwareSourceCode`/`CreativeWork` on projects
- [x] `sitemap.xml` and `robots.txt` generated at build time
- [x] Static generation (HTML rendered at build — no client-only content)
- [x] Images have explicit `width`/`height`, lazy loading (priority only above the fold)
- [x] Fonts self-hosted via `next/font` (preloaded, no layout shift)
- [x] Descriptive URLs: `/projects/project-name`
- [x] Education and certifications rendered in the About section

## Customize before you ship

- [ ] **Screenshots** — replace `public/projects/*.svg` with real 1280×720 WebP captures
- [x] **Resume** — `public/resume.pdf` is generated from this site's own content by
      `../resume/scripts/build.sh`, so the download always matches the site. Rerun
      that script after changing `content/profile.json` or `content/projects.json`.
- [ ] **Copy** — review `content/profile.json`: pitch, about paragraphs, years of
      experience, `openTo` (remote / relocation / on-site), and availability line
- [ ] **Metrics** — the experience bullets use real claims; add or adjust numbers
- [ ] **Experience case studies** — `content/experience-cases.json` was written from
      your `jobs-and-projects/` documentation; verify every claim, metric and date
      reads the way you'd say it, and delete anything you wouldn't stand behind in
      an interview. Note: the TheySaID documentation (commits Nov–Dec 2024, outside
      both TNT role windows) was left out — add its own entry if you want it shown.
- [ ] **Projects** — verify links (`links.live`, `links.repo`), dates, and
      `seoDescription` for each project; feature your best 3 with `"featured": true`
- [ ] **Certifications** — add entries to `certifications` in `content/profile.json`
      (shape: `institution`, `degree`, `dates`, `detail`); the section renders automatically
- [ ] **Domain** — set `NEXT_PUBLIC_SITE_URL=https://your-domain.com` in the host's env vars
- [ ] **Favicon** — edit `app/icon.svg` (currently a "TB" monogram) and add
      `app/apple-icon.png` (180×180) if you want the iOS icon
- [ ] **Analytics** — set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (or wire GA4 in `app/layout.tsx`)
- [ ] **Contact delivery** — create a Resend account, verify your domain, set `RESEND_API_KEY`
      and `CONTACT_FROM_EMAIL`, then send yourself a test message
- [ ] **Google Search Console** — add the property, verify (DNS or HTML meta in
      `metadata.verification` in `app/layout.tsx`), submit `/sitemap.xml`
- [ ] **Validators** — run <https://validator.schema.org/> on the home page and a
      project page; check OG cards with the X/Twitter card validator
- [ ] **Lighthouse** — run on the deployed URL (mobile + desktop, light mode);
      target 95+ on Performance/Accessibility/Best Practices/SEO
- [ ] **Contrast spot-check** — accent color lives in `app/globals.css`
      (`--accent`); keep AA contrast (≥4.5:1 for body text) if you change it

## Design notes

- **One accent color** — `#004F90` light / `#7DB9F5` dark, defined as CSS
  variables in `app/globals.css`; everything else is neutral.
- **Dark mode** — an inline script applies the stored or system theme before
  first paint (no flash); the toggle persists to `localStorage`.
- **Scroll reveal** — IntersectionObserver adds a class; content stays in the
  DOM and is visible without JavaScript, and transitions are disabled entirely
  under `prefers-reduced-motion`.
- **Accessibility** — skip-to-content link, focus-visible outlines, `aria-live`
  form status, labeled inputs, keyboard-operable menu, decorative images marked
  `alt=""`.
