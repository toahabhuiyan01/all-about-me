# Commit Inventory (supporting evidence)

Generated with:

```bash
git log --all --author="toahabhuiyan01" --no-merges --format='%h|%ad|%s' --date=short
```

- 214 commits total with my identity; **186 non-merge**.
- 1 stash-index commit (`a0b3ffd`) is excluded from all claims.
- Groups are a **primary grouping**, not a strict partition — a commit can affect more than one area (for example, a GraphQL document used by both AI Survey and Validation).

---

## 1. AI Survey / Draft Survey generation — Nov 23 – Dec 8

`99f6357`, `d04f22a`, `793912e`, `576f072`, `4f4aa93`, `4f07380`, `c9481c8`, `1e4961b`, `8356523`, `be76a37`, `b038e80`, `374f93a`, `a6926a8`, `623fee8`, `e21fc07`, `b3602a4`, `c64eacd`, `cc86bfd`, `20a21a5`, `f58912c`, `c4a482e`, `a530fe7`, `a77910e`, `5438d37`, `7a6cd4b`, `aa33983`, `21a608c`, `80e9a7e`, `8742a27`, `0cf72b8`, `7e5b0d0`

Key moments:
- `99f6357` — first end-to-end AI Survey implementation.
- `a530fe7` — write generated questions to the DB before the form.
- `5438d37`, `af0b894` — draft-survey display and autosave guards.
- `21a608c`, `8742a27`, `0cf72b8`, `7e5b0d0` — multiple-select defaults and AI conversation depth.

## 2. Project workspace and CRUD — Nov 15 – Dec 9

`4301277`, `6a8573a`, `497b44e`, `54f7ae6`, `20a70dc`, `9a38420`, `76245c0`, `09392a5`, `7c4e9c8`, `7949f63`, `1dcea53`, `820bb58`, `9cf1c83`, `d113410`, `a91b5c3`, `c17c3b0`, `2a2965c`, `e26681b`, `e3805dd`, `4653ec5`, `919e92c`, `cd3c1a6`, `248a7ac`, `ed6ff68`, `d7af419`, `2c7dda1`, `fa75fb7`, `cb165fd`, `3b69cca`, `353dd83`, `e7ecc9c`, `9642118`, `60b08f5`, `a5cb3de`, `d04f4b9`, `0a39f65`, `ddcc971`, `852a9f8`, `9248770`, `a350433`, `d708549`, `bf77dbe`, `17d3c04`, `97c1c6e`, `892b64f`, `f0a5c41`, `d5cbf6d`, `53e5fe0`, `6aec5dc`, `7a01bce`, `b51f5d7`, `59c3338`, `b790975`, `0dd5c88`, `fd4e758`, `4d39439`, `03b4161`, `320e06f`, `ac09340`, `0cd434e`, `6d81e36`, `ab854f4`, `b8697fa`, `18da89d`, `3dcbfc0`, `87db1b5`, `257a6bf`, `8ce5b2f`

Key moments:
- `9a38420` — create project with project type.
- `09392a5`, `1dcea53`, `9cf1c83` — duplicate project, detect duplicate changes, select the copy.
- `bf77dbe` — project and question delete fixes.
- `d5cbf6d`, `53e5fe0` — empty-question creation and drag-and-drop ordering.
- `d708549` — library question render/select fix.

## 3. Validation and publish gating — Dec 6 – Dec 9

`4c178b0`, `30caf95`, `c4ac33a`, `5177acc`, `00012e4`, `d94e125`, `e9e97f1`, `cc86931`

Key moments:
- `4c178b0` — show warning on invalid questions.
- `30caf95` — filter invalid questions.
- `e9e97f1` — enable publish only when the project is valid.
- `cc86931` — multiple choice must have two options.
- `d94e125` — more visible warning icon.

## 4. Autosave and state consistency — Dec 2 – Dec 8

`41ef595`, `5cada7a`, `a60fa1b`, `7c1ece9`, `e718e38`, `d22e079`, `399b13a`, `62857d9`, `af0b894`, `c4ab964`, `1cff61d`, `8a9f55a`, `f038955`, `c022bc0`

