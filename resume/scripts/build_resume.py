#!/usr/bin/env python3
"""
Generate the résumé LaTeX sections from the portfolio site's content files.

The site (portpolio/content/*.json) is the single source of truth, so the PDF
that visitors download always matches the site. Run from repo root:

    python3 resume/scripts/build_resume.py

Then compile (or just run resume/scripts/build.sh, which does both):

    cd resume && tectonic -X compile main.tex --outdir dist
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "portpolio" / "content"
OUT = Path(__file__).resolve().parents[1] / "sections"

# ---------------------------------------------------------------- LaTeX safety

_ESCAPES = {
    "\\": r"\textbackslash{}",
    "&": r"\&",
    "%": r"\%",
    "$": r"\$",
    "#": r"\#",
    "_": r"\_",
    "{": r"\{",
    "}": r"\}",
    "~": r"\textasciitilde{}",
    "^": r"\textasciicircum{}",
}
_ESCAPE_RE = re.compile(r"([\\&%$#_{}~^])")


def esc(text: str) -> str:
    """Escape LaTeX specials. Order matters: backslash first."""
    return _ESCAPE_RE.sub(lambda m: _ESCAPES[m.group(1)], text)


def unbreakable(text: str) -> str:
    """Escape, then keep tech names on one line so 'shadcn/ui' and
    'REST APIs' don't wrap mid-token across a line break."""
    return esc(text).replace(" ", "~")


def entry_twocol(second_lines: list[str], first_lines: list[str]) -> str:
    """Render the template's twocolentry env.

    The second column sits inside the env's own argument braces, so each line
    must be a separate complete command — a blank line inside a single
    command (e.g. one \\textit spanning two lines) is a LaTeX paragraph error.
    """
    second = "\n\n".join(second_lines)
    body = "\n\n".join(first_lines)
    return (
        "\\begin{twocolentry}{\n"
        + second
        + "\n}\n"
        + body
        + "\n\\end{twocolentry}"
    )


def highlights(items: list[str], indent: bool = True) -> str:
    if not items:
        return ""
    rows = "\n".join("\\item{" + esc(item) + "}" for item in items)
    env = "highlights" if indent else "highlightsforbulletentries"
    return f"\\begin{{{env}}}\n{rows}\n\\end{{{env}}}"


def onecol(body: str) -> str:
    return "\\begin{onecolentry}\n" + body + "\n\\end{onecolentry}"


# ------------------------------------------------------------------- sections

def section_overview(profile: dict) -> str:
    text = (
        f"Full Stack Developer with {profile['yearsExperience']} years of experience "
        "building production web applications across the stack. "
        + profile["pitch"]
    )
    return "\\section{Overview}\n\n" + onecol(esc(text))


def section_skills(profile: dict) -> str:
    blocks = []
    for group in profile["skills"]:
        items = ", ".join(unbreakable(i) for i in group["items"])
        blocks.append(onecol(f"\\textbf{{{esc(group['category'])}:}} {items}"))
    return "\\section{Skills}\n\n" + "\n\n\\vspace{0.2 cm}\n\n".join(blocks)


def section_experience(profile: dict) -> str:
    parts = ["\\section{Experience}"]
    for index, job in enumerate(profile["experience"]):
        parts.append(
            entry_twocol(
                [
                    f"\\textit{{{esc(job['location'])}}}",
                    f"\\textit{{{esc(job['dates'])}}}",
                ],
                [
                    f"\\textbf{{{esc(job['role'])}}}",
                    f"\\textit{{{esc(job['company'])}}}",
                ],
            )
        )
        parts.append("\\vspace{0.10 cm}")
        parts.append(onecol(highlights(job["bullets"])))
        if index < len(profile["experience"]) - 1:
            parts.append("\\vspace{0.2 cm}")
    return "\n\n".join(parts)


def section_education(profile: dict) -> str:
    entries = []
    for edu in profile["education"]:
        entries.append(
            entry_twocol(
                [f"\\textit{{{esc(edu['dates'])}}}"],
                [
                    f"\\textbf{{{esc(edu['institution'])}}}",
                    f"\\textit{{{esc(edu['degree'])}}}",
                ],
            )
        )
        detail = f"\\item{{{esc(edu['detail'])}}}" if edu.get("detail") else ""
        entries.append("\\vspace{0.10 cm}")
        entries.append(
            onecol(
                "\\begin{highlights}\n" + detail + "\n\\end{highlights}"
                if detail
                else ""
            )
        )
    return "\\section{Education}\n\n" + "\n\n".join(entries)


def first_sentence(text: str) -> str:
    """Split on the first sentence terminator that isn't an abbreviation dot."""
    match = re.search(r"(?<=[a-z0-9)])([.!?])\s+[A-Z(]", text)
    if not match:
        return text
    return text[: match.start(1) + 1]


def project_outcome(project: dict) -> str:
    """One concise line for a project.

    `resumeLine` in projects.json is written for the résumé; the case-study
    `outcome` paragraph is far too long and is only a fallback.
    """
    return project.get("resumeLine") or first_sentence(project["outcome"])


def section_projects(projects: list[dict]) -> str:
    """Selected projects — the ones that carry evidence of real use.

    Outcome text on the site is written for a case-study page; here it is
    reduced to one sentence so each project stays to two bullets.
    """
    featured = [p for p in projects if p.get("featured")][:3]
    parts = ["\\section{Selected Projects}"]
    for index, project in enumerate(featured):
        parts.append(
            entry_twocol(
                [f"\\textit{{{esc(project['dateRange'])}}}"],
                [f"\\textbf{{{esc(project['title'])}}}"],
            )
        )
        parts.append("\\vspace{0.10 cm}")
        bullets = [project["oneLiner"], project_outcome(project)]
        parts.append(onecol(highlights(bullets)))
        if index < len(featured) - 1:
            parts.append("\\vspace{0.2 cm}")
    return "\n\n".join(parts)


def write(name: str, body: str) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"{name}.tex").write_text(body + "\n", encoding="utf-8")
    print(f"  wrote sections/{name}.tex")


def main() -> None:
    profile = json.loads((CONTENT / "profile.json").read_text(encoding="utf-8"))
    projects = json.loads((CONTENT / "projects.json").read_text(encoding="utf-8"))["projects"]

    print("Generating résumé sections from portpolio/content/ …")
    write("welcome-message", section_overview(profile))
    write("skills", section_skills(profile))
    write("experience", section_experience(profile))
    write("projects", section_projects(projects))
    write("education", section_education(profile))

    # The former template artefact: no real publications, and the Original
    # text was RenderCV placeholder content.
    write("publications", "\\section{Publications}\n\n" + onecol(
        "\\textit{None to date.}"
    ))
    write("community", "\\section{Community Service}\n\n" + entry_twocol(
        ["\\textit{Jul. 2019 -- Jul. 2021}"],
        ["\\textbf{BAIUST Computer Club}", "\\textit{Treasurer}"],
    ))
    print("Done.")


if __name__ == "__main__":
    main()
