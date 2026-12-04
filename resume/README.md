# Résumé (generated)

The résumé PDF downloaded from the portfolio site is built from this folder.

It is **generated**, not hand-edited: every build reads `portpolio/content/*.json`
— the same files that drive the site — and writes the LaTeX sections, then
compiles them and copies the PDF into the site's `public/` directory. So the
download can't drift from the site: change your content once, rebuild, done.

The original hand-maintained LaTeX in `../toaha_bhuiyan_resume_latex/` is left
untouched as a reference.

## Build

```bash
./resume/scripts/build.sh
```

That runs three steps:

1. `scripts/build_resume.py` — regenerates `sections/*.tex` from
   `portpolio/content/profile.json` and `projects.json`
2. `tectonic` — compiles `main.tex` to `dist/main.pdf`
3. copies the result to `resume/Toaha-Bhuiyan-Resume.pdf` **and**
   `portpolio/public/resume.pdf`, which is what the site serves

Requirements: `python3` and [`tectonic`](https://tectonic-typesetting.github.io)
(`brew install tectonic`). Tectonic downloads LaTeX packages on first run.

## What comes from where

| Résumé section | Source |
|---|---|
| Header (name, title, contact) | `profile.json` → `name`, `title`, `location`, `openTo`, `links` |
| Overview | `profile.json` → `yearsExperience`, `pitch` |
| Skills | `profile.json` → `skills` (category + items) |
| Experience | `profile.json` → `experience` (role, company, dates, bullets) |
| Selected Projects | `projects.json` → the entries with `"featured": true`; the second bullet uses `resumeLine` |
| Education | `profile.json` → `education` |
| Community Service | static in `scripts/build_resume.py` |

`resumeLine` is a one-sentence result written specifically for the résumé, so
the case-study `outcome` paragraph doesn't have to be squeezed down. Edit it in
`portpolio/content/projects.json`.

## Files

```
resume/
├── main.tex                    # layout, fonts, header, section order
├── sections/                   # GENERATED — rewritten on every build
├── scripts/
│   ├── build.sh                # generate → compile → publish
│   └── build_resume.py         # content → LaTeX
├── dist/main.pdf               # raw compile output (gitignored)
└── Toaha-Bhuiyan-Resume.pdf    # named copy for attaching to applications
```

Only `main.tex` and the scripts are meant to be edited by hand. Changes made
directly to `sections/*.tex` are overwritten by the next build.

## Design notes

- **Two pages, ATS-friendly.** Text extracts cleanly in reading order
  (`pdftotext -layout` was used to verify); no icon fonts in body copy, and
  section headings are real headings.
- **PDF metadata** is set in `main.tex` (`pdftitle`, `pdfauthor`,
  `pdfkeywords`) so the file identifies itself in a recruiter's inbox.
- **`etoolbox`** is loaded in `main.tex`; the original template used
  `\patchcmd` without it and would not compile under XeTeX.
- Job titles, companies, dates, and bullets all come from the same data as the
  site, so the two never disagree.

## Customizing the layout

`main.tex` is the only layout file. Accent colour is `\definecolor{primaryColor}`
near the top; margins are the `geometry` options; section order is the
`\input{sections/...}` block at the bottom.