Key moments:
- `41ef595` — debounced autosave.
- `5cada7a` — merge received project into the form.
- `a60fa1b` — deep-compare questions before saving.
- `c4ab964` — add `tags` to `LIST_PROJECTS` to stop repeated update queries.
- `1cff61d`, `8a9f55a`, `f038955`, `c022bc0` — move logic into hooks and use refs.

## 5. Project list filtering and sorting — Nov 11 – Nov 28

`df5c027`, `4722b1b`, `55fd551`, `468cb62`, `9dcaad8`, `141cfb9`, `db54c51`, `42e925b`, `c370a8b`, `aa84f7e`

Key moments:
- `55fd551` — URL query-string filters and API sorting.
- `9dcaad8` — stop route re-renders on query-string change.
- `141cfb9`, `db54c51` — reusable debounce that accepts a function.
- `df5c027` — fix console error when setting search params.

## 6. Publish, embed, and sharing — Nov 14 – Dec 8

`74f832a`, `803cb46`, `ce9d77e`, `9737383`, `ee680ca`, `d3f6ecd`, `45d92df`, `73b4f1b`, `db80644`, `67935d1`, `7c29819`, `88f0a88`, `9fa0d49`, `30e3683`, `53dd9b2`, `deb338d`, `8659073`, `e39badc`, `a38d5bc`, `02c5caa`, `799f177`, `a5118d2`, `0937ffa`, `e19cd4a`, `cf79150`, `3c7483d`, `1edf797`

Key moments:
- `ce9d77e`, `9737383` — split publish into its own module (1,039 lines across 12 files).
- `74f832a` — Zendesk HTML embed; `803cb46` — requester email.
- `73b4f1b` — minify HTML before copying.
- `a38d5bc` — extract minifier into a helper.
- `02c5caa` — optimistic publish update.

## 7. Mobile layout and sidebar — Nov 29 – Dec 3

`c1c9f3d`, `53fad2f`, `8c46b18`, `60e8981`, `d86b297`, `9fa7d20`, `018e2fa`, `6d73054`, `6e59eaa`

Key moments:
- `8c46b18` — sidebar becomes a mobile top bar with a drawer.
- `53fad2f` — exact sidebar/content widths.
- `60e8981`, `d86b297`, `9fa7d20`, `018e2fa` — content scroll and dialog height fixes.
- `c1c9f3d` — responsive onboarding.

## 8. Onboarding refactor — Dec 1

`fff1796`, `c14c62c`, `8ce5b2f`, `8d3ea59`, `4d218e0`, `d3f6ecd`

Key moments:
- `c14c62c` — split into hook, helpers, constants and render-button group.
- `fff1796`, `8d3ea59` — question tag colours.
- `8ce5b2f` — project form convention.

## 9. Tooling, lint, and insight-export alignment — Nov 11 – Dec 9

`e69ee4e`, `d2c3419`, `27deeaa`, `41a4319`, `2d5fac4`, `876f111`, `b48676e`, `d01631d`, `03fc2f9`, `5a39e31`

Key moments:
- `27deeaa` — add `eol-last` and `no-multiple-empty-lines`.
- `e69ee4e`, `d2c3419` — insight export/list gating (see open questions).
- `876f111`, `b48676e` — `package.json` workspaces additions and removal.

## 10. Survey response and small UI fixes — Nov 11 – Dec 1

`076d4d5`, `42322f9`, `cddcb6b`, `a2fdfc9`, `497b44e`, `54f7ae6`, `d01631d`, `03fc2f9`, `5a39e31`

Key moments:
- `076d4d5`, `cddcb6b` — optimistic input reset and a reset/submit function.
- `a2fdfc9` — move URL to env file.
- `497b44e` — ratings sort; `54f7ae6` — CSS changes.

---

## Excluded from claims

| Commit | Reason |
| --- | --- |
| `a0b3ffd` | Git stash "index on …" commit, not authored work |
| `d94e125`-adjacent codegen files | `__generated__/graphql.ts`, `__generated__/gql.ts` are generated, not hand-written |
| `876f111`, `b48676e` | `package.json` dependency/workspace edits, not feature work |
| lockfile changes | `pnpm-lock.yaml` |
